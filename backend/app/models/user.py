from sqlalchemy import Integer, JSON, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    age: Mapped[int] = mapped_column(Integer, nullable=False)
    interests: Mapped[list] = mapped_column(JSON, default=list, nullable=False)

    # NEW — baseline for savings calculation
    cigs_per_day_before: Mapped[int] = mapped_column(Integer, default=10, nullable=False)
    price_per_cig: Mapped[float] = mapped_column(default=20.0, nullable=False)

    logs = relationship("DailyLog", back_populates="user", cascade="all, delete-orphan")
    sos_sessions = relationship(
        "SOSSession", back_populates="user", cascade="all, delete-orphan"
    )
    push_subscriptions = relationship(
        "PushSubscription", back_populates="user", cascade="all, delete-orphan"
    )