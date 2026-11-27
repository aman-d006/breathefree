from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.push import PushSubscription
from app.models.user import User
from app.utils.push_sender import send_push

router = APIRouter(prefix="/push", tags=["push"])


class SubscriptionKeys(BaseModel):
    p256dh: str
    auth: str


class SubscriptionIn(BaseModel):
    endpoint: str = Field(min_length=10, max_length=500)
    keys: SubscriptionKeys


@router.get("/public-key")
async def get_public_key():
    from app.config import settings
    if not settings.vapid_public_key:
        raise HTTPException(status_code=503, detail="VAPID public key not configured")
    return {"publicKey": settings.vapid_public_key}


@router.post("/subscribe", status_code=status.HTTP_201_CREATED)
async def subscribe(
    data: SubscriptionIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    existing = await db.execute(
        select(PushSubscription).where(PushSubscription.endpoint == data.endpoint)
    )
    if existing.scalar_one_or_none():
        return {"status": "already_subscribed"}

    sub = PushSubscription(
        user_id=user.id,
        endpoint=data.endpoint,
        keys=data.keys.model_dump(),
    )
    db.add(sub)
    await db.commit()
    return {"status": "subscribed"}


@router.delete("/unsubscribe", status_code=status.HTTP_204_NO_CONTENT)
async def unsubscribe(
    data: SubscriptionIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    await db.execute(
        delete(PushSubscription).where(
            PushSubscription.endpoint == data.endpoint,
            PushSubscription.user_id == user.id,
        )
    )
    await db.commit()


@router.post("/test")
async def test_push(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    """Send yourself a test notification."""
    result = await db.execute(
        select(PushSubscription).where(PushSubscription.user_id == user.id)
    )
    subs = result.scalars().all()
    if not subs:
        raise HTTPException(status_code=404, detail="No push subscriptions for this user")

    sent = 0
    dead: list[int] = []
    for s in subs:
        ok = send_push(
            {"endpoint": s.endpoint, "keys": s.keys},
            {
                "title": "BreatheFree 🌱",
                "body": "Test notification — push is working!",
                "url": "/dashboard",
            },
        )
        if ok:
            sent += 1
        else:
            dead.append(s.id)

    for dead_id in dead:
        await db.execute(delete(PushSubscription).where(PushSubscription.id == dead_id))
    await db.commit()

    return {"sent": sent, "failed": len(dead)}