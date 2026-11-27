from fastapi import APIRouter, Depends
from sqlalchemy import select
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