from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.log import SOSSession
from app.models.user import User
from app.schemas.activity import ActivityOut, SOSRequest, SOSResult
from app.utils.activity_engine import recommend_activity

router = APIRouter(prefix="/sos", tags=["sos"])

@router.post("/recommend", response_model=ActivityOut)
async def get_activity(
    data: SOSRequest,
    user: User = Depends(get_current_user),
):
    activity = recommend_activity(data.triggers, user.interests or [])
    return ActivityOut(**activity)

@router.post("/complete", response_model=SOSResult)
async def complete_sos(
    data: SOSRequest,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    # Pick one random activity type from the triggers for logging purposes
    activity = recommend_activity(data.triggers, user.interests or [])
    helped = data.craving_after < data.craving_before

    session = SOSSession(
        user_id=user.id,
        trigger=", ".join(data.triggers), # Log as comma-separated string
        activity_type=activity["type"],
        craving_before=data.craving_before,
        craving_after=data.craving_after,
        helped=helped,
    )
    db.add(session)
    await db.commit()

    message = (
        "Great job! You beat the craving. 🌱"
        if helped
        else "That's ok — try a different activity next time."
    )
    return SOSResult(helped=helped, message=message)