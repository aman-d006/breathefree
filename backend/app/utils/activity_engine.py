"""
Personalised craving SOS activity engine.

Given a list of triggers + the user's interests, return a short (2–3 min) 
activity that is likely to distract them. Uses randomization so the user 
gets a different activity each time they ask for one.
"""

import random

ACTIVITIES: dict[str, list[dict]] = {
    "gaming": [
        {
            "type": "riddle",
            "title": "Quick Riddle",
            "duration": 120,
            "content": "I speak without a mouth and hear without ears. I have no body but come alive with wind. What am I? (Answer: an echo)",
        },
        {
            "type": "mini_game",
            "title": "Memory Flash",
            "duration": 90,
            "content": "Memorise these 6 emojis for 30s: 🐱 🍕 🚀 🌻 ⚡ 🎧. Then close your eyes and list them.",
        },
        {
            "type": "riddle",
            "title": "Math Quickie",
            "duration": 60,
            "content": "What is 8 x 7? Subtract 16. Divide by 4. (Answer: 10)",
        },
        {
            "type": "mini_game",
            "title": "The 5-Item Test",
            "duration": 90,
            "content": "Look around the room. Find 5 things that are blue. Now find 5 things that start with the letter 'S'.",
        }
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
        {
            "type": "exercise",
            "title": "Wall Pushups",
            "duration": 60,
            "content": "Place hands on the wall at shoulder height. Do 15 pushups slowly. Focus on your breathing.",
        },
        {
            "type": "exercise",
            "title": "Calf Raises",
            "duration": 60,
            "content": "Stand up. Slowly raise your heels off the ground, hold for 2s, then lower. Repeat 20 times.",
        }
    ],
    "art": [
        {
            "type": "doodle",
            "title": "One‑Line Leaf",
            "duration": 150,
            "content": "Draw a leaf without lifting your pen. Focus on the curve, not the result.",
        },
        {
            "type": "doodle",
            "title": "Doodle Your Craving",
            "duration": 120,
            "content": "Draw what your craving feels like right now. Abstract shapes, colors, jagged lines — no rules.",
        },
        {
            "type": "doodle",
            "title": "The 30-Circle Challenge",
            "duration": 90,
            "content": "Draw 30 small circles on a piece of paper. Now, try to turn each one into a different face (happy, sad, angry, etc.).",
        }
    ],
    "reading": [
        {
            "type": "micro_story",
            "title": "Six‑Word Story",
            "duration": 90,
            "content": "Write a six‑word story about this craving. Example: 'Cigarette whispered; I chose green tea.'",
        },
        {
            "type": "riddle",
            "title": "Word Scramble",
            "duration": 60,
            "content": "Unscramble these words: 1. O K E B R 2. H E A L T 3. N I W (Answers: BROKE, HEALTH, WIN)",
        }
    ],
    "music": [
        {
            "type": "humming",
            "title": "Hum a Tune",
            "duration": 90,
            "content": "Hum your favourite song for 90 seconds. Notice your chest vibration.",
        },
        {
            "type": "humming",
            "title": "Name That Tune",
            "duration": 60,
            "content": "Think of 3 songs you love. Try to recall the first line of each one.",
        },
        {
            "type": "mini_game",
            "title": "Rhythm Tap",
            "duration": 60,
            "content": "Tap a simple rhythm on your desk (e.g., tap-tap-pause-tap). Repeat it 10 times, focusing only on the beat.",
        }
    ],
    "nature": [
        {
            "type": "grounding",
            "title": "5‑4‑3‑2‑1 Grounding",
            "duration": 120,
            "content": "Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste.",
        },
        {
            "type": "insight",
            "title": "Nature Fact",
            "duration": 60,
            "content": "Did you know? Walking for just 15 minutes in a park reduces cortisol (stress hormone) levels significantly. If you can, step outside for a quick breath of fresh air.",
        }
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
        {
            "type": "grounding",
            "title": "Quick Grounding",
            "duration": 60,
            "content": "Press your feet firmly into the floor. Notice 3 physical sensations in your body right now.",
        },
        {
            "type": "insight",
            "title": "The 3-Minute Rule",
            "duration": 60,
            "content": "Cravings typically peak and then fade within 3 to 5 minutes. You just need to outlast this wave. You are doing it right now.",
        }
    ],
}

TRIGGER_ACTIVITY_MAP: dict[str, list[str]] = {
    "stress": ["breathing", "exercise", "grounding"],
    "boredom": ["riddle", "mini_game", "meme", "humming", "math_quickie"],
    "social": ["breathing", "micro_story", "grounding"],
    "after_meal": ["doodle", "breathing", "grounding"],
    "coffee": ["riddle", "mini_game"],
    "driving": ["breathing", "humming"],
    "alcohol": ["breathing", "grounding", "insight"],
    "habit": ["doodle", "micro_story", "exercise"],
    "anxiety": ["breathing", "grounding", "insight"],
    "anger": ["exercise", "breathing", "grounding"],
    "fatigue": ["mini_game", "humming", "exercise"],
    "celebration": ["insight", "micro_story", "breathing"],
}


def recommend_activity(triggers: list[str], interests: list[str], exclude_type: str | None = None) -> dict:
    """
    Returns a randomized matching activity based on a list of triggers and user interests.
    If exclude_type is provided, it removes that activity type from the pool to ensure rotation.
    """
    if not triggers:
        triggers = ["habit"]

    # Collect all preferred activity types from the selected triggers
    preferred_types = set()
    for trigger in triggers:
        types = TRIGGER_ACTIVITY_MAP.get(trigger.lower(), [])
        preferred_types.update(types)

    # Build a pool of candidate activities
    pool = []

    # 1) Add activities matching the user's interests AND the trigger types
    for interest in interests:
        for act in ACTIVITIES.get(interest, []):
            if act["type"] in preferred_types:
                pool.append(act)

    # 2) If we don't have enough, add any activity from the user's interests
    if len(pool) < 3:
        for interest in interests:
            for act in ACTIVITIES.get(interest, []):
                if act not in pool:
                    pool.append(act)

    # 3) Fallback: add anything matching the trigger types
    if not pool:
        for acts in ACTIVITIES.values():
            for act in acts:
                if act["type"] in preferred_types:
                    pool.append(act)

    # 4) Hard fallback: Default activities
    if not pool:
        pool = ACTIVITIES["default"]

    # 5) Rotation Logic: Remove the previously used activity type
    if exclude_type:
        filtered_pool = [act for act in pool if act["type"] != exclude_type]
        if filtered_pool:
            pool = filtered_pool

    # Return a random selection from the final pool
    return random.choice(pool)