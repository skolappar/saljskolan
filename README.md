# Säljskolan – öva på att övertyga, fråga och klara ett nej

Säljskolan – öva på att övertyga, fråga och klara ett nej is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://saljskolan.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/saljskolan

> Öva på att sälja och övertyga: fråga tydligt, hitta behovet, bemöt invändningar, ta ett nej snyggt – och genomskåda fulknepen som används på dig.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Öva på att sälja och övertyga: fråga tydligt, hitta behovet, bemöt invändningar, ta ett nej snyggt – och genomskåda fulknepen som används på dig.

![Säljskolan – öva på att övertyga, fråga och klara ett nej](https://www.skolappar.org/images/33894a536083fc57753c8f4d6ae19bf9.png)

**Spela:** https://saljskolan.skolappar.org · **På Skolappar:** [skolappar.org/app/saljskolan](https://www.skolappar.org/app/saljskolan) · öppen källkod (MIT)

## Om appen

Säljskolan tränar något alla gör: att få någon att säga ja – till nya skridskor, en sovövernattning, ett sommarjobb eller en majblomma vid dörren. Eleven går korta lektioner, väljer väg genom tio samtal där varje val får en kommentar och en namngiven teknik, bygger svar på invändningar i ett kortspel och säljer fika till tio personer på Torgdagen – där de flesta säger nej. I rollspelet övar eleven fritt med en AI som spelar förälder, kund eller chef. Inga fulknep lärs ut: falsk brådska, tjat och bluff finns bara som fallgropar och i delen Genomskåda tricket, där eleven lär sig känna igen tryck och säga nej. Idéerna bygger på kända böcker om försäljning och påverkan, med källor i appen. Gratis – ingen reklam, inga köp.

## Läroplanen

Säljskolan följer Lgr22 och tränar det här centrala innehållet:

- **Hem- och konsumentkunskap, åk 7–9 – Privatekonomi och konsumtion:** Att handla på kredit, teckna abonnemang samt låna och spara pengar. (HKK.7-9.2.2)
- **Hem- och konsumentkunskap, åk 7–9 – Privatekonomi och konsumtion:** Skillnaden mellan saklig konsumentinformation och annan påverkan på konsumtionsval. Reklam i olika former, även dolda reklambudskap. (HKK.7-9.2.3)
- **Svenska, åk 7–9 – Tala, lyssna och samtala:** Olika former av samtal. Att delta aktivt, uttrycka känslor, tankar och kunskaper, lyssna, ställa frågor och föra resonemang, samt formulera och bemöta argument. (SV.7-9.2.1)
- **Svenska, åk 7–9 – Språkbruk:** Skillnader i språkanvändning beroende på syfte, mottagare och sammanhang. Språkets betydelse för att utöva inflytande. (SV.7-9.4.3)

## Om Skolappar

Säljskolan är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Säljskolan körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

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

## Sources

Ideas are paraphrased in our own words; nothing is quoted. Jeb Blount, *Objections* (2018), *Inked*
(2020), *Fanatical Prospecting* (2015), all Wiley; Robert Cialdini, *Influence* (1984); Chris Voss & Tahl
Raz, *Never Split the Difference* (2016); Dale Carnegie, *How to Win Friends and Influence People*
(1936); Langer, Blank & Chanowitz (1978); Freedman & Fraser (1966). See the Källor page.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
