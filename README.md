You are a senior full-stack debugging engineer working on the LawMitra AI project.

Your task is to FIX and IMPROVE the existing application behavior without breaking the current UI.

====================================================
PROBLEM 1 — HOME PAGE CHAT TRANSITION
====================================================

Current behavior:
When clicking “Start Free Chat” on the landing page, the app directly switches to the chat page abruptly.

Required behavior:
I want the chat experience to feel modern and premium like ChatGPT / Perplexity / Claude.

Fix requirements:

1. The transition from landing page → chat page must be smooth and animated.
2. The landing page should fade out and the chat UI should slide/fade in.
3. The chat page should initially show:
   - centered welcome area
   - large AI logo/icon
   - suggested prompts
   - smooth entrance animation
4. Add:
   - glassmorphism
   - floating gradients
   - smooth motion
   - modern AI SaaS feel
5. Preserve mobile responsiveness.
6. Improve spacing and visual hierarchy.
7. Add subtle loading transition before chat appears.
8. Do NOT abruptly hide/show pages using simple display:none logic.
9. Replace current page switching logic with animated state-based transitions.

The final experience should feel:
- premium,
- modern,
- startup-quality,
- emotionally calming.

====================================================
PROBLEM 2 — BAD INTENT DETECTION
====================================================

Current issue:
Simple greetings like:
- “hiii”
- “hello”
- “heyyy”
- “yo”
- “sup”

incorrectly trigger serious legal issue responses like:
- medical negligence
- high risk warnings
- legal escalation

This is a major AI routing bug.

====================================================
FIX THE AI MESSAGE CLASSIFICATION SYSTEM
====================================================

The AI currently over-detects legal categories.

Implement a proper intent classification pipeline.

====================================================
REQUIRED FIXES
====================================================

1. NORMALIZE USER INPUT

Before classification:
- lowercase text
- trim spaces
- remove repeated characters

Examples:
"hiii" → "hi"
"heyyyy" → "hey"
"helloooo" → "hello"

====================================================
2. CREATE GREETING DETECTION
====================================================

Detect greetings BEFORE legal classification.

Greeting examples:
- hi
- hello
- hey
- hiii
- yo
- good morning
- good evening
- sup
- salam
- assalamualaikum

If greeting detected:
Return ONLY friendly greeting UI.

Example response:

“Hi there 😊
What do you need help with?

You can:
• describe your issue
• upload a suspicious screenshot
• ask about scams
• generate complaint drafts”

DO NOT:
- trigger risk analysis
- trigger legal templates
- show sanctions
- show emergency escalation
- show complaint drafts
- show legal issue categories

====================================================
3. ADD CONFIDENCE-BASED CLASSIFICATION
====================================================

Do not classify a message into legal categories unless confidence is high.

Bad behavior:
"hiii" → medical negligence

Correct behavior:
"hiii" → greeting

If confidence is LOW:
Ask follow-up question instead of hallucinating legal category.

Example:

“I’m not fully sure what issue you’re facing yet.
Could you explain your situation in a little more detail?”

====================================================
4. IMPROVE CATEGORY DETECTION
====================================================

Only trigger categories when clear keywords exist.

Examples:

Cyber Fraud:
- otp
- scam
- hacked
- upi
- phishing
- fraud
- money deducted

Salary Issues:
- salary
- employer
- unpaid
- PF
- fired

Landlord:
- landlord
- rent
- deposit
- eviction

Medical:
- hospital
- treatment
- doctor
- surgery
- diagnosis

====================================================
5. ADD SAFE FALLBACK RESPONSE
====================================================

If no category matches:
Return calm conversational response instead of hallucinating.

Example:

“I’d like to understand your issue better.
Can you explain what happened?”

====================================================
6. REFACTOR THE AI ENGINE
====================================================

Refactor:
- ai/engine.js
- ai/intents.js
- ai/greetings.js
- ai/responses.js

Create clean architecture:

1. normalizeInput()
2. detectGreeting()
3. detectIntent()
4. confidenceScoring()
5. fallbackResponse()

====================================================
7. ADD DEBUG LOGGING
====================================================

Console log:
- normalized input
- detected intent
- confidence score
- selected response type

This helps debugging.

====================================================
8. UI IMPROVEMENTS
====================================================

Improve AI response cards:
- spacing
- typography
- section hierarchy
- risk banners
- loading animation

Make responses feel:
- less robotic
- more conversational
- more premium

====================================================
9. IMPORTANT
====================================================

DO NOT break:
- current project structure
- existing chat functionality
- complaint generation
- category cards
- mobile responsiveness

Only improve and fix.

====================================================
FINAL GOAL
====================================================

The AI should behave intelligently and naturally.

Greetings should feel human.

Legal analysis should ONLY happen when user actually describes a legal/civic issue.

The app should feel like:
- a real AI startup,
- emotionally intelligent,
- polished,
- modern,
- and production-ready.

Return:
- all updated files
- complete replacement code
- clean architecture
- comments explaining major fixes.
