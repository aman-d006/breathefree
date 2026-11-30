"""
Personalised craving SOS activity engine.

Given a list of triggers + the user's interests, return a short (2–3 min) 
activity that is likely to distract them. Uses randomization and type-exclusion 
to ensure a massive, AI-like variety of tasks.
"""

import random

ACTIVITIES: dict[str, list[dict]] = {
    "gaming": [
        {"type": "riddle", "title": "The Echo", "duration": 60, "content": "I speak without a mouth and hear without ears. I have no body but come alive with wind. What am I? (Answer: an echo)"},
        {"type": "mini_game", "title": "Memory Flash", "duration": 90, "content": "Memorise these 6 emojis for 30s: 🐱 🍕 🚀 🌻 ⚡ 🎧. Then close your eyes and list them."},
        {"type": "riddle", "title": "Math Quickie", "duration": 60, "content": "What is 8 x 7? Subtract 16. Divide by 4. (Answer: 10)"},
        {"type": "mini_game", "title": "The 5-Item Test", "duration": 90, "content": "Look around the room. Find 5 things that are blue. Now find 5 things that start with the letter 'S'."},
        {"type": "riddle", "title": "The Silent Language", "duration": 60, "content": "What has keys but opens no locks, has space but no room, and allows you to enter but not go in? (Answer: a keyboard)"},
        {"type": "mini_game", "title": "Mental Math", "duration": 60, "content": "Count backwards from 100 by 7s (100, 93, 86...). See how far you can get without losing track."},
        {"type": "riddle", "title": "The Heavy Box", "duration": 60, "content": "What is so fragile that saying its name breaks it? (Answer: silence)"},
        {"type": "mini_game", "title": "Word Association", "duration": 60, "content": "Pick a random word (like 'Apple'). Now list 5 other words you associate with it. Repeat with a new word."},
        {"type": "riddle", "title": "The Future", "duration": 60, "content": "What comes once in a minute, twice in a moment, but never in a thousand years? (Answer: the letter 'M')"},
        {"type": "mini_game", "title": "Spot the Difference", "duration": 90, "content": "Look at your hands. Memorise every line, scar, and crease. Now close your eyes and try to draw your hand from memory."},
        {"type": "riddle", "title": "The Coin Toss", "duration": 60, "content": "I have a head and a tail, but no body. What am I? (Answer: a coin)"},
        {"type": "mini_game", "title": "Alphabet Hunt", "duration": 90, "content": "Try to spot an object in your room starting with every letter of the alphabet from A to Z."},
        {"type": "riddle", "title": "The Lightbulb", "duration": 60, "content": "What gets wetter the more it dries? (Answer: a towel)"},
        {"type": "mini_game", "title": "The Tap Sequence", "duration": 60, "content": "Tap your left hand 3 times, right hand 2 times, both hands 4 times. Repeat the sequence 5 times, getting faster."},
        {"type": "riddle", "title": "The Footsteps", "duration": 60, "content": "The more of me you take, the more you leave behind. What am I? (Answer: footsteps)"},
        {"type": "mini_game", "title": "Pattern Recognition", "duration": 90, "content": "Look at a piece of wallpaper or a tiled floor. Find the repeating pattern. Now try to draw just one tile of it."},
        {"type": "riddle", "title": "The Map", "duration": 60, "content": "I have cities but no houses, forests but no trees, and water but no fish. What am I? (Answer: a map)"},
        {"type": "mini_game", "title": "The 3-Object Memory", "duration": 60, "content": "Look at 3 objects on your desk. Close your eyes for 10 seconds. Open them and see if you remembered their exact positions."},
        {"type": "riddle", "title": "The Candle", "duration": 60, "content": "I am tall when I am young, and short when I am old. What am I? (Answer: a candle)"},
        {"type": "mini_game", "title": "The Staring Contest", "duration": 60, "content": "Stare at a spot on the wall for 60 seconds without blinking or looking away. Focus entirely on that one spot."},
        {"type": "riddle", "title": "The Egg", "duration": 60, "content": "What has to be broken before you can use it? (Answer: an egg)"},
        {"type": "mini_game", "title": "The Clap Rhythm", "duration": 60, "content": "Clap a rhythm: Clap, clap, pause, clap. Repeat it 10 times. Now try a harder one: Clap, pause, clap, clap, pause."},
        {"type": "riddle", "title": "The Glove", "duration": 60, "content": "What goes up but never comes down? (Answer: your age)"},
        {"type": "mini_game", "title": "Number Sequence", "duration": 90, "content": "What is the next number in this sequence? 2, 6, 12, 20, 30, ... (Answer: 42. The difference increases by 2 each time)."},
        {"type": "riddle", "title": "The Window", "duration": 60, "content": "What has a face and two hands but no arms or legs? (Answer: a clock)"},
        {"type": "mini_game", "title": "The Balance Test", "duration": 60, "content": "Close your eyes. Stand on one leg. Try to hold it for 30 seconds. Now switch legs."},
        {"type": "riddle", "title": "The River", "duration": 60, "content": "What runs but never walks, has a bed but never sleeps? (Answer: a river)"},
        {"type": "mini_game", "title": "The Hidden Object", "duration": 90, "content": "Pick a random spot in the room. Stare at it for 30 seconds and try to find something you've never noticed before."},
        {"type": "riddle", "title": "The Stars", "duration": 60, "content": "What can you catch but not throw? (Answer: a cold)"},
        {"type": "mini_game", "title": "The Alphabet List", "duration": 90, "content": "Pick a category (e.g., Animals). Try to name an animal for every letter of the alphabet. See how far you get."},
        {"type": "riddle", "title": "The Mirror", "duration": 60, "content": "What reflects you but isn't a mirror? (Answer: water)"},
        {"type": "mini_game", "title": "The Stretch", "duration": 60, "content": "Reach for the sky. Hold for 10 seconds. Now touch your toes. Hold for 10 seconds. Repeat 3 times."},
        {"type": "riddle", "title": "The Sponge", "duration": 60, "content": "What is full of holes but still holds water? (Answer: a sponge)"},
        {"type": "mini_game", "title": "The 5-Senses", "duration": 60, "content": "Name 3 things you can hear right now. Name 3 things you can see."},
        {"type": "riddle", "title": "The Piano", "duration": 60, "content": "What has many keys but can't open a single lock? (Answer: a piano)"},
        {"type": "mini_game", "title": "The Word Chain", "duration": 90, "content": "Pick a word (e.g., 'Smoke'). The next word must start with the last letter of the previous word (e.g., 'Elephant'). See how long you can keep the chain going."}
    ],
    "fitness": [
        {"type": "exercise", "title": "2‑Minute Desk Stretch", "duration": 120, "content": "Neck rolls (20s) → shoulder shrugs (20s) → 10 squats → 10 jumping jacks → deep breaths."},
        {"type": "breathing", "title": "4‑7‑8 Breathing", "duration": 60, "content": "Inhale through nose 4s → hold 7s → exhale through mouth 8s. Repeat 4 cycles."},
        {"type": "exercise", "title": "Wall Pushups", "duration": 60, "content": "Place hands on the wall at shoulder height. Do 15 pushups slowly. Focus on your breathing."},
        {"type": "exercise", "title": "Calf Raises", "duration": 60, "content": "Stand up. Slowly raise your heels off the ground, hold for 2s, then lower. Repeat 20 times."},
        {"type": "exercise", "title": "Isometric Squat", "duration": 60, "content": "Lower yourself into a sitting position (as if on an invisible chair). Hold it for 30 seconds. Your legs should feel the burn."},
        {"type": "breathing", "title": "Alternate Nostril", "duration": 90, "content": "Close right nostril, inhale left. Close left, exhale right. Inhale right, exhale left. Repeat for 1 minute."},
        {"type": "exercise", "title": "Shoulder Blade Squeeze", "duration": 60, "content": "Sit straight. Pull your shoulder blades together as if holding a pencil between them. Hold for 5 seconds, release. Repeat 10 times."},
        {"type": "exercise", "title": "Single Leg Stand", "duration": 60, "content": "Stand on one leg. Try to hold it for 30 seconds without wobbling. Switch legs and repeat."},
        {"type": "breathing", "title": "Deep Sigh", "duration": 60, "content": "Take a deep breath in through your nose, and let it out with a big audible sigh. Do it 5 times."},
        {"type": "exercise", "title": "Wrist Rolls", "duration": 45, "content": "Extend your arms. Roll your wrists clockwise 10 times, then counter-clockwise 10 times. Shake them out."},
        {"type": "exercise", "title": "Invisible Jump Rope", "duration": 90, "content": "Pretend you're holding a jump rope. Jump for 60 seconds, keeping your hands moving. Keep a steady rhythm."},
        {"type": "breathing", "title": "The Physio Sigh", "duration": 60, "content": "Take a normal breath in, then a second short sip of air. Exhale slowly and fully. This resets your nervous system."},
        {"type": "exercise", "title": "Doorway Stretch", "duration": 60, "content": "Stand in a doorway. Place your forearms on the frame and lean forward to stretch your chest muscles. Hold for 30s."},
        {"type": "exercise", "title": "The 10-Second Plank", "duration": 60, "content": "Get into a plank position (or use a table). Hold for 10 seconds. Rest 5 seconds. Repeat 5 times."},
        {"type": "breathing", "title": "Box Breathing", "duration": 90, "content": "Inhale 4s, hold 4s, exhale 4s, hold 4s. Imagine tracing a box in the air with your finger as you do it."},
        {"type": "exercise", "title": "Lunges", "duration": 60, "content": "Take a step forward, lower your knee, return. Do 10 per leg. Focus on keeping your back straight."},
        {"type": "breathing", "title": "The Exhale Hold", "duration": 60, "content": "Inhale normally. Exhale fully. Hold your breath out for as long as you comfortably can. Repeat 3 times."},
        {"type": "exercise", "title": "Arm Circles", "duration": 60, "content": "Extend your arms to the sides. Make small forward circles for 30s. Now do backward circles for 30s."},
        {"type": "exercise", "title": "The Desk Plank", "duration": 60, "content": "Place your hands on your desk. Walk your feet back until you are in an angled plank. Hold for 20 seconds."},
        {"type": "breathing", "title": "The 1-Minute Breath", "duration": 60, "content": "Try to take exactly 6 breaths in 1 minute (one breath every 10 seconds). Focus on a slow, steady rhythm."},
        {"type": "exercise", "title": "Toe Taps", "duration": 60, "content": "Sit in a chair. Tap your left foot, then right foot, then left, then right. Do it as fast as you can for 30 seconds."},
        {"type": "exercise", "title": "Stair Climb", "duration": 90, "content": "If you have stairs, walk up and down them for 90 seconds. If not, do high knees in place."},
        {"type": "breathing", "title": "Humming Exhale", "duration": 60, "content": "Inhale deeply. Exhale while humming a low note. Feel the vibration in your sinuses. Repeat 5 times."},
        {"type": "exercise", "title": "The Wall Sit", "duration": 60, "content": "Slide your back down a wall until your thighs are parallel to the floor. Hold for 30 seconds."},
        {"type": "exercise", "title": "Neck Stretch", "duration": 60, "content": "Tilt your ear to your right shoulder. Hold for 15s. Switch sides. Do not roll your neck, just tilt."},
        {"type": "breathing", "title": "Pursed Lip Breathing", "duration": 60, "content": "Inhale through your nose for 2s. Purse your lips like you're blowing out a candle. Exhale for 4s. Repeat 5 times."},
        {"type": "exercise", "title": "Quad Stretch", "duration": 60, "content": "Stand on one leg. Pull your other foot towards your glutes. Hold for 30s. Switch sides."},
        {"type": "exercise", "title": "The 30-Second Shake", "duration": 60, "content": "Shake out your hands, arms, legs, and feet vigorously for 30 seconds. It releases tension instantly."},
        {"type": "breathing", "title": "Belly Breathing", "duration": 90, "content": "Place a hand on your belly. Breathe in so your belly pushes your hand out. Exhale slowly. Do 6 cycles."},
        {"type": "exercise", "title": "Shoulder Rolls", "duration": 45, "content": "Roll your shoulders forward 10 times, then backward 10 times. Squeeze your shoulder blades on the backward rolls."},
        {"type": "exercise", "title": "Tricep Dips", "duration": 60, "content": "Use a sturdy chair or desk. Place hands on the edge, lower your body, bend elbows, push back up. Do 10."},
        {"type": "breathing", "title": "The 4-2-4 Breath", "duration": 60, "content": "Inhale 4s. Hold 2s. Exhale 4s. Focus on making the exhale smooth. Repeat 5 times."},
        {"type": "exercise", "title": "Ankle Rotations", "duration": 45, "content": "Lift one foot. Rotate your ankle clockwise 10 times, then counter-clockwise 10 times. Switch feet."},
        {"type": "exercise", "title": "The Chair Twist", "duration": 60, "content": "Sit in a chair. Gently twist your torso to the right, hold for 5s. Twist left. Repeat 5 times each side."},
        {"type": "breathing", "title": "Alternate Breath Count", "duration": 90, "content": "Inhale 1, exhale 2, inhale 3, exhale 4... Count up to 10, then start over. Focus only on the numbers."},
        {"type": "exercise", "title": "Standing March", "duration": 60, "content": "March in place for 60 seconds, lifting your knees high. Swing your arms as you go."}
    ],
    "art": [
        {"type": "doodle", "title": "One‑Line Leaf", "duration": 150, "content": "Draw a leaf without lifting your pen. Focus on the curve, not the result."},
        {"type": "doodle", "title": "Doodle Your Craving", "duration": 120, "content": "Draw what your craving feels like right now. Abstract shapes, colors, jagged lines — no rules."},
        {"type": "doodle", "title": "The 30-Circle Challenge", "duration": 90, "content": "Draw 30 small circles on a piece of paper. Now, try to turn each one into a different face (happy, sad, angry, etc.)."},
        {"type": "doodle", "title": "Blind Contour", "duration": 90, "content": "Look at an object in the room. Now, draw it on paper WITHOUT looking at your paper once. See what happens!"},
        {"type": "doodle", "title": "Color Swatch", "duration": 60, "content": "Look around the room. Pick 3 colors you see. Now try to mix those exact 3 colors using whatever pens/paints you have."},
        {"type": "doodle", "title": "Pattern Repeat", "duration": 90, "content": "Draw a small grid (4x4). Fill each square with a different repeating pattern (stripes, zig-zags, dots, etc.)."},
        {"type": "doodle", "title": "The Scribble Art", "duration": 60, "content": "Close your eyes and scribble on the page for 10 seconds. Open your eyes and try to turn that scribble into a recognizable object."},
        {"type": "doodle", "title": "Zen Triangle", "duration": 90, "content": "Draw a large triangle. Inside, draw smaller triangles until you can't draw anymore. Focus on the repetition."},
        {"type": "doodle", "title": "Negative Space", "duration": 90, "content": "Draw the outline of an object, but only focus on drawing the empty space around it, not the object itself."},
        {"type": "doodle", "title": "The 60-Second Face", "duration": 60, "content": "Draw a face in 60 seconds. Don't think about it, just let your hand move."},
        {"type": "doodle", "title": "Texture Rubbing", "duration": 60, "content": "Place a piece of paper over a textured surface (like a coin or a leaf). Rub a pencil over it to reveal the texture."},
        {"type": "doodle", "title": "The Shadow", "duration": 90, "content": "Pick an object on your desk. Notice where the light hits it and where the shadow falls. Try to sketch just the shadow."},
        {"type": "doodle", "title": "The Ink Blot", "duration": 60, "content": "Draw a random squiggly shape. Now try to incorporate that shape into a larger, more complex drawing."},
        {"type": "doodle", "title": "Opposites", "duration": 90, "content": "Draw something very round. Next to it, draw something very angular. Repeat this contrast 3 times."},
        {"type": "doodle", "title": "The Continuous Line", "duration": 90, "content": "Draw a portrait of someone in the room, or from memory, using only one continuous line."},
        {"type": "doodle", "title": "The Dot Grid", "duration": 90, "content": "Draw a grid of 100 dots. Connect them to form a geometric shape. Then try to make it look 3D."},
        {"type": "doodle", "title": "Emotion Color", "duration": 60, "content": "What color is your craving right now? Fill an entire page with that color using scribbles or shading."},
        {"type": "doodle", "title": "The Leaf Detail", "duration": 90, "content": "Find a leaf or plant. Look at the veins. Try to draw just the veins, not the outline."},
        {"type": "doodle", "title": "The 5-Minute Sketch", "duration": 120, "content": "Pick any object near you. Sketch it for 5 minutes without stopping, adding as much detail as possible."},
        {"type": "doodle", "title": "The Object Transform", "duration": 90, "content": "Draw a common object (like a cup). Now add something to it to make it look like an animal or a person."},
        {"type": "doodle", "title": "The Perspective Line", "duration": 90, "content": "Draw a straight line across the page. Draw another line coming off it at a 45-degree angle. Fill the space between them with boxes."},
        {"type": "doodle", "title": "The Alphabet Art", "duration": 90, "content": "Pick a letter. Draw it as big as possible. Now try to turn the letter into an animal or object."},
        {"type": "doodle", "title": "The Window View", "duration": 120, "content": "Look out the window. Draw the view using only 3 distinct shapes."},
        {"type": "doodle", "title": "The Tear Art", "duration": 60, "content": "Tear a small piece of paper into a shape. Glue it to a page and draw around it to make a larger image."},
        {"type": "doodle", "title": "The Gesture Drawing", "duration": 60, "content": "Draw a quick gesture sketch of someone walking by (or a pet). Just capture the movement, not the details."},
        {"type": "doodle", "title": "The Doodle Chain", "duration": 90, "content": "Draw a random shape. Draw a shape next to it that shares one side. Continue making a chain of shapes."},
        {"type": "doodle", "title": "The Mirror Image", "duration": 90, "content": "Draw half of a face. Now try to draw the other half as a perfect mirror image."},
        {"type": "doodle", "title": "The Detail Zoom", "duration": 90, "content": "Pick a tiny object (like a coin). Draw it as if it were the size of a car, adding huge details."},
        {"type": "doodle", "title": "The 3-Color Challenge", "duration": 90, "content": "Pick only 3 pens/pencils. Draw anything you want, but you can only use those 3 colors."},
        {"type": "doodle", "title": "The Abstract Emotion", "duration": 60, "content": "Draw a series of 5 shapes that represent your mood over the last hour."},
        {"type": "doodle", "title": "The Doodle Grid", "duration": 90, "content": "Divide the page into 9 squares. Fill each square with a different tiny doodle (a star, a circle, a zig-zag)."},
        {"type": "doodle", "title": "The Shadow Trace", "duration": 60, "content": "Place a glass or cup near a lamp. Trace the shadow it casts onto the paper."},
        {"type": "doodle", "title": "The Geometric Face", "duration": 90, "content": "Draw a face using only straight lines and geometric shapes. No curves allowed."},
        {"type": "doodle", "title": "The Memory Draw", "duration": 120, "content": "Think of your childhood bedroom. Try to sketch the layout of the room from memory."},
        {"type": "doodle", "title": "The Favorite Character", "duration": 90, "content": "Draw a character from your favorite movie or book, but draw them as a stick figure."},
        {"type": "doodle", "title": "The Texture Search", "duration": 90, "content": "Find 3 different textures in the room. Draw a small box for each and fill it with that texture's pattern."},
        {"type": "doodle", "title": "The 1-Line Animal", "duration": 60, "content": "Draw an animal using only one continuous line. Don't lift your pen."},
        {"type": "doodle", "title": "The Invisible Object", "duration": 90, "content": "Look at a space on your desk where an object usually sits. Draw that empty space."}
    ],
    "reading": [
        {"type": "micro_story", "title": "Six‑Word Story", "duration": 90, "content": "Write a six‑word story about this craving. Example: 'Cigarette whispered; I chose green tea.'"},
        {"type": "riddle", "title": "Word Scramble", "duration": 60, "content": "Unscramble these words: 1. O K E B R 2. H E A L T 3. N I W (Answers: BROKE, HEALTH, WIN)"},
        {"type": "micro_story", "title": "The 50-Word Story", "duration": 120, "content": "Write a 50-word story about an object in the room with you. Make it dramatic."},
        {"type": "riddle", "title": "Anagram Challenge", "duration": 60, "content": "How many words can you make from the letters in 'CRAVING'? See if you can find 10."},
        {"type": "micro_story", "title": "Describe a Memory", "duration": 90, "content": "Write down one happy memory from the past year in exactly 3 sentences."},
        {"type": "riddle", "title": "The Missing Letter", "duration": 60, "content": "What 5-letter word becomes shorter when you add two letters to it? (Answer: short)"},
        {"type": "micro_story", "title": "The Dialogue", "duration": 90, "content": "Write a 4-line dialogue between you and your craving. You get the last word."},
        {"type": "riddle", "title": "Rhyme Time", "duration": 60, "content": "Find 3 words that rhyme with 'Smoke'. Now find 3 that rhyme with 'Free'."},
        {"type": "micro_story", "title": "The Observer", "duration": 90, "content": "Look out the window. Describe the scene in 2 sentences as if you are a detective."},
        {"type": "riddle", "title": "The Letter H", "duration": 60, "content": "What starts with an 'e', ends with an 'e', but usually contains only one letter? (Answer: an envelope)"},
        {"type": "micro_story", "title": "The Future Self", "duration": 90, "content": "Write a short letter to yourself 1 year from now, thanking yourself for overcoming this craving."},
        {"type": "riddle", "title": "Compound Words", "duration": 60, "content": "Find a word that can go before 'ball' and after 'fire'. (Answer: fireball)"},
        {"type": "micro_story", "title": "The 3-Word Sentence", "duration": 60, "content": "Write a 3-word sentence that perfectly describes how you feel right now."},
        {"type": "riddle", "title": "The Palindrome", "duration": 60, "content": "Name a 3-letter word that is exactly the same when you read it backward. (Answer: mom, dad, pop)"},
        {"type": "micro_story", "title": "The Haiku", "duration": 90, "content": "Write a Haiku about your craving. (5 syllables, 7 syllables, 5 syllables)."},
        {"type": "riddle", "title": "The Vowel", "duration": 60, "content": "What word contains all 5 vowels in alphabetical order? (Answer: abstemious)"},
        {"type": "micro_story", "title": "The News Headline", "duration": 60, "content": "Write a dramatic news headline about you successfully beating this craving."},
        {"type": "riddle", "title": "The Silent Letter", "duration": 60, "content": "What common 5-letter word has a silent letter at the beginning? (Answer: knife, knee, know)"},
        {"type": "micro_story", "title": "The 2-Sentence Story", "duration": 60, "content": "Write a 2-sentence story about a dragon who is trying to quit smoking."},
        {"type": "riddle", "title": "The Rhyme Pair", "duration": 60, "content": "Find a word that rhymes with 'Blue' and means 'Sad'. (Answer: blue)"},
        {"type": "micro_story", "title": "The Recipe", "duration": 90, "content": "Write a 4-step recipe for 'How to Beat a Craving'. Include ingredients and instructions."},
        {"type": "riddle", "title": "The Prefix", "duration": 60, "content": "Add a prefix to 'Possible' to make it mean 'Not possible'. (Answer: Im-)"},
        {"type": "micro_story", "title": "The Observation", "duration": 90, "content": "Write 3 sentences describing the exact texture of the surface you are sitting on."},
        {"type": "riddle", "title": "The Suffix", "duration": 60, "content": "Add a suffix to 'Hope' to make it mean 'Without hope'. (Answer: -less)"},
        {"type": "micro_story", "title": "The Twitter Post", "duration": 60, "content": "Write a 140-character tweet about how your day is going."},
        {"type": "riddle", "title": "The Contraction", "duration": 60, "content": "What is the contraction for 'I am' and 'They are'? (Answer: I'm, They're)"},
        {"type": "micro_story", "title": "The Poem", "duration": 90, "content": "Write a 4-line rhyming poem about a leaf falling from a tree."},
        {"type": "riddle", "title": "The Synonym", "duration": 60, "content": "Find 3 synonyms for 'Strong'. Now find 3 for 'Calm'."},
        {"type": "micro_story", "title": "The Recipe 2", "duration": 90, "content": "Write a short recipe for a 'Healthy Alternative Drink' to replace your craving."},
        {"type": "riddle", "title": "The Antonym", "duration": 60, "content": "Find the antonym for 'Victory'. (Answer: Defeat)"},
        {"type": "micro_story", "title": "The Setting", "duration": 90, "content": "Describe a peaceful place you've been to in 4 sentences. Use all 5 senses."},
        {"type": "riddle", "title": "The Idiom", "duration": 60, "content": "What does the idiom 'Break the ice' mean? Use it in a sentence."},
        {"type": "micro_story", "title": "The Letter", "duration": 90, "content": "Write a 3-sentence thank you letter to your body for working so hard."},
        {"type": "riddle", "title": "The Proverb", "duration": 60, "content": "What does 'A stitch in time saves nine' mean?"},
        {"type": "micro_story", "title": "The Dialogue 2", "duration": 90, "content": "Write a 4-line dialogue between a cigarette and a pair of running shoes."},
        {"type": "riddle", "title": "The Metaphor", "duration": 60, "content": "Write a 1-sentence metaphor describing a craving."},
        {"type": "micro_story", "title": "The Memory 2", "duration": 90, "content": "Write down 3 things you are grateful for right now."},
        {"type": "riddle", "title": "The Simile", "duration": 60, "content": "Write a 1-sentence simile describing how your lungs feel."},
        {"type": "micro_story", "title": "The Quote", "duration": 60, "content": "Write a short inspirational quote to help you get through this craving."}
    ],
    "music": [
        {"type": "humming", "title": "Hum a Tune", "duration": 90, "content": "Hum your favourite song for 90 seconds. Notice your chest vibration."},
        {"type": "humming", "title": "Name That Tune", "duration": 60, "content": "Think of 3 songs you love. Try to recall the first line of each one."},
        {"type": "mini_game", "title": "Rhythm Tap", "duration": 60, "content": "Tap a simple rhythm on your desk (e.g., tap-tap-pause-tap). Repeat it 10 times, focusing only on the beat."},
        {"type": "humming", "title": "The Alphabet Song", "duration": 60, "content": "Try to sing the alphabet backwards in your head. It's harder than it sounds!"},
        {"type": "humming", "title": "Memory Playlist", "duration": 90, "content": "Mentally build a 5-song playlist for this exact moment. What's the vibe?"},
        {"type": "mini_game", "title": "Sound Safari", "duration": 60, "content": "Close your eyes for 60 seconds. Identify every distinct sound you hear (fan, traffic, birds, etc.)."},
        {"type": "humming", "title": "The Theme Song", "duration": 60, "content": "Imagine you are the main character in a movie. What is your theme song right now?"},
        {"type": "mini_game", "title": "Beat Drop", "duration": 60, "content": "Pick a song you know well. Try to tap the beat of the chorus on your lap with both hands."},
        {"type": "humming", "title": "The Humming Buzz", "duration": 90, "content": "Hum a very low, deep note. Feel the vibration in your chest and face. Do it for 1 minute."},
        {"type": "mini_game", "title": "Music Memory", "duration": 90, "content": "Think of the last concert or live music event you went to. Recall 3 specific details about it."},
        {"type": "humming", "title": "The Instrument", "duration": 60, "content": "If you could play any instrument perfectly right now, what would it be? Mentally play a 10-second solo."},
        {"type": "mini_game", "title": "The Bass Line", "duration": 60, "content": "Pick your favorite song. Try to hum just the bass line instead of the melody."},
        {"type": "humming", "title": "The High Note", "duration": 60, "content": "Try to hum the highest note you can, then the lowest note you can. Feel the stretch in your throat."},
        {"type": "mini_game", "title": "The Ambient Mix", "duration": 90, "content": "Listen to the ambient sounds around you. Imagine mixing them into a song (e.g., the fan is the drum, the traffic is the bass)."},
        {"type": "humming", "title": "The Lullaby", "duration": 60, "content": "Hum a slow, gentle lullaby. Focus on making your breathing slow and steady as you hum."},
        {"type": "mini_game", "title": "The 3-Second Beat", "duration": 60, "content": "Tap a beat every 3 seconds. Keep it perfectly steady for 1 minute."},
        {"type": "humming", "title": "The Harmony", "duration": 60, "content": "Hum a note. Now try to hum a harmony (a different note) over it in your head."},
        {"type": "mini_game", "title": "The Playlist Shuffle", "duration": 90, "content": "Think of 3 songs from different genres. Which one matches your current mood best?"},
        {"type": "humming", "title": "The Breathing Hum", "duration": 60, "content": "Hum on every exhale for 1 minute. Let the hum last as long as your breath does."},
        {"type": "mini_game", "title": "The Song Title", "duration": 60, "content": "If your current craving was a song title, what would it be? Now write a better title for your victory."},
        {"type": "humming", "title": "The Nostalgia", "duration": 60, "content": "Hum a song from your childhood. Notice how your body feels as you remember it."},
        {"type": "mini_game", "title": "The Instrument 2", "duration": 60, "content": "Name 5 instruments you can hear in a typical pop song."},
        {"type": "humming", "title": "The Vibrato", "duration": 60, "content": "Try to hum with a vibrato (wobbly note). It's a great way to release tension in your throat."},
        {"type": "mini_game", "title": "The Music Quiz", "duration": 90, "content": "Name 3 songs by your favorite artist."},
        {"type": "humming", "title": "The Chorus", "duration": 60, "content": "Hum just the chorus of a song you love. Sing it out loud if you're alone."},
        {"type": "mini_game", "title": "The Rhythm Pattern", "duration": 60, "content": "Tap this pattern: short-short-long, short-short-long. Repeat it 10 times."},
        {"type": "humming", "title": "The Deep Note", "duration": 60, "content": "Take a deep breath. Hum the lowest note you can while exhaling slowly."},
        {"type": "mini_game", "title": "The Genre Mix", "duration": 90, "content": "Pick 2 completely different genres (e.g., Classical and Heavy Metal). Imagine a song that combines them."},
        {"type": "humming", "title": "The Morning Tune", "duration": 60, "content": "Hum the first song that comes to mind. Don't overthink it, just go with it."},
        {"type": "mini_game", "title": "The Silence", "duration": 60, "content": "Sit in complete silence for 60 seconds. Focus on the absence of sound. Notice the ringing in your ears."},
        {"type": "humming", "title": "The Mantra", "duration": 60, "content": "Hum the word 'Om' or 'Calm' on every exhale for 1 minute."},
        {"type": "mini_game", "title": "The Songwriter", "duration": 90, "content": "Write 2 lines of a song about overcoming this craving."},
        {"type": "humming", "title": "The Whistle", "duration": 60, "content": "Try to whistle a tune. If you can't whistle, try humming a tune in a very high pitch."},
        {"type": "mini_game", "title": "The Beat Box", "duration": 60, "content": "Try to make a beatbox sound with your mouth (kick drum, snare, hi-hat). It's harder than it looks."},
        {"type": "humming", "title": "The Choir", "duration": 60, "content": "Imagine you are singing in a massive choir. What part are you singing? Soprano, Alto, Tenor, Bass?"},
        {"type": "mini_game", "title": "The Rap", "duration": 90, "content": "Write a 2-line rap about why you are stronger than your cravings."},
        {"type": "humming", "title": "The Final Note", "duration": 60, "content": "Take a deep breath in. Hum a single note until you run out of air. Then rest for 10 seconds and do it again."}
    ],
    "nature": [
        {"type": "grounding", "title": "5‑4‑3‑2‑1 Grounding", "duration": 120, "content": "Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste."},
        {"type": "insight", "title": "Nature Fact", "duration": 60, "content": "Did you know? Walking for just 15 minutes in a park reduces cortisol (stress hormone) levels significantly. If you can, step outside for a quick breath of fresh air."},
        {"type": "grounding", "title": "The Cold Sensation", "duration": 60, "content": "Go to the sink and run cold water over your wrists for 30 seconds. Focus entirely on the temperature change."},
        {"type": "insight", "title": "The Fresh Air Rule", "duration": 60, "content": "If you can, open a window or step outside for 60 seconds. Take 5 deep breaths of fresh air. It resets your nervous system."},
        {"type": "grounding", "title": "Texture Hunt", "duration": 90, "content": "Find 3 things in the room with completely different textures (rough, smooth, soft). Touch them and describe the feeling."},
        {"type": "insight", "title": "Hydration Check", "duration": 60, "content": "Go drink a glass of water slowly. Dehydration often mimics the feeling of a craving or a headache."},
        {"type": "grounding", "title": "The Weight Shift", "duration": 60, "content": "Stand up. Shift all your weight to your right foot for 30 seconds. Then shift all your weight to your left foot for 30 seconds."},
        {"type": "insight", "title": "The Green Look", "duration": 60, "content": "Look out a window or at a picture of nature. Find 5 different shades of green."},
        {"type": "grounding", "title": "Physical Scan", "duration": 90, "content": "Close your eyes. Focus on your toes. Slowly move your attention up your body to your head, noticing any tension."},
        {"type": "insight", "title": "Sunlight", "duration": 60, "content": "If the sun is out, stand in the sunlight for 60 seconds. It regulates your circadian rhythm and boosts serotonin."},
        {"type": "grounding", "title": "The Touch Test", "duration": 60, "content": "Find the coldest thing in the room. Touch it for 10 seconds. Now find the warmest thing. Touch it for 10 seconds."},
        {"type": "insight", "title": "The Plant", "duration": 60, "content": "If you have a plant nearby, look at it closely. Notice the veins on the leaves, the color variations, the soil."},
        {"type": "grounding", "title": "Sound Mapping", "duration": 90, "content": "Close your eyes. Point your finger towards the loudest sound in the room. Keep pointing for 30 seconds."},
        {"type": "insight", "title": "The Water Fact", "duration": 60, "content": "Drinking a large glass of cold water can burn up to 20 extra calories as your body works to warm it up. Drink up!"},
        {"type": "grounding", "title": "The Bare Feet", "duration": 60, "content": "If you can, take your shoes off and press your bare feet into the floor. Feel the solid ground beneath you."},
        {"type": "insight", "title": "The Forest Bathing", "duration": 60, "content": "Even looking at a photo of a forest can lower stress. Look at a nature image on your phone for 60 seconds."},
        {"type": "grounding", "title": "The Cold Air", "duration": 60, "content": "If it's cold outside, open a window and breathe in the cold air for 30 seconds. It wakes up your senses."},
        {"type": "insight", "title": "The Nature Sound", "duration": 90, "content": "Listen for 1 minute. Try to identify 3 natural sounds (wind, birds, leaves rustling)."},
        {"type": "grounding", "title": "The 10-Second Hug", "duration": 60, "content": "Hug yourself tightly for 10 seconds. It releases oxytocin, the calming hormone."},
        {"type": "insight", "title": "The Grounding Fact", "duration": 60, "content": "Physical touch grounds you. Press your palms together firmly for 10 seconds. Feel the pressure."},
        {"type": "grounding", "title": "The Stone", "duration": 60, "content": "Find a small object (a stone, a coin). Hold it in your hand. Focus entirely on its weight and texture."},
        {"type": "insight", "title": "The Sleep Fact", "duration": 60, "content": "Lack of sleep makes cravings 60% stronger. If you can, take a 10-minute nap later today."},
        {"type": "grounding", "title": "The Color Blue", "duration": 60, "content": "Find 5 things in the room that are blue. Blue is a naturally calming color."},
        {"type": "insight", "title": "The Fresh Sheet", "duration": 60, "content": "If you have clean laundry nearby, smell it. Fresh scents trigger positive memories."},
        {"type": "grounding", "title": "The Temperature Shift", "duration": 90, "content": "Hold an ice cube in your hand for 30 seconds. Focus on the melting sensation. Then run warm water over your hands."},
        {"type": "insight", "title": "The Herbal Tea", "duration": 60, "content": "If you have tea, brew a cup. Just the act of making tea is a grounding ritual."},
        {"type": "grounding", "title": "The Posture Check", "duration": 60, "content": "Sit up straight. Roll your shoulders back. Take a deep breath. Notice how much better you feel instantly."},
        {"type": "insight", "title": "The Nature Walk", "duration": 60, "content": "Even a 2-minute walk around your room or office counts as movement. Get up and walk."},
        {"type": "grounding", "title": "The Water", "duration": 60, "content": "Wash your hands slowly with soap and warm water. Focus on the sensation of the water."},
        {"type": "insight", "title": "The Pet", "duration": 60, "content": "If you have a pet, pet them for 60 seconds. If not, imagine petting a dog or cat. It lowers blood pressure."},
        {"type": "grounding", "title": "The Pressure Point", "duration": 60, "content": "Pinch the web between your thumb and index finger for 10 seconds. It's a known acupressure point for stress."},
        {"type": "insight", "title": "The Sunlight 2", "duration": 60, "content": "Open your curtains or blinds. Let natural light into the room. It signals to your brain that it's daytime."},
        {"type": "grounding", "title": "The Heavy Blanket", "duration": 60, "content": "If you have a heavy blanket or a jacket, put it over your shoulders. The weight is incredibly calming."},
        {"type": "insight", "title": "The Healthy Snack", "duration": 60, "content": "Eat a small healthy snack (nuts, fruit). Cravings are often just your body asking for energy."},
        {"type": "grounding", "title": "The Ear Massage", "duration": 60, "content": "Massage your earlobes gently for 30 seconds. It stimulates calming nerve endings."},
        {"type": "insight", "title": "The Breathing Fact", "duration": 60, "content": "Slow breathing (6 breaths per minute) is scientifically proven to reduce anxiety within 2 minutes."},
        {"type": "grounding", "title": "The Stretch", "duration": 60, "content": "Stand up. Reach for the ceiling. Stretch your fingers wide. Take a deep breath. Let it go."},
        {"type": "insight", "title": "The Progress", "duration": 60, "content": "Remind yourself: Every craving you beat rewires your brain to be stronger against the next one."}
    ],
    "default": [
        {"type": "breathing", "title": "Box Breathing", "duration": 120, "content": "Inhale 4s → hold 4s → exhale 4s → hold 4s. Repeat 6 cycles."},
        {"type": "meme", "title": "Meme Break", "duration": 60, "content": "Open https://meme-api.com/gimme and laugh at one meme."},
        {"type": "grounding", "title": "Quick Grounding", "duration": 60, "content": "Press your feet firmly into the floor. Notice 3 physical sensations in your body right now."},
        {"type": "insight", "title": "The 3-Minute Rule", "duration": 60, "content": "Cravings typically peak and then fade within 3 to 5 minutes. You just need to outlast this wave. You are doing it right now."},
        {"type": "breathing", "title": "Deep Sigh", "duration": 60, "content": "Take a deep breath in through your nose, and let it out with a big audible sigh. Do it 5 times."},
        {"type": "meme", "title": "Random Fact", "duration": 60, "content": "Did you know? Your brain uses 20% of your body's oxygen. Breathing deeply literally feeds your brain."},
        {"type": "grounding", "title": "The Cold Shower", "duration": 60, "content": "If you have a minute, splash cold water on your face. It triggers the mammalian dive reflex, instantly slowing your heart rate."},
        {"type": "insight", "title": "The Money Saved", "duration": 60, "content": "Think about what you were going to spend on tobacco today. What could you buy with that instead?"},
        {"type": "breathing", "title": "Humming Breath", "duration": 60, "content": "Take a deep breath in. On the exhale, hum loudly until you run out of air. Repeat 3 times."},
        {"type": "meme", "title": "The Random Challenge", "duration": 60, "content": "Think of a number between 1 and 10. Do that many pushups (or squats) right now."},
        {"type": "grounding", "title": "The Clock Watch", "duration": 60, "content": "Look at a clock or your phone. Watch the seconds tick by for a full minute, focusing only on the movement."},
        {"type": "insight", "title": "The Heart Rate", "duration": 60, "content": "Place two fingers on your wrist. Find your pulse. Count how many beats you feel in 15 seconds, then multiply by 4."},
        {"type": "breathing", "title": "The Breath Count", "duration": 90, "content": "Close your eyes. Count your breaths up to 10, then start over. Don't let your mind wander past the number."},
        {"type": "meme", "title": "Fun Fact", "duration": 60, "content": "Did you know? The average human produces enough saliva in their lifetime to fill two swimming pools. Gross, but cool!"},
        {"type": "grounding", "title": "The Weight", "duration": 60, "content": "Push your hands together in front of your chest as hard as you can for 10 seconds. Release. Feel the tension leave."},
        {"type": "insight", "title": "The 5-Second Rule", "duration": 60, "content": "When a craving hits, count backward from 5 (5-4-3-2-1) and then take one physical action (stand up, drink water)."},
        {"type": "breathing", "title": "Alternate Breath", "duration": 60, "content": "Inhale through left nostril, exhale through right. Inhale through right, exhale through left. Repeat 5 times."},
        {"type": "meme", "title": "The Joke", "duration": 60, "content": "Think of the worst joke you know. Laugh at how bad it is."},
        {"type": "grounding", "title": "The 3-Sounds", "duration": 60, "content": "Close your eyes. Name 3 distinct sounds you can hear right now."},
        {"type": "insight", "title": "The Facts", "duration": 60, "content": "Did you know? After 20 minutes of not smoking, your heart rate drops back to normal."},
        {"type": "breathing", "title": "The Long Exhale", "duration": 90, "content": "Inhale for 4 seconds. Exhale for 8 seconds. Repeat 5 times. The long exhale triggers the relaxation response."},
        {"type": "meme", "title": "The Dance Break", "duration": 60, "content": "Put on one song you love. Dance like no one is watching for 60 seconds. It's scientifically proven to boost mood."},
        {"type": "grounding", "title": "The Object Focus", "duration": 60, "content": "Pick up an object on your desk. Look at it for 60 seconds. Notice every detail, edge, and color."},
        {"type": "insight", "title": "The Hydration", "duration": 60, "content": "Go drink a full glass of water right now. It flushes out toxins and reduces cravings."},
        {"type": "breathing", "title": "The Box 2", "duration": 60, "content": "Inhale 4s, hold 4s, exhale 4s, hold 4s. Do it while picturing a square being drawn."},
        {"type": "meme", "title": "The Pet Meme", "duration": 60, "content": "Look up a picture of a cute animal on your phone. Focus on how it makes you feel."},
        {"type": "grounding", "title": "The Hand Massage", "duration": 60, "content": "Massage the palm of your left hand with your right thumb for 30 seconds. Switch hands."},
        {"type": "insight", "title": "The Streak", "duration": 60, "content": "Check your streak on the dashboard. Remind yourself of why you started."},
        {"type": "breathing", "title": "The 4-7-8", "duration": 90, "content": "Inhale 4s. Hold 7s. Exhale 8s. Repeat 4 cycles. It's the most powerful anti-anxiety breath."},
        {"type": "meme", "title": "The Dance", "duration": 60, "content": "Do 10 jumping jacks. Then 10 squats. Then 10 arm circles. You're done."},
        {"type": "grounding", "title": "The Cold Water", "duration": 60, "content": "Run cold water over your hands for 30 seconds. It distracts your nervous system."},
        {"type": "insight", "title": "The Savings", "duration": 60, "content": "Open your dashboard. Look at the 'Saved' card. That's real money in your pocket."},
        {"type": "breathing", "title": "The Focus", "duration": 60, "content": "Close your eyes. Focus on the breath entering your nose. Don't change it, just observe it for 60 seconds."},
        {"type": "meme", "title": "The Challenge", "duration": 60, "content": "Hold your breath for as long as you can. Then take 3 deep breaths. Notice the rush."},
        {"type": "grounding", "title": "The Posture", "duration": 60, "content": "Sit up straight. Roll your shoulders back. Take a deep breath. Smile for 10 seconds."},
        {"type": "insight", "title": "The Future", "duration": 60, "content": "Imagine yourself 1 month from now, feeling healthier and proud of beating this craving."}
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