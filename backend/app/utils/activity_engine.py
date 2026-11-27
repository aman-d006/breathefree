"""
Personalised craving SOS activity engine.

Given a trigger + the user's interests, return a short (2–3 min) activity
that is likely to distract them.
"""

ACTIVITIES: dict[str, list[dict]] = {
    "gaming": [
        {
            "type": "riddle",
            "title": "Quick Riddle",
            "duration": 120,
            "content": (
                "I speak without a mouth and hear without ears. "
                "I have no body but come alive with wind. What am I? "
                "(Answer: an echo)"
            ),
        },
        {
            "type": "mini_game",
            "title": "Memory Flash",
            "duration": 90,
            "content": "Memorise these 6 emojis for 30s: 🐱 🍕 🚀 🌻 ⚡ 🎧. Then close your eyes and list them.",
        },
    ],
    "fitness": [
        {
            "type": "exercise",
            "title": "2‑Minute Desk Stretch",
            "duration": 120,
            "content": "Neck rolls (20s) → shoulder shrugs (20s) → 10 squats → 10 jumping jacks → deep breaths.",
        },
        {
            "type": "breathing",
            "title": "4‑7‑8 Breathing",
            "duration": 60,
            "content": "Inhale through nose 4s → hold 7s → exhale through mouth 8s. Repeat 4 cycles.",
        },
    ],
    "art": [
        {
            "type": "doodle",
            "title": "One‑Line Leaf",
            "duration": 150,
            "content": "Draw a leaf without lifting your pen. Focus on the curve, not the result.",
        },
    ],
    "reading": [
        {
            "type": "micro_story",
            "title": "Six‑Word Story",
            "duration": 90,
            "content": "Write a six‑word story about this craving. Example: 'Cigarette whispered; I chose green tea.'",
        },
    ],
    "music": [
        {
            "type": "humming",
            "title": "Hum a Tune",
            "duration": 90,
            "content": "Hum your favourite song for 90 seconds. Notice your chest vibration.",
        },
    ],
    "nature": [
        {
            "type": "grounding",
            "title": "5‑4‑3‑2‑1 Grounding",
            "duration": 120,
            "content": "Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste.",
        },
    ],
    "default": [
        {
            "type": "breathing",
            "title": "Box Breathing",
            "duration": 120,
            "content": "Inhale 4s → hold 4s → exhale 4s → hold 4s. Repeat 6 cycles.",
        },
        {
            "type": "meme",
            "title": "Meme Break",
            "duration": 60,
            "content": "Open https://meme-api.com/gimme and laugh at one meme.",
        },
    ],
}

TRIGGER_ACTIVITY_MAP: dict[str, list[str]] = {
    "stress": ["breathing", "exercise", "grounding"],
    "boredom": ["riddle", "mini_game", "meme", "humming"],
    "social": ["breathing", "micro_story", "grounding"],
    "after_meal": ["doodle", "breathing", "grounding"],
    "coffee": ["riddle", "mini_game"],
    "driving": ["breathing", "humming"],
    "alcohol": ["breathing", "grounding"],
    "habit": ["doodle", "micro_story"],
}


def recommend_activity(trigger: str, interests: list[str]) -> dict:
    """Return the best matching activity for this trigger + user interests."""
    preferred_types = TRIGGER_ACTIVITY_MAP.get(trigger.lower(), [])

    # 1) Try matching an interest activity to the trigger
    for interest in interests:
        for act in ACTIVITIES.get(interest, []):
            if act["type"] in preferred_types:
                return act

    # 2) Try any activity from the user's interests
    for interest in interests:
        acts = ACTIVITIES.get(interest)
        if acts:
            return acts[0]

    # 3) Fallback: any activity matching the trigger
    for acts in ACTIVITIES.values():
        for act in acts:
            if act["type"] in preferred_types:
                return act

    # 4) Hard fallback
    return ACTIVITIES["default"][0]