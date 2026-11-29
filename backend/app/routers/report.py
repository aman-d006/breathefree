from datetime import datetime, timedelta

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.log import DailyLog, SOSSession
from app.models.user import User

router = APIRouter(prefix="/report", tags=["report"])


@router.get("/weekly")
async def weekly_report(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    week_ago = datetime.utcnow() - timedelta(days=7)

    logs_result = await db.execute(
        select(DailyLog).where(
            DailyLog.user_id == user.id, DailyLog.date >= week_ago
        )
    )
    logs = logs_result.scalars().all()

    episodes_by_day: dict[str, int] = {}
    trigger_counts: dict[str, int] = {}
    craving_sum = 0

    for log in logs:
        day = log.date.strftime("%a")
        episodes_by_day[day] = episodes_by_day.get(day, 0) + log.episodes
        for t in log.triggers or []:
            trigger_counts[t] = trigger_counts.get(t, 0) + 1
        craving_sum += log.craving_intensity

    sos_result = await db.execute(
        select(SOSSession).where(
            SOSSession.user_id == user.id,
            SOSSession.created_at >= week_ago,
        )
    )
    sos_sessions = sos_result.scalars().all()
    helped_count = sum(1 for s in sos_sessions if s.helped)

    total_episodes = sum(l.episodes for l in logs)
    avg_craving = craving_sum / len(logs) if logs else 0
    progress_score = max(0, min(100, 100 - total_episodes * 2))

    # REAL savings calculation
    baseline_per_week = user.cigs_per_day_before * 7
    avoided = max(0, baseline_per_week - total_episodes)
    saved_amount = round(avoided * user.price_per_cig, 2)

    return {
        "total_episodes": total_episodes,
        "avg_craving": round(avg_craving, 2),
        "episodes_by_day": episodes_by_day,
        "trigger_counts": trigger_counts,
        "sos_helped": helped_count,
        "sos_total": len(sos_sessions),
        "progress_score": progress_score,
        # NEW
        "baseline_per_week": baseline_per_week,
        "avoided": avoided,
        "saved_amount": saved_amount,
        "currency": "₹",
    }