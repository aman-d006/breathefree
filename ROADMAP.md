# Let'sUnhook Product Roadmap & Brainstorming

This document outlines future features based on user psychology, behavioural economics, and habit formation. 

## Phase 1: Quick Wins (High Impact, Low Effort)
* **Milestone Badges:** Add visual rewards for 3-day, 7-day, 30-day streaks on the dashboard. (Gamification)
* **Dynamic Daily Quotes:** Rotate a motivational quote or health tip at the top of the dashboard.
* **Edit Profile:** Allow users to update their baseline habits and interests (so the savings calculator and SOS engine update dynamically).
* **Widget-Ready API:** Create a simple endpoint to expose streak data for future mobile widgets.

## Phase 2: Engagement & Retention (Medium Effort)
* **Reminder Time Preferences:** Let users pick what time they get their daily push notification (currently hardcoded to 20:00 UTC).
* **Savings Goals:** Let users set a target (e.g., "Save ₹5000 for a vacation"). Show a progress bar on the dashboard.
* **"Panic Button" Widget:** A floating SOS button visible on all screens for immediate crisis access.
* **Trigger Heatmap:** A calendar view showing which days/times the user is most vulnerable to cravings.

## Phase 3: Advanced Tech & Social (High Effort)
* **AI SOS Coach:** Integrate OpenAI/Anthropic to generate dynamic, unique 2-minute activities based on the exact trigger text the user types.
* **Community Support:** Anonymous, moderated forum or chat rooms for users to share wins and struggles.
* **Family/Friend Mode:** Allow a user to link one "buddy" who receives a push notification if the user is having a high-craving day (opt-in only).
* **PWA Offline Mode:** Cache the SOS activities and tracking form so they work even without internet (Service Worker implementation).
* **Data Export:** Allow users to download their tracking data as a PDF to show their doctor.

## Psychological Hook: The "Leaf" Metaphor
The brand is *Let'sUnhook*. The visual metaphor is a growing leaf. 
* Every time a user logs a craving *without* smoking, the leaf grows slightly.
* We should build an animated SVG on the dashboard that visually sprouts leaves based on their weekly progress. This visual feedback is proven to boost retention in health apps.