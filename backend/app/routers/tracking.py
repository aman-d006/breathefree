from datetime import datetime, timedelta

from fastapi import APIRouter, Depends
from sqlalchemy import and_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.log import DailyLog
from app.models.user import User
from app.schemas.log import LogCreate, LogOut

router = APIRouter(prefix="/tracking", tags=["tracking"])

@router.post("/", response_model=LogOut)
async def create_log(
    data: LogCreate,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    now = datetime.utcnow()
    today_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
    today_end = today_start + timedelta(days=1)

    existing = await db.execute(
        select(DailyLog).where(
            and_(
                DailyLog.user_id == user.id,
                DailyLog.date >= today_start,
                DailyLog.date < today_end,
            )
        )
    )
    log = existing.scalar_one_or_none()

    if log:
        log.episodes = data.episodes
        log.triggers = data.triggers
        log.craving_intensity = data.craving_intensity
    else:
        log = DailyLog(
            user_id=user.id,
            episodes=data.episodes,
            triggers=data.triggers,
            craving_intensity=data.craving_intensity,
        )
        db.add(log)

    await db.commit()
    await db.refresh(log)
    return LogOut.model_validate(log)

@router.get("/", response_model=list[LogOut])
async def list_logs(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(DailyLog).where(DailyLog.user_id == user.id).order_by(DailyLog.date.desc())
    )
    return [LogOut.model_validate(row) for row in result.scalars().all()]

@router.get("/today-triggers", response_model=list[str])
async def get_today_triggers(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    """Fetch the triggers the user logged for today, if any."""
    now = datetime.utcnow()
    today_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
    today_end = today_start + timedelta(days=1)

    result = await db.execute(
        select(DailyLog).where(
            and_(
                DailyLog.user_id == user.id,
                DailyLog.date >= today_start,
                DailyLog.date < today_end,
            )
        )
    )
    log = result.scalar_one_or_none()
    return log.triggers if log else []