import json
import logging

from pywebpush import WebPushException, webpush

from app.config import settings

logger = logging.getLogger(__name__)


def send_push(subscription: dict, payload: dict) -> bool:
    """
    Send a web push. Returns True on success, False on failure.
    Subscription shape: {"endpoint": "...", "keys": {"p256dh": "...", "auth": "..."}}
    """
    if not settings.vapid_private_key:
        logger.warning("VAPID_PRIVATE_KEY not set — skipping push")
        return False

    try:
        webpush(
            subscription_info=subscription,
            data=json.dumps(payload),
            vapid_private_key=settings.vapid_private_key,
            vapid_claims={"sub": settings.vapid_subject},
        )
        return True
    except WebPushException as exc:
        # 404/410 means subscription is dead — caller should delete it
        logger.warning("Push failed: %s", exc)
        return False