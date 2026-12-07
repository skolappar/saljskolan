# Säljskolan

Learn to sell by practising – for ages about 14–18 (åk 8 to gymnasium). Selling here means
understanding what the other person needs, giving a real reason, asking clearly, taking a no
gracefully and keeping the relationship. No dirty tricks: pressure tactics appear only as pitfalls
and in "Genomskåda tricket", where the pupil learns to recognise them and say no.

Plain HTML, CSS and JavaScript – no build step, no packages, no server. Serve the folder as it is.

## Parts
- **Grunderna** – 8 short lessons (cards + one exercise each: choose, sort or order).
- **Situationer** – 10 branching conversations (5 choices each, three endings), every choice with
  feedback naming the technique and its origin.
- **Invändningskort** – build the answer to an objection from three parts; 18 cards, the deck grows,
  optional 30 s timer, streaks. After the second no, the best answer is to stop politely.
- **Torgdagen** – sell fika or Mayflowers to 10 people (3 likely yes, 2 maybe, 5 no, each with a hidden
  need). Badges Nej-samlaren and Ärlig säljare.
- **Rollspel med AI** – free typed conversation (or spoken via `/talk`), max 10 turns, then a coach turn.
- **Genomskåda tricket** – 12 cases of pressure used on you (and a few from the dinner table).
- **Min säljresa** – levels and 8 badges, kept in `localStorage` only.
- **För lärare och vuxna** and **Källor**.

Content is in `content.js`, the engine in `app.js`.

## AI
The role-play calls `POST https://api.shipholm.com/ai/saljskolan` (Shipholm web AI; it only answers the
published app's own origins). The page cannot send a system message, so the role brief travels in the
first user turn; history is trimmed to the platform's limits (12 messages, 4000 characters). 429/402
show a kind "dagens AI-samtal är slut" message; everything else in the app works without AI.
The microphone loads `https://api.shipholm.com/talk.js` only when tapped; typing always works.
Suggested owner instruction for `enable_web_ai`: "Du spelar en person i ett rollspel för tonåringar som
övar att övertyga. Svara kort på svenska, håll dig i rollen, fråga aldrig efter personuppgifter."

## Curriculum (Lgr22) – `curriculum.json`
- SV.7-9.2.1 – Olika former av samtal … lyssna, ställa frågor och föra resonemang, samt formulera och bemöta argument.
- SV.7-9.4.3 – Skillnader i språkanvändning beroende på syfte, mottagare och sammanhang. Språkets betydelse för att utöva inflytande.
- HKK.7-9.2.3 – Skillnaden mellan saklig konsumentinformation och annan påverkan på konsumtionsval.
- HKK.7-9.2.2 – Att handla på kredit, teckna abonnemang samt låna och spara pengar.

## Sources
Ideas are paraphrased in our own words; nothing is quoted. Jeb Blount, *Objections* (2018), *Inked*
(2020), *Fanatical Prospecting* (2015), all Wiley; Robert Cialdini, *Influence* (1984); Chris Voss & Tahl
Raz, *Never Split the Difference* (2016); Dale Carnegie, *How to Win Friends and Influence People*
(1936); Langer, Blank & Chanowitz (1978); Freedman & Fraser (1966). See the Källor page.
