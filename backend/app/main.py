import logging
from contextlib import asynccontextmanager

from apscheduler.schedulers.asyncio import AsyncIOScheduler
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select

import app.models  # noqa: F401 (ensures all models are registered)
from app.database import AsyncSessionLocal, Base, engine
from app.models.push import PushSubscription
from app.routers import auth, push, report, sos, tracking
from app.utils.push_sender import send_push

logger = logging.getLogger("letsunhook")
logging.basicConfig(level=logging.INFO)

scheduler = AsyncIOScheduler()


async def send_daily_reminders():
    """Send a gentle daily nudge to every subscribed user."""
    async with AsyncSessionLocal() as db:
        result = await db.execute(select(PushSubscription))
        subs = result.scalars().all()
        logger.info("Sending daily reminders to %d subscriptions", len(subs))
        for s in subs:
            send_push(
                {"endpoint": s.endpoint, "keys": s.keys},
                {
                    "title": "Let'sUnhook 🌱",
                    "body": "Time for your daily check‑in. How's the craving today?",
                    "url": "/track",
                },
            )


@asynccontextmanager
async def lifespan(_app: FastAPI):
    # 1. Create database tables if they don't exist
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    
    # 2. Start the scheduler for daily reminders (20:00 UTC)
    scheduler.add_job(
        send_daily_reminders,
        "cron",
        hour=20,
        minute=0,
        id="daily_reminder",
        replace_existing=True,
    )
    scheduler.start()
    logger.info("Scheduler started — daily reminders at 20:00 UTC")
    
    yield
    
    # 3. Shut down the scheduler gracefully when the app stops
    scheduler.shutdown(wait=False)


app = FastAPI(title="Let'sUnhook API", version="0.2.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://breathefree-nine.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(tracking.router)
app.include_router(sos.router)
app.include_router(report.router)
app.include_router(push.router)


@app.get("/")
async def root():
    return {"status": "ok", "service": "Let'sUnhook API", "version": "0.2.0"}