from datetime import datetime

from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, JSON, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class DailyLog(Base):
    __tablename__ = "daily_logs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), index=True
    )
    date: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, nullable=False
    )
    episodes: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    triggers: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    craving_intensity: Mapped[int] = mapped_column(Integer, nullable=False)

    user = relationship("User", back_populates="logs")


class SOSSession(Base):
    __tablename__ = "sos_sessions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), index=True
    )
    trigger: Mapped[str] = mapped_column(String(60), nullable=False)
    activity_type: Mapped[str] = mapped_column(String(60), nullable=False)
    craving_before: Mapped[int] = mapped_column(Integer, nullable=False)
    craving_after: Mapped[int] = mapped_column(Integer, nullable=False)
    helped: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, nullable=False
    )

    user = relationship("User", back_populates="sos_sessions")