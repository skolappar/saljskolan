'use strict';
// Säljskolan – all content. Everything is written in our own words. Ideas from books are credited
// with one neutral line (SRC); nothing is quoted from them. app.js is the engine.

// ---------- Sources: one line of origin per technique card ----------
const SRC = {
  O: 'Idé från Jeb Blount, <i>Objections</i> (2018)',
  I: 'Idé från Jeb Blount, <i>Inked</i> (2020)',
  F: 'Idé från Jeb Blount, <i>Fanatical Prospecting</i> (2015)',
  V: 'Idé från Chris Voss, <i>Never Split the Difference</i> (2016)',
  C: 'Idé från Robert Cialdini, <i>Influence</i> (1984)',
  K: 'Idé från Dale Carnegie, <i>How to Win Friends and Influence People</i> (1936)',
  FF: 'Idé från en studie av Jonathan Freedman och Scott Fraser (1966)',
};

// ---------- Techniques: the name, what it is in one or two lines, its origin (none = common sense) ----------
const TECH = {
  oppen: { name: 'Öppen fråga', text: 'En fråga som inte går att svara ja eller nej på: vad, hur, vilken. Den får den andra att berätta vad som faktiskt spelar roll.' },
  lyssna: { name: 'Lyssna på riktigt', text: 'Låt den andra prata klart, avbryt inte och fyll inte i. Det som sägs efter en kort paus är ofta det viktigaste.', src: 'K' },
  spegla: { name: 'Sätt ord på känslan', text: 'Säg lugnt vad du tror att den andra känner: ”Det låter som att du är orolig för …”. Den andra känner sig förstådd och berättar mer.', src: 'V' },
  skal: { name: 'Ett riktigt skäl – ”för att …”', text: 'En fråga med ett äkta skäl får oftare ja. Skälet ska vara sant och gärna handla om vad den andra får ut av det.', src: 'F' },
  vinst: { name: 'Vad får den andra ut av det?', text: 'Ingen säger ja för att du vill ha något. Säg vad det betyder för dem: mindre oro, något nyttigt, något konkret.', src: 'F' },
  fraga: { name: 'Fråga tydligt – sedan tyst', text: 'Säg exakt vad du vill och när. Sluta sedan prata. Den som fyller tystnaden pratar ofta bort sitt eget ja.', src: 'O' },
  avsats: { name: 'En inövad första mening', text: 'En kort mening du kan utantill, som ”Hur menar du?” eller ”Det förstår jag”. Den köper dig en sekund att tänka i stället för att bli arg eller ge upp.', src: 'O' },
  bvf: { name: 'Bekräfta – förklara värdet – fråga igen', text: 'Visa att du hört invändningen, säg kort vad den andra vinner, och fråga igen lika tydligt. Inget bråk.', src: 'O' },
  klargora: { name: 'Hur menar du?', text: 'Gissa inte vad en invändning betyder. Fråga. ”För dyrt” kan betyda tio olika saker.', src: 'O' },
  isolera: { name: 'Finns det något mer?', text: 'Innan du svarar: fråga om det finns något mer som oroar. Då hittar du den verkliga anledningen.', src: 'O' },
  smasteg: { name: 'Ett litet första steg', text: 'Föreslå något litet och ärligt först – en provgång, en provmånad. Ett litet ja är lättare än ett stort, och ingen blir lurad.', src: 'O' },
  reserv: { name: 'En reservplan', text: 'Om svaret ändå är nej: ha ett mindre förslag redo. Ett halvt ja är bättre än inget, och relationen håller.', src: 'O' },
  nasta: { name: 'Ett tydligt nästa steg', text: '”Vi hörs” är inget nästa steg. ”Kan jag komma tillbaka på torsdag klockan tre?” är det.', src: 'O' },
  gota: { name: 'Ge och ta', text: 'Erbjud något som kostar dig lite men betyder mycket för den andra – som att sms:a när du kommit fram – i utbyte mot det du ber om. Öppet, inte som ett trick.', src: 'I' },
  wait: { name: 'Varför pratar jag?', text: 'Märker du att du argumenterar: sluta och ställ en fråga i stället. Ofta finns en oro bakom som går att lösa.', src: 'I' },
  lugn: { name: 'Lugn smittar', text: 'Den andra tar efter ditt humör. Lugn röst och lugna svar gör samtalet lugnt – stress gör samtalet stressat.', src: 'O' },
  lugnmot: { name: 'Svara inte med samma ton', text: 'Blir den andra hård eller sur: var lugn och artig. Det oväntade lugnet brukar dra ner tonen.', src: 'I' },
  stopp: { name: 'Ta ett nej snyggt', text: 'Efter andra nejet: tacka och avsluta vänligt. Ett nej som tas snyggt lämnar dörren öppen till nästa gång.', src: 'O' },
  rbo: { name: 'Vilket sorts nej?', text: 'Ett reflexnej (”nej tack”) är automatiskt. En undanflykt (”hör av dig senare”) är ett artigt sätt att slippa. En riktig invändning har ett skäl – den går att prata om.', src: 'O' },
  nasta_: { name: 'NÄSTA!', text: 'Ett nej handlar oftast om den andras dag, inte om dig. Säg ”nästa” för dig själv och gå vidare.', src: 'F' },
  dettadet: { name: 'Vad vill jag egentligen?', text: 'När känslan tar fart: vill jag vinna grälet – eller få det jag kom för? Fråga dig själv innan du svarar.', src: 'O' },
  siffra: { name: 'Ja har ett nummer', text: 'Frågar du tillräckligt många kommer ja. Räkna försöken, inte bara jaen – och ändra en sak i taget för att bli bättre.', src: 'O' },
  plan: { name: 'Fyra frågor innan', text: 'Vad vet jag? Vad vill jag veta? Vad är målet i dag? Vilket nästa steg vill jag ha? Svara på dem innan ett viktigt samtal.', src: 'O' },
  bevis: { name: 'Ärligt socialt bevis', text: 'Människor lyssnar på andra som liknar dem. Säg vad andra faktiskt tyckt – aldrig något påhittat.', src: 'O' },
  pais: { name: 'Pausa och spara frågan', text: 'Kommer en sidofråga tidigt: andas, visa att du hört den, och ta den när den passar. Gå inte i försvar.', src: 'O' },
  fem: { name: 'De fem tysta frågorna', text: 'Gillar jag dig? Lyssnar du? Får du mig att känna mig viktig? Förstår du mig? Litar jag på dig? Det är det folk egentligen avgör.', src: 'I' },
  bekant: { name: 'Bli känd innan du ber', text: 'Folk säger oftare ja till någon de känner. Hjälp till, var där, ge värde först – sedan kan du be.', src: 'F' },
  varde: { name: 'Ge värde först', text: 'När ingen köper: gör något som är nyttigt på riktigt, gratis. Förtroende kommer före ja.', src: 'F' },
  forbered: { name: 'Öva de svåra frågorna', text: 'Skriv ner de tre frågor du är mest rädd för och öva svaren högt med någon. Då blir de mindre farliga.', src: 'O' },
  // the pitfalls: what we do NOT do
  brådska: { name: 'Falsk brådska', text: 'Att hitta på att något tar slut eller måste bestämmas nu. Det är ett fulknep – folk märker det, och förtroendet går.', bad: true },
  tjat: { name: 'Tjat efter nej', text: 'Fråga igen efter andra nejet blir tjat. Det kostar relationen och ger nästan aldrig ja.', bad: true },
  brak: { name: 'Bråka om invändningen', text: 'Säger du emot gräver den andra ner sig. Fråga i stället vad som ligger bakom.', bad: true },
  svag: { name: 'Fråga svävande', text: '”Du vill väl inte …?” säger att du väntar dig ett nej. Då får du ofta ett.', bad: true },
  overprat: { name: 'Prata bort ett ja', text: 'Efter frågan: tyst. Den som fortsätter prata hittar ofta på problem som den andra inte ens tänkt på.', bad: true },
  lurendrej: { name: 'Lögn eller överdrift', text: 'En liten lögn för att få ja kostar mer än den ger. Ärlighet är det som säljer i längden.', bad: true },
};

// ---------- 1. Grunderna: short lessons, cards + one exercise each ----------
// exercise kinds: choose (one best answer, explanation per option), sort (put items in bins), order (tap in order)
const LESSONS = [
  { id: 'vad', title: 'Vad är att sälja?', glyph: '↔', cards: [
    ['Du säljer oftare än du tror', 'Att få en sovövernattning, ett sommarjobb eller en kompis att följa med på en grej – allt är att få någon att säga ja. Det är att sälja.'],
    ['Sälja = hjälpa någon att bestämma sig', 'Bra försäljning är inte att lura någon. Det är att förstå vad den andra behöver, visa hur ditt förslag hjälper, och låta den andra välja.'],
    ['Värde för båda', 'Ett bra ja är ett ja som båda är nöjda med i morgon också. Om någon känner sig lurad efteråt har du förlorat mer än du vann.'],
  ], ex: { kind: 'choose', q: 'Vilken av de här är bäst försäljning?', opts: [
    ['Ida frågar vad grannen brukar baka, och berättar sedan att klassens kanelbullar är nybakade i dag.', 1, 'Ja. Hon tar reda på vad grannen gillar och visar hur bullarna passar. Värde för båda.'],
    ['Omar säger att det bara finns tre bullar kvar fast korgen är full.', 0, 'Det är falsk brist – ett fulknep. Det kan ge ett ja i dag men förtroendet försvinner.'],
    ['Saga pratar oavbrutet i två minuter om klassresan.', 0, 'Hon pratar mest om sig själv. Grannen får inte veta vad hen själv vinner.'],
  ] }, now: 'Du vet att sälja är att hjälpa någon att bestämma sig – med värde för båda.' },

  { id: 'behov', title: 'Hitta det verkliga behovet', glyph: '?', cards: [
    ['Det som sägs är toppen av isberget', '”Nej, det är för dyrt” kan betyda att pengarna är slut den här månaden – eller att pappa är rädd att du slutar efter två veckor. Du vet inte förrän du frågar.'],
    ['Öppna frågor', 'Börja med vad, hur eller vilken: ”Vad oroar dig mest?” ”Hur skulle det kunna funka?” Frågor som går att svara ja eller nej på stänger samtalet.'],
    ['Lyssna – och sätt ord på känslan', 'Låt den andra prata klart. Säg sedan lugnt vad du hör: ”Det låter som att du är orolig för att jag kommer hem sent.” Pausa. Ofta kommer det viktigaste nu.', 'V'],
  ], ex: { kind: 'sort', q: 'Öppen eller stängd fråga? Tryck på en fråga och sedan på rätt låda.', bins: ['Öppen', 'Stängd'], items: [
    ['Vad skulle få dig att känna dig trygg med det?', 0], ['Får jag?', 1], ['Hur brukar ni göra när ni anställer på sommaren?', 0],
    ['Är det för dyrt?', 1], ['Vilken del känns mest osäker?', 0], ['Gillar du kanelbullar?', 1],
  ], why: 'Öppna frågor börjar ofta med vad, hur eller vilken. De ger dig information – stängda frågor ger bara ja eller nej.' },
    now: 'Du kan ställa öppna frågor och lyssna efter det som ligger bakom.' },

  { id: 'skal', title: 'Skälet – ”för att …”', glyph: '∵', cards: [
    ['Ett skäl gör skillnad', 'En fråga med ”för att …” får oftare ja än en fråga utan skäl. Det finns ett känt experiment med en kö till en kopiator som visar det (Ellen Langer m.fl., 1978).', 'F'],
    ['Skälet ska vara sant', 'Ett påhittat skäl fungerar en gång. Sedan litar ingen på dig. Säg det verkliga skälet.'],
    ['Bäst: ett skäl som handlar om den andra', 'Den andra frågar sig tyst: vad får jag ut av det? ”För att du slipper skjutsa mig” säger mer än ”för att jag vill”.', 'F'],
  ], ex: { kind: 'choose', q: 'Du vill sova över hos Elin på lördag. Vilket skäl är starkast för din mamma?', opts: [
    ['”… för att Elins mamma är hemma, vi gör klart historiearbetet, och jag är hemma klockan elva på söndag.”', 1, 'Ja. Tre sanna skäl som svarar på det en förälder oroar sig för: vuxen hemma, skolan, tider.'],
    ['”… för att alla andra får.”', 0, '”Alla andra” är sällan sant, och det handlar inte om det mamma bryr sig om. Känner du igen den från middagsbordet?'],
    ['”… för att jag vill.”', 0, 'Ett skäl, men bara för dig. Mamma får inget svar på det hon undrar över.'],
  ] }, now: 'Du ger ett sant skäl som handlar om vad den andra vinner.' },

  { id: 'fraga', title: 'Fråga tydligt – sedan tyst', glyph: '…', cards: [
    ['Säg vad du vill', 'Många får inte det de vill ha för att de aldrig frågar rakt ut. ”Kan jag få …?” med en tid och en plats är lättare att säga ja till än ett vagt ”jag tänkte kanske …”.', 'O'],
    ['Svävande låter som att du väntar dig nej', '”Du vill väl inte köpa något?” bjuder in till ett nej. ”Vill du ha en eller två?” låter som att ja är normalt. Fråga rakt – men lämna alltid plats för ett nej.'],
    ['Var tyst efteråt', 'Tystnaden efter en fråga känns lång. Den som fyller den börjar ofta prata bort sitt eget ja: ”… men det är kanske dumt, och det kanske regnar …”. Fråga, och vänta.', 'O'],
  ], ex: { kind: 'choose', q: 'Du ringer ett café om sommarjobb. Vilket är bäst?', opts: [
    ['”Jag skulle vilja komma förbi på tisdag klockan tio och lämna mitt CV. Passar det?” – och sedan tyst.', 1, 'Tydligt: vad, när, och en fråga. Sedan tystnad så att chefen kan svara.'],
    ['”Hej, eh, jag undrade bara om ni kanske, typ, behöver någon? Annars är det lugnt.”', 0, 'Svävande, och du ger chefen ett färdigt nej (”annars är det lugnt”).'],
    ['”Jag kan börja i morgon. Ni anställer mig väl? Jag har ändå inget annat.”', 0, 'Tydligt men pushigt, och du låter desperat. Den som behöver ett ja för mycket får det mer sällan.'],
  ] }, now: 'Du kan fråga rakt ut, med tid och plats – och vara tyst medan den andra tänker.' },

  { id: 'nej', title: 'Olika sorters nej', glyph: '≠', cards: [
    ['Reflexnej', 'Ett automatiskt svar: ”nej tack”, ”jag tittar bara”. Det är inte genomtänkt – ofta har personen inte ens hört vad du sa.', 'O'],
    ['Undanflykt', 'Ett artigt sätt att slippa: ”hör av dig senare”, ”skicka info”. Båda låtsas att det är ett riktigt svar.', 'O'],
    ['Riktig invändning', 'Ett nej med ett skäl: ”Vi anställer bara från 16 år.” Det är faktiskt bra – nu vet du något att prata om, eller när du ska komma tillbaka.', 'O'],
  ], ex: { kind: 'sort', q: 'Vilket sorts nej? Tryck på ett svar och sedan på rätt låda.', bins: ['Reflexnej', 'Undanflykt', 'Riktig invändning'], items: [
    ['”Nej tack.” (utan att titta upp)', 0], ['”Skicka en länk så kollar jag sen.”', 1], ['”Jag köpte en majblomma av mitt barnbarn i går.”', 2],
    ['”Jag tittar bara.”', 0], ['”Fråga igen nästa månad.”', 1], ['”Vi har inte råd den här månaden, bilen gick sönder.”', 2],
  ], why: 'Reflexnej är automatiska, undanflykter är artiga sätt att slippa, och en riktig invändning har ett skäl du kan prata om.' },
    now: 'Du kan höra skillnad på ett reflexnej, en undanflykt och en riktig invändning.' },

  { id: 'invand', title: 'Hantera en invändning', glyph: '↺', cards: [
    ['1. Bekräfta', 'Börja med en kort, lugn mening som visar att du hört: ”Det förstår jag.” ”Bra fråga.” Du har övat den, så den kommer av sig själv – och du får en sekund att tänka.', 'O'],
    ['2. Förklara värdet – 3. fråga igen', 'Säg kort vad den andra vinner, med deras ord. Fråga sedan igen, lika tydligt som första gången. Bråka aldrig om invändningen.', 'O'],
    ['Andra nejet = avsluta snyggt', 'Blir det nej en gång till: tacka och avsluta vänligt. Det är inget misslyckande – det är en färdighet. Här i appen ger det poäng.', 'O'],
  ], ex: { kind: 'order', q: 'Grannen säger: ”Jag har redan en majblomma.” Lägg svaret i rätt ordning – tryck på delarna i tur och ordning.', parts: [
    'Vad roligt att du redan stöttar dem!', 'Många köper en extra till bilen eller att ge bort.', 'Vill du ha en till?',
  ], labels: ['Bekräfta', 'Värde', 'Fråga igen'], why: 'Först bekräfta (inget bråk), sedan ett kort värde med grannens ögon, sist en tydlig fråga. Säger grannen nej igen: tacka och gå vidare.' },
    now: 'Du kan bemöta en invändning i tre steg – och avsluta snyggt efter andra nejet.' },

  { id: 'lugn', title: 'Lugn under ett nej', glyph: '≈', cards: [
    ['Ett nej känns i kroppen', 'Hjärnan tar ett nej nästan som ett hot: pulsen går upp och det är svårt att tänka. Det är normalt. Du kan inte stänga av det, men du kan välja vad du gör sedan.', 'O'],
    ['Vad säger du till dig själv?', 'Efter ett surt nej spelar man upp det igen och igen. Personen har oftast redan glömt dig. Byt rösten i huvudet: ”Det handlade om hens dag. Nästa.”', 'F'],
    ['Vad vill jag egentligen?', 'När du blir arg på ett nej från en förälder: vill du vinna grälet – eller få skridskorna till våren? Andas, och välj det du egentligen vill.', 'O'],
  ], ex: { kind: 'choose', q: 'Tredje dörren i rad smälls igen. Vad säger du till dig själv?', opts: [
    ['”Okej, det handlade inte om mig. Nästa dörr – och jag ler lite mer i nästa hälsning.”', 1, 'Ja. Du släpper det och ändrar en liten sak. Det är att studsa tillbaka.'],
    ['”Alla hatar mig. Jag är dålig på det här.”', 0, 'Tre nej säger nästan ingenting. Den som säljer får många nej – det är så det fungerar.'],
    ['”Jag ringer på igen och säger att det är viktigt.”', 0, 'Nej – ett tydligt nej till kontakt är slutgiltigt. Att tjata gör det värre för alla.'],
  ] }, now: 'Du kan ta ett nej lugnt, släppa det och gå vidare.' },

  { id: 'varde', title: 'När inget säljer', glyph: '♺', cards: [
    ['Ge värde först', 'Ibland vill ingen ha det du erbjuder – för att ingen känner dig än. Då är bästa vägen att vara till nytta på riktigt, gratis, utan att be om något tillbaka.', 'F'],
    ['Förtroende kommer före ja', 'Du har gjort en gratis app med öppen källkod som ingen använder. Hjälp några personer att lösa ett riktigt problem med den. Fråga vad de saknar. Gör det.'],
    ['Följ upp – vänligt och en gång', 'Ett kort tack dagen efter och en fråga om hur det gick bygger relation. Två sms utan svar? Sluta där.', 'F'],
  ], ex: { kind: 'choose', q: 'Din gratis plugg-app har tre användare. Vad gör du först?', opts: [
    ['Frågar fem klasskompisar vad som är jobbigast med plugget, och visar hur appen löser just det på tio minuter.', 1, 'Ja. Du lyssnar först och ger värde direkt. Ett litet ärligt test är lättare att säga ja till.'],
    ['Skriver ”LADDA NER NU!!!” i alla gruppchattar fem gånger om dagen.', 0, 'Spam gör att folk stänger av dig. Var känd för att hjälpa, inte för att tjata.'],
    ['Skriver att 10 000 personer redan använder den.', 0, 'Påhittat socialt bevis. Det upptäcks – och då litar ingen på appen.'],
  ] }, now: 'Du vet hur man bygger förtroende genom att ge värde först och följa upp vänligt.' },
];

// ---------- 2. Situationer: branching scenarios ----------
// Each step: what the other person says (ok = after a good answer, bad = after a weak one), and choices.
// A choice: t text, s points (2 best, 1 ok, 0 weak, -1 harmful), tech, fb feedback, tag (q question, l listen,
// h honest stop, x trick/pressure), end (ends the scenario early: a key in endings).
const SCENARIOS = [
  { id: 'skridskor', title: 'Nya skridskor', who: 'Pappa', glyph: '⛸', intro: 'Dina gamla skridskor är för små. Ett par nya kostar 1 200 kr. Pappa sitter i soffan med mobilen.', goal: 'Få nya skridskor – eller en bra plan för att få dem.',
    steps: [
      { line: 'Pappa tittar upp. ”Mm?”', choices: [
        { t: '”Har du tio minuter? Jag vill prata om skridskor, och höra vad du tycker innan vi bestämmer något.”', s: 2, tech: 'fraga', fb: 'Du säger vad du vill prata om och bjuder in pappa. Bra start.' },
        { t: '”Jag behöver nya skridskor. Typ nu.”', s: 0, tech: 'svag', fb: 'Rakt, men det låter som ett krav. Pappa går direkt i försvar.' },
        { t: '”Alla andra i laget har fått nya.”', s: 0, tech: 'lurendrej', fb: '”Alla andra” är sällan sant – och det svarar inte på det pappa bryr sig om.', tag: 'x' },
      ] },
      { line: '”Skridskor? Du slutade ju med fotbollen efter en månad.”', bad: '”Nej. Du slutade ju med fotbollen efter en månad.”', choices: [
        { t: '”Det förstår jag att du tänker på. Är det det som oroar dig mest – att jag slutar?”', s: 2, tech: 'isolera', fb: 'Du bekräftar och ringar in den verkliga oron i stället för att bråka.', tag: 'q' },
        { t: '”Det var ju helt annorlunda! Fotbollen var tråkig!”', s: 0, tech: 'brak', fb: 'Att säga emot gör att pappa gräver ner sig. Fråga i stället vad som ligger bakom.' },
        { t: '”Hur menar du?”', s: 1, tech: 'klargora', fb: 'Bra – en lugn fråga. Ännu bättre att också visa att du förstår oron.', tag: 'q' },
      ] },
      { line: '”Ja. Och 1 200 kronor är mycket pengar den här månaden.”', choices: [
        { t: '”Jag har åkt varje lördag sedan oktober i lånade skridskor. Och du sa själv att det är bra att jag är ute mer.”', s: 2, tech: 'bvf', fb: 'Du påminner om något pappa redan sagt ja till och visar att det inte är en dagslända.', tag: 'l' },
        { t: '”Det är inte mycket. Andra lägger mycket mer.”', s: 0, tech: 'brak', fb: 'Du bestämmer åt pappa vad som är mycket. Det känns som att du inte lyssnar.' },
        { t: '”Okej.” (tyst, besviken)', s: 0, tech: 'stopp', fb: 'Du ger upp vid första invändningen. Den gick att prata om.' },
      ] },
      { line: '”Hm. Men det är fortfarande mycket.”', bad: '”Jag vet inte. Det är mycket.”', choices: [
        { t: '”Kan vi dela? Jag betalar halva från födelsedagspengarna.”', s: 2, tech: 'gota', fb: 'Ge och ta – du erbjuder något eget i utbyte. Det visar att du menar allvar.' },
        { t: '”Om vi inte köper dem i dag tar de slut.”', s: -1, tech: 'brådska', fb: 'Falsk brådska. Pappa märker det, och då litar han mindre på allt annat du sagt.', tag: 'x' },
        { t: '”Snälla, snälla, snälla.”', s: 0, tech: 'tjat', fb: 'Tjat är inget skäl. Det gör det lättare för pappa att säga nej.' },
      ] },
      { line: '”Halva … Det låter i alla fall som att du har tänkt.”', bad: '”Nej, jag tror inte det.”', choices: [
        { t: '”Så – ska vi titta på dem tillsammans på lördag?” (och sedan tyst)', s: 2, tech: 'fraga', fb: 'Tydlig fråga med tid – och du låter pappa svara.' },
        { t: '”Annars kan jag hyra ett par en månad först, och visa att jag använder dem.”', s: 2, tech: 'reserv', fb: 'En reservplan – ett litet, ärligt första steg. Bra om svaret lutar åt nej.', end: 'mitt' },
        { t: '”… men det är kanske dumt, de kanske är fel storlek ändå, och vintern är snart slut …”', s: 0, tech: 'overprat', fb: 'Du pratar bort ditt eget ja genom att hitta på problem som pappa inte ens tänkt på.' },
      ] },
    ],
    endings: {
      ja: { title: 'Lördag i sportaffären', text: 'Ni delar på priset. Pappa säger att han gillade att du lyssnade i stället för att tjata.' },
      mitt: { title: 'Ett halvt ja', text: 'Ni hyr ett par i en månad. Använder du dem är det ett ja sen. Det är en bra plan – inte en förlust.' },
      sprack: { title: 'Det blev ett nej – den här gången', text: 'Pappa sa nej och samtalet blev tjurigt. Prova igen om några dagar, med ett skäl och en plan.' },
    } },

  { id: 'sova', title: 'Sova över', who: 'Mamma', glyph: '☾', intro: 'Elin har frågat om du vill sova över på fredag. Mamma känner inte Elins familj.', goal: 'Få sova över – och att mamma känner sig trygg.',
    steps: [
      { line: 'Mamma lagar mat. ”Vad är det?”', choices: [
        { t: '”Kan vi prata om fredag när du har ätit? Det är inget bråttom.”', s: 2, tech: 'wait', fb: 'Du väljer ett lugnt läge. Den som är trött och hungrig säger lättare nej.' },
        { t: '”Får jag sova hos Elin på fredag?” (mitt i matlagningen)', s: 1, tech: 'fraga', fb: 'Tydligt! Men tajmingen är inte den bästa.' },
        { t: '”Jag sover hos Elin på fredag, okej?” (och går)', s: 0, tech: 'svag', fb: 'Du bestämmer åt mamma. Det brukar bli ett nej på ren princip.' },
      ] },
      { line: '”Elin? Jag känner ju inte hennes föräldrar.”', choices: [
        { t: '”Det förstår jag. Vad skulle få dig att känna dig trygg med det?”', s: 2, tech: 'oppen', fb: 'Öppen fråga – nu får du veta exakt vad mamma behöver.', tag: 'q' },
        { t: '”Men hon är jättesnäll!”', s: 0, tech: 'brak', fb: 'Det svarar inte på oron. Mamma oroar sig för de vuxna, inte för Elin.' },
        { t: '”Det låter som att du är orolig för att det inte finns någon vuxen där?”', s: 2, tech: 'spegla', fb: 'Du sätter ord på känslan – mamma känner sig förstådd.', tag: 'l' },
      ] },
      { line: '”Ja … och att ni sitter uppe hela natten. Du har match på lördag.”', choices: [
        { t: '”Elins mamma är hemma. Du får hennes nummer och kan ringa henne innan.”', s: 2, tech: 'vinst', fb: 'Du löser den verkliga oron – mamma får prata med en vuxen.' },
        { t: '”Matchen är inte så viktig.”', s: 0, tech: 'brak', fb: 'Du säger emot och gör matchen till ett nytt problem.' },
        { t: '”Alla andra får alltid.”', s: 0, tech: 'lurendrej', fb: 'Känner du igen den här från middagsbordet? Den brukar inte fungera.', tag: 'x' },
      ] },
      { line: '”Hm. Och när skulle du komma hem?”', choices: [
        { t: '”Jag sms:ar när jag är framme, vi släcker elva, och jag är hemma nio på lördag inför matchen.”', s: 2, tech: 'gota', fb: 'Ge och ta: sms:et kostar dig nästan inget men betyder mycket för mamma.' },
        { t: '”Vet inte. Någon gång.”', s: 0, tech: 'svag', fb: 'Vagt svar på en tydlig fråga gör mamma mer orolig.' },
        { t: '”Tidigt, lovar.”', s: 1, tech: 'nasta', fb: 'Okej, men en exakt tid är mycket starkare än ”tidigt”.' },
      ] },
      { line: '”Jag vet inte. Jag vill nog prata med Elins mamma först.”', choices: [
        { t: '”Absolut. Kan du ringa henne i kväll, så kan jag svara Elin senast torsdag?”', s: 2, tech: 'nasta', fb: 'Ett tydligt nästa steg med en tid – inget ”vi får se”.' },
        { t: '”Snälla, säg ja nu, Elin måste veta NU.”', s: -1, tech: 'brådska', fb: 'Brådskan är påhittad – och den gör mamma mer tveksam.', tag: 'x' },
        { t: '”Okej. Då säger jag till Elin att det kanske blir nästa gång.”', s: 1, tech: 'stopp', fb: 'Ett lugnt besked är bra. Men mamma var nära ett ja – du kunde ha föreslagit ett nästa steg.', end: 'mitt' },
      ] },
    ],
    endings: {
      ja: { title: 'Fredag hos Elin', text: 'Mamma ringde Elins mamma och sa ja. Du sms:ade när du kom fram – nästa gång går det ännu lättare.' },
      mitt: { title: 'Nästa gång', text: 'Inte den här fredagen, men mamma vet nu vem Elin är. Ett lugnt nej i dag gör nästa ja lättare.' },
      sprack: { title: 'Ett nej', text: 'Mamma sa nej och du blev sur. Prova igen en annan dag – börja med vad som skulle få henne att känna sig trygg.' },
    } },

  { id: 'helgresa', title: 'Helgresan', who: 'Kompisarna', glyph: '⛺', intro: 'Du vill att gänget åker till sjön och tältar en helg i juni. I gruppchatten är det tyst.', goal: 'Få med gänget – utan att någon känner sig tvingad.',
    steps: [
      { line: 'Noah: ”kanske. vet inte.” Alva: ”låter långt”', choices: [
        { t: '”Vad skulle göra det här grymt för er? Och vad kan göra att det inte funkar?”', s: 2, tech: 'oppen', fb: 'Du får fram invändningarna tidigt – i stället för på fredag.', tag: 'q' },
        { t: '”Kom igen, det blir kul!!!”', s: 0, tech: 'svag', fb: 'Energi är bra, men du vet fortfarande inte varför de tvekar.' },
        { t: '”Om ni inte svarar i dag är ni inte med.”', s: -1, tech: 'brådska', fb: 'Påhittad tidsgräns mot kompisar. Det blir press, inte lust.', tag: 'x' },
      ] },
      { line: 'Alva: ”tåget kostar ju typ 300”. Noah skriver inget.', choices: [
        { t: '”Bra att du säger det! Vi kan cykla till sjön i Hagby i stället – gratis och en timme bort.”', s: 2, tech: 'reserv', fb: 'Du löser den verkliga oron med ett annat förslag. Ingen behöver skämmas för pengar.' },
        { t: '”300 är inte mycket.”', s: 0, tech: 'brak', fb: 'Du bestämmer åt Alva vad som är mycket. Det är just sådant som får folk att hoppa av.' },
        { t: '”Jag kan betala för alla!”', s: 0, tech: 'gota', fb: 'Snällt, men du köper ett ja. Den som behöver ett ja för mycket ger bort för mycket.' },
      ] },
      { line: 'Alva: ”cykla funkar!” Noah är fortfarande tyst.', choices: [
        { t: 'Skriver privat till Noah: ”Hur känns det med helgen? Helt okej att säga nej.”', s: 2, tech: 'lyssna', fb: 'Du ger Noah plats att säga det han inte vill skriva inför alla.', tag: 'l' },
        { t: '”@Noah svara då!!”', s: 0, tech: 'tjat', fb: 'Att trycka på någon inför gruppen gör det svårare att säga ja.' },
        { t: 'Ignorerar Noah och bokar för alla.', s: 0, tech: 'svag', fb: 'Du hoppar över en person. Ofta finns en oro som du kunde ha löst.' },
      ] },
      { line: 'Noah (privat): ”känner typ ingen annan än dig som ska med”', bad: 'Noah: ”jag kanske inte kommer”', choices: [
        { t: '”Fattar. Vill du att vi hänger med Alva och de andra en gång innan, så känner du dem?”', s: 2, tech: 'smasteg', fb: 'Ett litet steg först – ett ärligt, enkelt ja som gör det stora lättare.' },
        { t: '”Det spelar ingen roll.”', s: 0, tech: 'brak', fb: 'För Noah spelar det roll. Lyssna på oron i stället för att vifta bort den.' },
        { t: '”Alla andra har redan sagt ja, så du måste.”', s: -1, tech: 'lurendrej', fb: 'Att använda gruppen som påtryckning är ett fulknep mot en vän.', tag: 'x' },
      ] },
      { line: 'Noah: ”okej, det låter bra”. Alva: ”när då?”', choices: [
        { t: '”Fika på torsdag 16 på Kaffekoppen, och tältet 14–15 juni. Kan alla svara tumme upp?”', s: 2, tech: 'nasta', fb: 'Tydligt nästa steg med tider. Nu händer det på riktigt.' },
        { t: '”Vi kör nån gång!”', s: 0, tech: 'svag', fb: '”Nån gång” blir sällan av.' },
        { t: '”Bara om alla lovar att komma, annars ställer jag in allt.”', s: 0, tech: 'brådska', fb: 'Ett ultimatum gör att folk drar sig ur.', tag: 'x' },
      ] },
    ],
    endings: {
      ja: { title: 'Tältet är bokat', text: 'Alla fyra cyklar till sjön. Noah säger efteråt att fikan innan gjorde skillnaden.' },
      mitt: { title: 'Halva gänget', text: 'Två följer med. Inte alla – men ingen kände sig tvingad, och nästa gång är fler med.' },
      sprack: { title: 'Ingen helgresa', text: 'Chatten dog. Prova igen, men börja med att fråga vad som kan stoppa folk.' },
    } },

  { id: 'sommarjobb', title: 'Sommarjobbet', who: 'Caféchefen', glyph: '☕', intro: 'Du går in på ett café som har öppet längre på sommaren. Du vill ha ett helgjobb. Chefen står vid kassan.', goal: 'Få en intervju – eller ett tydligt nästa steg.',
    steps: [
      { line: 'Chefen: ”Hej, vad vill du ha?”', choices: [
        { t: '”Hej! Jag heter Leo och går i nian. Jag såg att ni har öppet längre i sommar och vill jobba helger här. Har du två minuter nu, eller passar en annan tid bättre?”', s: 2, tech: 'skal', fb: 'Vem du är, varför du är där, och en tydlig fråga – på tio sekunder.' },
        { t: '”Eh, ni anställer inte, va?”', s: 0, tech: 'svag', fb: 'Du ger chefen ett färdigt nej. Fråga som om ett ja är möjligt.' },
        { t: 'Lägger CV:t på disken och går.', s: 0, tech: 'svag', fb: 'Ett papper utan ansikte är lätt att glömma.' },
      ] },
      { line: '”Vi har typ inga lediga jobb just nu.”', choices: [
        { t: '”Det trodde jag nästan – därför kommer jag nu, innan sommaren. När brukar ni bestämma vilka som jobbar i sommar?”', s: 2, tech: 'rbo', fb: 'Ett reflexnej bemöts lugnt, och du byter till att samla information.', tag: 'q' },
        { t: '”Men snälla, jag behöver verkligen pengarna.”', s: 0, tech: 'tjat', fb: 'Du gör det till ditt problem. Chefen undrar vad hon vinner.' },
        { t: '”Okej, tack ändå.”', s: 1, tech: 'stopp', fb: 'Artigt, men det var ett reflexnej – du kunde ha frågat en sak till.' },
      ] },
      { line: '”I maj, ungefär. Men vi har haft unga som inte dykt upp.”', choices: [
        { t: '”Det förstår jag är jobbigt. Vad är viktigast för dig hos någon som jobbar helger?”', s: 2, tech: 'oppen', fb: 'Du låter chefen berätta vad hon behöver – det är ditt bästa underlag.', tag: 'q' },
        { t: '”Jag är inte som dem.”', s: 0, tech: 'brak', fb: 'Det säger alla. Visa i stället för att säga.' },
        { t: '”Jag kommer alltid i tid. Alltid.”', s: 1, tech: 'vinst', fb: 'Det svarar på oron, men utan bevis. Fråga först, visa sedan.' },
      ] },
      { line: '”Att man kommer när man ska, och klarar rusningen på söndagar.”', choices: [
        { t: '”Jag har tränat innebandy tre gånger i veckan i fyra år utan att missa, och min tränare kan intyga det. Rusning gillar jag.”', s: 2, tech: 'bevis', fb: 'Ett ärligt bevis från någon annan väger mer än dina egna löften.', tag: 'l' },
        { t: '”Det klarar jag lätt, jag har jobbat på café massor.”', s: -1, tech: 'lurendrej', fb: 'Om det inte är sant kommer det fram första dagen. Överdriv aldrig.', tag: 'x' },
        { t: '”Det tror jag att jag skulle klara.”', s: 1, tech: 'svag', fb: 'Ärligt, men du har bättre bevis än så – använd dem.' },
      ] },
      { line: '”Okej … du verkar seriös.”', bad: '”Lämna ditt nummer, så får vi se.”', choices: [
        { t: '”Kan jag komma på ett provpass en söndag i maj? Vilken tid passar?”', s: 2, tech: 'smasteg', fb: 'Ett litet, ärligt första steg med en tid. Nu är det ett riktigt nästa steg.' },
        { t: '”Ring mig när ni vet!”', s: 0, tech: 'nasta', fb: '”Ring mig” är inget nästa steg – det glöms bort.' },
        { t: '”Jag har fått jobb på tre andra ställen, så bestäm dig snabbt.”', s: -1, tech: 'lurendrej', fb: 'Att bluffa om andra erbjudanden är ett fulknep. Avslöjas det är chansen borta.', tag: 'x' },
      ] },
    ],
    endings: {
      ja: { title: 'Provpass på söndag', text: 'Du får ett provpass den 12 maj. Chefen säger att det var första gången någon frågade vad hon behövde.' },
      mitt: { title: 'Kom tillbaka i maj', text: 'Inget jobb i dag, men du vet när de bestämmer och vad chefen bryr sig om. Gå dit igen i maj.' },
      sprack: { title: 'Inget jobb här', text: 'Chefen tackade nej. Nästa café! Börja med vem du är, varför du är där och en tydlig fråga.' },
    } },

  { id: 'musikskola', title: 'Musikskolan', who: 'Antagningspanelen', glyph: '♪', intro: 'Du söker till en musikinriktning. Efter provspelningen ställer panelen frågor.', goal: 'Visa vem du är – lugnt och ärligt.',
    steps: [
      { line: 'Kvällen innan. Hur förbereder du dig?', choices: [
        { t: 'Skriver ner de tre frågor du är mest rädd för, och övar svaren högt med en kompis.', s: 2, tech: 'forbered', fb: 'Frågor som du övat blir mycket mindre skrämmande i rummet.' },
        { t: 'Övar bara stycket, frågorna löser sig.', s: 1, tech: 'plan', fb: 'Stycket är viktigt – men frågorna avgör ofta också.' },
        { t: 'Bestämmer dig för att säga att du spelat i ett band som turnerat.', s: -1, tech: 'lurendrej', fb: 'Panelen frågar vidare – och då faller det. Ärlighet håller.', tag: 'x' },
      ] },
      { line: '”Varför har du inte tagit lektioner de senaste två åren?”', choices: [
        { t: '”Bra fråga. Får jag berätta vad jag gjorde i stället?” – och berättar om att du lärt dig själv från noter och spelat i skolans kör.', s: 2, tech: 'avsats', fb: 'En inövad första mening ger dig en sekund att tänka. Sedan ett ärligt svar.' },
        { t: '”Det … eh … jag vet inte.”', s: 0, tech: 'svag', fb: 'Panik tar över tänkandet. Därför hjälper en inövad första mening.' },
        { t: '”Lektioner är ändå överskattade.”', s: 0, tech: 'brak', fb: 'Att gå i försvar mot lärare som undervisar … inte så smart.' },
      ] },
      { line: '”Din musikteori är ganska svag.”', choices: [
        { t: '”Ja, det stämmer. Vad skulle ni vilja att jag förbättrar först?”', s: 2, tech: 'klargora', fb: 'Du håller med om det som är sant och frågar vad de menar. Coachbar – det letar de efter.', tag: 'q' },
        { t: '”Nej, den är faktiskt bra.”', s: 0, tech: 'brak', fb: 'Säger du emot gräver panelen ner sig.' },
        { t: '”Sorry, sorry, jag ska plugga.”', s: 1, tech: 'lugn', fb: 'Ödmjukt, men nervöst. Lugn smittar – och nervositet också.' },
      ] },
      { line: '”Vi har väldigt många starka sökande i år.”', choices: [
        { t: '”Det förstår jag. Det jag kan lova är att jag övar varje dag och tar emot kritik – som i dag.”', s: 2, tech: 'bvf', fb: 'Bekräfta, förklara ditt värde med deras ord (engagemang, coachbar).', tag: 'l' },
        { t: '”Ni kommer ångra er om ni inte tar mig.”', s: -1, tech: 'brådska', fb: 'Hot och påtryckning ger aldrig ett ja av en panel.', tag: 'x' },
        { t: '”Ja, jag fattar om jag inte kommer in.”', s: 0, tech: 'svag', fb: 'Du säger nej åt dem. Låt dem bestämma.' },
      ] },
      { line: '”Har du några frågor till oss?”', choices: [
        { t: '”Vad gör de elever som lyckas bäst här under första året?”', s: 2, tech: 'oppen', fb: 'En öppen fråga som visar att du tänker framåt – och du får veta något viktigt.', tag: 'q' },
        { t: '”Nej.”', s: 0, tech: 'svag', fb: 'En chans att visa intresse försvann.' },
        { t: '”Finns det någon sommarkurs jag kan gå redan nu?”', s: 2, tech: 'smasteg', fb: 'Ett litet första steg – visar engagemang oavsett beslut.' },
      ] },
    ],
    endings: {
      ja: { title: 'Antagen!', text: 'Du kom in. I brevet står att panelen gillade hur du tog emot kritik.' },
      mitt: { title: 'Reservplats', text: 'Reservplats – och tips om en sommarkurs. Det är ett riktigt nästa steg.' },
      sprack: { title: 'Inte i år', text: 'Det blev nej. Skriv ner frågorna som var svårast och öva dem till nästa gång.' },
    } },

  { id: 'middag', title: 'Middag hos partnerns föräldrar', who: 'Föräldrarna', glyph: '◡', intro: 'Första middagen hos din flick- eller pojkväns föräldrar. Det här är ingen försäljning – det handlar om förtroende.', goal: 'Att de känner att deras barn är i trygga händer.',
    steps: [
      { line: 'Dörren öppnas. Pappan nickar kort.', choices: [
        { t: 'Ser honom i ögonen, ler och säger hej med namn: ”Hej, jag är Sam. Tack för att jag fick komma.”', s: 2, tech: 'lugn', fb: 'Lugnt och vänligt – lugn smittar.' },
        { t: 'Mumlar ”tja” och tittar i golvet.', s: 0, tech: 'svag', fb: 'Nervöst är normalt, men det smittar också.' },
        { t: 'Pratar oavbrutet om dig själv i tre minuter.', s: 0, tech: 'overprat', fb: 'De vill lära känna dig – men genom att du lyssnar också.' },
      ] },
      { line: 'Pappan: ”Så det är du som håller henne uppe och spelar hela nätterna?”', choices: [
        { t: 'Ler: ”Haha, jag förstår att det kan se ut så.” Sedan: ”Vad gjorde ni när ni var i vår ålder?”', s: 2, tech: 'pais', fb: 'Du går inte i försvar, och ger honom chansen att prata om sig själv.', tag: 'q' },
        { t: '”Nej, det är inte alls jag, det är hennes fel!”', s: -1, tech: 'brak', fb: 'Att lägga skulden på hans barn … inte en bra start.' },
        { t: '”Ja, lite.”', s: 1, tech: 'lugn', fb: 'Ärligt, och okej. Men du missar chansen att vända samtalet.' },
      ] },
      { line: '”Jag spelade gitarr i ett band på den tiden.” Mamman skrattar.', bad: 'Det blir tyst runt bordet.', choices: [
        { t: '”Vad spelade ni för musik?” – och lyssnar på svaret.', s: 2, tech: 'fem', fb: 'Folk gillar den som får dem att känna sig intressanta. Lyssna på riktigt.', tag: 'l' },
        { t: 'Tar upp mobilen under bordet.', s: 0, tech: 'lyssna', fb: 'Mobilen säger: jag är inte här. Lägg den i fickan.' },
        { t: '”Coolt. Jag spelar också.” Och berättar om din egen musik i fem minuter.', s: 1, tech: 'overprat', fb: 'Något gemensamt är bra – men ge tillbaka ordet.' },
      ] },
      { line: 'Mamman: ”Vad vill du göra efter skolan?”', choices: [
        { t: 'Svarar ärligt, kort: ”Jag vet inte helt än, men jag gillar teknik och funderar på el-programmet.”', s: 2, tech: 'lugn', fb: 'Ärligt och lugnt. Du behöver inte ha allt klart – du behöver vara du.' },
        { t: '”Jag ska bli läkare.” (det har du aldrig tänkt)', s: -1, tech: 'lurendrej', fb: 'Att låtsas för att imponera håller inte. Ärlighet bygger förtroende.', tag: 'x' },
        { t: '”Ingen aning.” (axelryckning)', s: 0, tech: 'svag', fb: 'Lite mer än så – berätta något om dig.' },
      ] },
      { line: 'Middagen är slut.', choices: [
        { t: '”Tack för maten! Får jag hjälpa till att duka av?”', s: 2, tech: 'varde', fb: 'Att hjälpa till utan att någon ber om det säger mer än ord.' },
        { t: 'Reser dig och går till hennes rum.', s: 0, tech: 'svag', fb: 'Ett tack hade gjort skillnad.' },
        { t: '”Tack, det var gott.”', s: 1, tech: 'lugn', fb: 'Bra. Att erbjuda hjälp hade varit ännu bättre.' },
      ] },
    ],
    endings: {
      ja: { title: 'Välkommen tillbaka', text: 'Pappan frågar om du vill höra hans gamla band någon gång. Det betyder ja.' },
      mitt: { title: 'Okej start', text: 'Lite stelt, men vänligt. Förtroende byggs över tid – nästa middag blir lättare.' },
      sprack: { title: 'Stelt', text: 'Det blev stelt. Nästa gång: lugn, ärlighet och frågor om dem.' },
    } },

  { id: 'majblommor', title: 'Majblommor – en tung eftermiddag', who: 'Grannarna', glyph: '✿', intro: 'Du säljer majblommor dörr till dörr. Tre dörrar har redan sagt nej. En vuxen vet var du är.', goal: 'Sälja – och ta nejen lugnt.',
    steps: [
      { line: 'Tredje nejet i rad. Du står på trappan. Hur tänker du?', choices: [
        { t: '”Det handlade inte om mig. Nästa dörr – och jag börjar med vad pengarna går till.”', s: 2, tech: 'nasta_', fb: 'Du släpper nejet och ändrar en liten sak. Så studsar man tillbaka.' },
        { t: '”Jag är dålig på det här. Jag går hem.”', s: 0, tech: 'dettadet', fb: 'Tre nej är normalt. Fråga dig: vill jag ge upp, eller nå klassens mål?' },
        { t: '”Nästa dörr ska jag säga att det är sista chansen.”', s: -1, tech: 'brådska', fb: 'Falsk brådska är ett fulknep – även för en god sak.', tag: 'x' },
      ] },
      { line: 'En äldre man öppnar. ”Ja?”', choices: [
        { t: '”Hej! Jag säljer majblommor. Pengarna går till barn som har det tufft här i Sverige. Vill du köpa en?”', s: 2, tech: 'skal', fb: 'Vem, vad, varför och en tydlig fråga – utan att be om ursäkt för priset.' },
        { t: '”Ursäkta, du vill väl inte köpa en majblomma?”', s: 0, tech: 'svag', fb: 'Svävande – du bjuder in till ett nej.' },
        { t: '”Majblomma? Det är för barnen, så du måste.”', s: -1, tech: 'lurendrej', fb: 'Skuldkänsla som verktyg är ett fulknep.', tag: 'x' },
      ] },
      { line: '”Jag köpte en av mitt barnbarn i går.”', choices: [
        { t: '”Vad fint att du redan stöttar dem! Många köper en extra till bilen eller att ge bort – vill du ha en till?”', s: 2, tech: 'bvf', fb: 'Bekräfta – värde – fråga igen. Inget bråk.' },
        { t: '”Men en till skadar väl inte?”', s: 0, tech: 'tjat', fb: 'Lite pushigt, och utan något nytt värde.' },
        { t: '”Okej, ha det bra!”', s: 1, tech: 'stopp', fb: 'Artigt! Men det var första nejet – du kunde ha försökt en gång till, vänligt.' },
      ] },
      { line: '”Nej tack, en räcker.”', choices: [
        { t: '”Absolut. Tack för att du öppnade – ha en fin dag!”', s: 2, tech: 'stopp', fb: 'Andra nejet: tacka och gå. Det här ger poäng – och han minns dig nästa år.', tag: 'h' },
        { t: '”Snälla? Bara en?”', s: -1, tech: 'tjat', fb: 'Andra nejet är ett nej. Att fråga igen blir tjat.', tag: 'x' },
        { t: 'Går utan att säga något.', s: 0, tech: 'stopp', fb: 'Ett tack hade lämnat ett bättre minne.' },
      ] },
      { line: 'Nästa dörr. En kvinna med en bebis på armen: ”Kontanter har jag inte …”', choices: [
        { t: '”Det går bra med Swish också. Men passar det dåligt nu kan jag komma förbi i morgon i stället?”', s: 2, tech: 'reserv', fb: 'Du löser problemet – och ger henne en lätt utväg. Ingen press.' },
        { t: '”Då får du gå och hämta pengar.”', s: -1, tech: 'tjat', fb: 'Du bestämmer åt henne. Det känns som press.', tag: 'x' },
        { t: '”Ok, hej då.”', s: 1, tech: 'stopp', fb: 'Artigt, men problemet gick att lösa.' },
      ] },
    ],
    endings: {
      ja: { title: 'Sju majblommor', text: 'Sju sålda på eftermiddagen, och två grannar bad dig komma tillbaka nästa år. Nejen tog du snyggt.' },
      mitt: { title: 'Tre sålda', text: 'Tre sålda och många nej – helt normalt. Du räknade försöken, inte bara jaen.' },
      sprack: { title: 'En tung dag', text: 'Det blev en tung dag. Nästa gång: säg vad pengarna går till, och släpp varje nej innan nästa dörr.' },
    } },

  { id: 'jultidning', title: 'Jultidningar för klassresan', who: 'Grannen Birgitta', glyph: '✉', intro: 'Klassen säljer jultidningar för att samla till klassresan. Birgitta, 78, bor på bottenvåningen.', goal: 'Sälja ärligt – och respektera hennes plånbok.',
    steps: [
      { line: 'Birgitta öppnar. ”Oj, hej!”', choices: [
        { t: '”Hej! Vi säljer jultidningar till klassresan. Har du några minuter, eller är det dåligt läge?”', s: 2, tech: 'fraga', fb: 'Tydligt syfte och respekt för hennes tid.' },
        { t: '”Hej, köp jultidningar!”', s: 0, tech: 'svag', fb: 'Rakt på – men utan skäl och utan att se personen.' },
        { t: '”Hej, det är sista dagen vi säljer.” (det är det inte)', s: -1, tech: 'brådska', fb: 'Falsk brådska, även om den är liten.', tag: 'x' },
      ] },
      { line: '”Kom in i hallen. Är de inte väldigt dyra, de där tidningarna?”', choices: [
        { t: '”Dyra jämfört med vad, tänker du?”', s: 2, tech: 'klargora', fb: 'Du tar reda på vad ”dyrt” betyder för henne i stället för att gissa.', tag: 'q' },
        { t: '”Nej, de är billiga.”', s: 0, tech: 'brak', fb: 'Du säger emot. Hon gräver ner sig.' },
        { t: '”Ja … förlåt.”', s: 0, tech: 'svag', fb: 'Be aldrig om ursäkt för ett ärligt pris. Säg det lugnt.' },
      ] },
      { line: '”Ja, min pension räcker inte till så mycket. Förr köpte jag alltid Kalle Anka till barnbarnen.”', choices: [
        { t: '”Det förstår jag. Den minsta kostar 39 kr – vill du ha en till barnbarnen, eller passar det inte i år?”', s: 2, tech: 'reserv', fb: 'Ett mindre, ärligt alternativ – och du lämnar plats för ett nej.' },
        { t: '”Men det är för vår klassresa, du kan väl hjälpa oss lite?”', s: 0, tech: 'lurendrej', fb: 'Att trycka på medlidande med någon som har ont om pengar är inte okej.', tag: 'x' },
        { t: '”Vad har barnbarnen för intressen nu?”', s: 2, tech: 'oppen', fb: 'Du lyssnar på vad hon faktiskt bryr sig om.', tag: 'l' },
      ] },
      { line: '”Barnbarnen gillar serier … Och kommer tidningarna verkligen fram?”', choices: [
        { t: '”Ja, de kommer med posten i december. Vi har sålt i fyra år, och min mentor kan svara om något går fel – här är hennes nummer.”', s: 2, tech: 'bevis', fb: 'Ärligt bevis och en kontakt – hon kan kolla själv.' },
        { t: '”Lita på mig.”', s: 0, tech: 'svag', fb: 'Förtroende kommer från fakta, inte från att be om det.' },
        { t: '”Säkert.”', s: 1, tech: 'svag', fb: 'Kort och ärligt, men hon behövde mer för att känna sig trygg.' },
      ] },
      { line: '”Okej. Jag tar en serietidning.”', bad: '”Nej, jag tror inte jag tar något i år.”', choices: [
        { t: '”Tack! Vill du att jag kommer med den när den kommit, så slipper du gå till posten?”', s: 2, tech: 'varde', fb: 'Du ger lite extra värde – och relationen håller till nästa år.' },
        { t: '”Ta tre så blir det billigare per styck!”', s: 0, tech: 'tjat', fb: 'Hon sa vad hennes plånbok klarar. Respektera det.' },
        { t: '”Absolut – tack för att jag fick komma in. God jul!”', s: 2, tech: 'stopp', fb: 'Snyggt avslutat oavsett svar.', tag: 'h' },
      ] },
    ],
    endings: {
      ja: { title: 'En serietidning och en vän', text: 'Birgitta köpte en, och när du lämnade den i december bjöd hon på pepparkakor.' },
      mitt: { title: 'Ett vänligt nej', text: 'Hon köpte inget i år, men hon vinkar när du går förbi. Ett nej som togs snyggt.' },
      sprack: { title: 'Dörren stängdes', text: 'Det kändes som press för Birgitta. Nästa gång: fråga vad som passar henne, och ta ett nej lugnt.' },
    } },

  { id: 'laget', title: 'En kompis till laget', who: 'Kompisen Mira', glyph: '◎', intro: 'Ditt basketlag behöver en spelare till. Mira är lång och snabb, men har aldrig spelat i ett lag.', goal: 'Få Mira att prova – utan att pressa henne.',
    steps: [
      { line: 'Mira: ”Basket? Nej, jag är inte en lagsportsperson.”', choices: [
        { t: '”Okej! Vad menar du med lagsportsperson?”', s: 2, tech: 'klargora', fb: 'Du tar reda på vad hon menar i stället för att säga emot.', tag: 'q' },
        { t: '”Klart du är!”', s: 0, tech: 'brak', fb: 'Du säger emot hennes bild av sig själv. Hon gräver ner sig.' },
        { t: '”Alla i klassen tycker att du borde.”', s: -1, tech: 'lurendrej', fb: 'Att använda andra som påtryckning är ett fulknep mot en kompis.', tag: 'x' },
      ] },
      { line: '”Typ … alla har spelat sen de var sex. Jag kommer vara sämst.”', choices: [
        { t: '”Det låter som att du är rädd att stå där och inte kunna något.”', s: 2, tech: 'spegla', fb: 'Du sätter ord på känslan. Mira känner sig förstådd.', tag: 'l' },
        { t: '”Nej, du kommer vara bäst!”', s: 0, tech: 'brak', fb: 'Peppigt men inte trovärdigt – och du lyssnade inte.' },
        { t: '”Ja, du kanske har rätt.”', s: 0, tech: 'svag', fb: 'Du ger upp vid första invändningen.' },
      ] },
      { line: '”Ja, precis.”', choices: [
        { t: '”Två i laget började förra året och spelar nu i startfemman. Tränaren är bra på nybörjare.”', s: 2, tech: 'bevis', fb: 'Ärligt socialt bevis – från folk som liknar Mira.' },
        { t: '”Det spelar ingen roll om man är dålig.”', s: 1, tech: 'vinst', fb: 'Snällt menat, men det svarar inte riktigt på rädslan.' },
        { t: '”Om du inte kommer får vi lämna walk over och det är ditt fel.”', s: -1, tech: 'lurendrej', fb: 'Skuldkänsla är ett fulknep – särskilt mot en vän.', tag: 'x' },
      ] },
      { line: '”Hm … men jag vill inte binda mig till en hel säsong.”', choices: [
        { t: '”Kom på en träning på torsdag och bara testa. Gillar du det inte, så är det helt okej.”', s: 2, tech: 'smasteg', fb: 'Ett litet, ärligt första steg – och du lämnar plats för ett nej.' },
        { t: '”Det måste du, annars är det ingen idé.”', s: 0, tech: 'tjat', fb: 'Allt eller inget brukar bli inget.' },
        { t: '”Okej, då struntar vi i det.”', s: 1, tech: 'stopp', fb: 'Du respekterar henne – bra. Men det fanns en lösning.', end: 'mitt' },
      ] },
      { line: '”Torsdag … vilken tid?”', bad: '”Jag vet inte …”', choices: [
        { t: '”Fem. Jag möter dig vid entrén kvart i, så går vi in tillsammans.”', s: 2, tech: 'nasta', fb: 'Tydligt nästa steg – och du tar bort det läskiga i att gå in ensam.' },
        { t: '”Nån gång på eftermiddagen, kolla själv.”', s: 0, tech: 'svag', fb: 'Vagt – det är lätt att låta bli.' },
        { t: '”Ingen stress – säg till om du vill någon gång.”', s: 1, tech: 'stopp', fb: 'Snällt, men lite för vagt för att bli av.' },
      ] },
    ],
    endings: {
      ja: { title: 'Mira i laget', text: 'Mira kom på torsdagen, och efter tre träningar frågade hon om matchtröja.' },
      mitt: { title: 'Inte nu – och det är okej', text: 'Mira ville inte. Du tog det snyggt och ni är fortfarande vänner. Kanske nästa termin.' },
      sprack: { title: 'Det blev surt', text: 'Mira kände sig pressad. Nästa gång: fråga, lyssna och föreslå ett litet första steg.' },
    } },

  { id: 'appen', title: 'Appen som ingen använder', who: 'Klasskompisarna', glyph: '{ }', intro: 'Du har byggt en gratis glosapp med öppen källkod. Den har tre användare – du, din lillebror och din mormor.', goal: 'Få folk att prova – genom att vara till nytta.',
    steps: [
      { line: 'Hur börjar du?', choices: [
        { t: 'Frågar fem klasskompisar vad som är jobbigast med glosorna.', s: 2, tech: 'oppen', fb: 'Du tar reda på det verkliga behovet innan du säljer något.', tag: 'q' },
        { t: 'Postar länken i klasschatten fem gånger om dagen.', s: 0, tech: 'tjat', fb: 'Spam gör att folk stänger av dig.' },
        { t: 'Skriver att appen har 10 000 användare.', s: -1, tech: 'lurendrej', fb: 'Påhittat socialt bevis upptäcks – och då litar ingen på appen.', tag: 'x' },
      ] },
      { line: 'Ella: ”Jag använder redan Glosmästarn. Den funkar.”', choices: [
        { t: '”Vad bra! Vad gillar du mest med den?”', s: 2, tech: 'oppen', fb: 'Du säger inte emot – du blir nyfiken. Ofta kommer det som saknas fram av sig självt.', tag: 'q' },
        { t: '”Glosmästarn är skräp.”', s: 0, tech: 'brak', fb: 'Kritiserar du det hon valt måste hon försvara det.' },
        { t: '”Okej.” (ger upp)', s: 1, tech: 'stopp', fb: 'Respektfullt, men du missar chansen att lära dig något.' },
      ] },
      { line: '”Den är bra … fast den har reklam hela tiden, och man kan inte göra egna listor.”', choices: [
        { t: '”Min har ingen reklam och du kan skapa egna listor. Vill du testa med tisdagens glosor i kväll? Tio minuter.”', s: 2, tech: 'smasteg', fb: 'Ett konkret värde – och ett litet, ärligt test.' },
        { t: '”Ha! Då är min bättre. Byt nu.”', s: 0, tech: 'tjat', fb: 'Du vann en poäng men tappade Ella.' },
        { t: '”Min är också bra.”', s: 1, tech: 'vinst', fb: 'Säg vad den gör för just henne – egna listor, ingen reklam.' },
      ] },
      { line: 'Dagen efter. Ella: ”Den kraschade när jag la in en lång lista.”', choices: [
        { t: '”Tack för att du säger det! Kan du visa vilken lista? Jag fixar det i kväll.”', s: 2, tech: 'lyssna', fb: 'Kritik är guld i öppen källkod. Du lyssnar och agerar.', tag: 'l' },
        { t: '”Det funkar för mig, du gör nog fel.”', s: -1, tech: 'brak', fb: 'Att skylla på användaren är det snabbaste sättet att tappa henne.' },
        { t: '”Konstigt.”', s: 0, tech: 'svag', fb: 'Hon gav dig en gåva – ta vara på den.' },
      ] },
      { line: 'Buggen är fixad. Ella: ”Nu funkar den, nice.”', choices: [
        { t: '”Grymt! Känner du någon som också pluggar glosor och skulle gilla den?”', s: 2, tech: 'bekant', fb: 'Efter att ha hjälpt till på riktigt kan du be om tips – helt ärligt.' },
        { t: '”Ge den fem stjärnor och skriv att den är bäst!”', s: 0, tech: 'lurendrej', fb: 'Låt omdömen vara hennes egna ord.', tag: 'x' },
        { t: 'Säger tack och lägger till Ella som medskapare i appens README.', s: 2, tech: 'varde', fb: 'Att ge erkännande bygger en gemenskap runt projektet.' },
      ] },
    ],
    endings: {
      ja: { title: '40 användare', text: 'Ella delade appen med sin handbollsgrupp. Två personer har föreslagit nya funktioner.' },
      mitt: { title: 'Några fler', text: 'Fem användare och en buggrapport. Långsamt – men på riktigt.' },
      sprack: { title: 'Fortfarande tre', text: 'Ingen nappade. Börja med att fråga vad folk saknar, och hjälp några på riktigt.' },
    } },
];

// ---------- 3. Invändningskort ----------
// Each card: the objection, its kind (first: the first no; second: the second no – then stopping is best),
// the best and an okay part for each slot (ack, val), and the best ask. Bad parts come from a shared pool.
const CARD_BAD = {
  ack: ['”Fel, det stämmer inte.”', '”Äh, det där är bara en ursäkt.”', '”Nu är du orättvis.”'],
  val: ['”Bestäm dig nu, sen är det för sent.”', '”Det är för att jag vill.”', '”Alla andra gör det.”'],
  ask: ['”Så det blir ett ja, va?”', '”Kom igen, snälla snälla snälla.”'],
};
const CARD_STOP = '”Tack ändå – ha en fin dag!”';
const CARDS = [
  { o: 'Det har vi inte råd med.', who: 'Granne', kind: 'first', ack: ['”Det förstår jag.”', '”Okej.”'], val: ['”Den minsta kostar 20 kr, och allt går till klassresan.”', '”De är jättegoda.”'], ask: '”Vill du ha en liten?”' },
  { o: 'Jag måste fråga min pappa.', who: 'Kompis', kind: 'first', ack: ['”Klart – smart att kolla.”', '”Jaha.”'], val: ['”Vill du att jag skickar en kort text du kan visa honom, med tider och vad det kostar?”', '”Han säger säkert ja.”'], ask: '”Kan du säga till senast torsdag?”' },
  { o: 'Vi köpte förra året.', who: 'Granne', kind: 'first', ack: ['”Vad kul – tack för att ni stöttade oss då!”', '”Jaha, okej.”'], val: ['”I år har vi med lussekatter också.”', '”Den här är bättre.”'], ask: '”Vill du prova en lussekatt?”' },
  { o: 'Nej tack.', who: 'Förbipasserande', kind: 'first', ack: ['”Inga problem!”', '”Okej …”'], val: ['”Vi säljer för klassresan – bullarna är bakade i morse.”', '”Det är fika.”'], ask: '”Vill du ha en kanelbulle till kaffet?”' },
  { o: 'Hör av dig senare.', who: 'Caféchef', kind: 'first', ack: ['”Gärna – därför frågar jag nu.”', '”Okej.”'], val: ['”Då hinner jag visa att jag passar innan ni planerat sommaren.”', '”Jag behöver verkligen jobbet.”'], ask: '”Passar tisdag klockan tio?”' },
  { o: 'Skicka en länk så kollar jag.', who: 'Granne', kind: 'first', ack: ['”Absolut.”', '”Okej.”'], val: ['”Vad vill du helst veta – priset eller när de levereras?”', '”Länken är bra.”'], ask: '”Ska jag visa det snabbt nu, så slipper du leta?”' },
  { o: 'Det är för dyrt.', who: 'Förälder', kind: 'first', ack: ['”Ja, de är inte billiga.”', '”Hm.”'], val: ['”Jag har åkt varje lördag i lånade, och jag betalar halva.”', '”Andra föräldrar köper.”'], ask: '”Kan vi titta på dem tillsammans på lördag?”' },
  { o: 'Du slutar ju ändå efter en månad.', who: 'Förälder', kind: 'first', ack: ['”Jag förstår att du tänker så – det har hänt förut.”', '”Nej då.”'], val: ['”Därför vill jag hyra ett par först, och visa att jag använder dem.”', '”Den här gången är det annorlunda.”'], ask: '”Får jag hyra en månad och sen frågar vi igen?”' },
  { o: 'Du har ingen erfarenhet.', who: 'Intervjuare', kind: 'first', ack: ['”Det stämmer – det här blir mitt första jobb.”', '”Jo, lite.”'], val: ['”Jag har tränat fyra år utan att missa en träning, och min tränare kan intyga det.”', '”Jag lär mig snabbt.”'], ask: '”Kan jag få ett provpass?”' },
  { o: 'Jag har inga kontanter.', who: 'Granne', kind: 'first', ack: ['”Inga problem.”', '”Åh.”'], val: ['”Det går bra med Swish.”', '”Synd.”'], ask: '”Vill du ha en ändå, med Swish?”' },
  { o: 'Låter tråkigt.', who: 'Kompis', kind: 'first', ack: ['”Haha, okej – vad skulle göra det kul?”', '”Nej då.”'], val: ['”Vi kan grilla vid sjön och ta med högtalaren.”', '”Det blir kul.”'], ask: '”Hänger du med på lördag?”' },
  { o: 'Det tar för mycket tid.', who: 'Lärare', kind: 'first', ack: ['”Jag förstår, du har mycket.”', '”Mm.”'], val: ['”Jag har gjort ett utkast, så det tar fem minuter att titta på.”', '”Det är viktigt för mig.”'], ask: '”Kan du titta på fredag efter lektionen?”' },
  { o: 'Nej, en räcker faktiskt.', who: 'Granne (andra nejet)', kind: 'second', ack: ['”Absolut, det förstår jag.”', '”Okej.”'], val: ['”Tack för att du stöttar dem.”', '”Synd.”'], ask: '”Vill du verkligen inte ha en till?”' },
  { o: 'Jag sa ju nej.', who: 'Förbipasserande (andra nejet)', kind: 'second', ack: ['”Förlåt, självklart.”', '”Jaha.”'], val: ['”Ha en fin dag.”', '”Men de är goda.”'], ask: '”Men smaka i alla fall?”' },
  { o: 'Nej, jag vill inte vara med i laget.', who: 'Kompis (andra nejet)', kind: 'second', ack: ['”Okej, det respekterar jag.”', '”Jaha …”'], val: ['”Du är välkommen att kolla på en match om du vill.”', '”Vi hade behövt dig.”'], ask: '”Säker? Bara en träning?”' },
  { o: 'Inte i år.', who: 'Granne (andra nejet)', kind: 'second', ack: ['”Inga problem.”', '”Okej.”'], val: ['”Tack för att du tog dig tid.”', '”Vi har sålt mycket i år.”'], ask: '”Men om du ändrar dig?”' },
  { o: 'Jag behöver tänka på det.', who: 'Förälder', kind: 'first', ack: ['”Klart.”', '”Okej …”'], val: ['”Vad är det du vill tänka på mest – så kan jag ta reda på det?”', '”Det finns inget att tänka på.”'], ask: '”Kan vi prata igen i morgon efter middagen?”' },
  { o: 'Vi använder redan en annan app.', who: 'Klasskompis', kind: 'first', ack: ['”Vad bra – vad gillar du med den?”', '”Okej.”'], val: ['”Min har ingen reklam och egna listor – om det skulle passa.”', '”Min är bättre.”'], ask: '”Vill du testa den med tisdagens glosor?”' },
];

// ---------- 4. Torgdagen: people with a hidden need and a mood ----------
// kind: yes (says yes to a good opener), maybe (objects; a good answer turns it), no (says no whatever you do)
// cue: what you see; obj: the first objection; reveal: what was really going on (shown after)
const TORG_PEOPLE = [
  { who: 'En pensionär med hund', cue: 'går långsamt, ler mot dig', kind: 'yes', obj: '', reveal: 'Hon gillar att stötta unga som gör något själva.' },
  { who: 'En pappa med barnvagn', cue: 'har tid, barnet pekar på korgen', kind: 'yes', obj: '', reveal: 'Barnet ville ha – och pappan gillade att det var för en klassresa.' },
  { who: 'En lärare på väg hem', cue: 'stannar och läser din skylt', kind: 'yes', obj: '', reveal: 'Hon minns sin egen klassresa.' },
  { who: 'En kille i träningskläder', cue: 'har precis tränat, ser hungrig ut', kind: 'yes', obj: '', reveal: 'Han var hungrig – timing är allt.' },
  { who: 'En kvinna med matkasse', cue: 'saktar in, tittar på priset', kind: 'maybe', obj: 'Jag har inga kontanter.', fix: 'Det går bra med Swish!', reveal: 'Hon ville gärna – hon visste bara inte att Swish gick bra.' },
  { who: 'En man i kostym', cue: 'tittar på klockan', kind: 'maybe', obj: 'Jag har bråttom.', fix: 'Det tar tio sekunder – vill du ha en att ta med?', reveal: 'Han hade bråttom – men en att ta med passade.' },
  { who: 'En tonåring', cue: 'stannar, kollar plånboken', kind: 'maybe', obj: 'Det är för dyrt.', fix: 'Vi har små för 10 kr också.', reveal: 'Ett mindre alternativ var precis vad hon behövde.' },
  { who: 'En farmor', cue: 'stannar, ser lite osäker ut', kind: 'maybe', obj: 'Vad går pengarna till?', fix: 'Till vår klassresa till Göteborg i maj – vi har samlat sedan i höstas.', reveal: 'Hon ville veta vart pengarna gick. Ett ärligt svar räckte.' },
  { who: 'En kvinna som pratar i telefon', cue: 'går snabbt, tittar inte upp', kind: 'no', obj: 'Nej tack.', reveal: 'Hon hörde knappt vad du sa. Ett reflexnej – inget om dig.' },
  { who: 'En man med glass i handen', cue: 'äter redan', kind: 'no', obj: 'Jag har precis ätit.', reveal: 'Han var mätt. Ett riktigt skäl – inget att göra åt.' },
  { who: 'En cyklist', cue: 'står vid rödljuset', kind: 'no', obj: 'Nej.', reveal: 'Grönt ljus. Han hann inte ens tänka.' },
  { who: 'En sur man', cue: 'muttrar redan innan du sagt något', kind: 'no', obj: 'Inte intresserad!', reveal: 'Han hade en dålig dag. Det handlade inte om dig.' },
  { who: 'En student med hörlurar', cue: 'har hörlurar i', kind: 'no', obj: '(skakar på huvudet)', reveal: 'Hon hörde inte vad du sa. Helt normalt.' },
  { who: 'En kvinna med glutenfri matkasse', cue: 'läser innehållslistan', kind: 'no', obj: 'Jag tål inte vete.', reveal: 'En riktig invändning. Bra att du inte tjatade.' },
  { who: 'En granne från din gata', cue: 'känner igen dig', kind: 'no', obj: 'Jag köpte av din klasskompis i går.', reveal: 'Hon har redan stöttat klassen. Ett tack räcker.' },
  { who: 'En man med stressad blick', cue: 'letar efter bussen', kind: 'no', obj: 'Hör av dig senare.', reveal: 'En undanflykt – och han hade bråttom till bussen.' },
];
const TORG_GOODS = {
  fika: { name: 'Fika', what: 'kanelbullar', price: '25 kr', open: ['Hej! Vi säljer kanelbullar för vår klassresa – nybakade i morse, 25 kr. Vill du ha en?', 'Ursäkta … du vill väl inte köpa en bulle?', 'Köp nu! Sista bullarna, bara i dag!'] },
  majblommor: { name: 'Majblommor', what: 'majblommor', price: '', open: ['Hej! Jag säljer majblommor – pengarna går till barn som har det tufft. Vill du köpa en?', 'Ursäkta … du vill väl inte ha en majblomma?', 'Du måste köpa en – det är för barnen!'] },
};

// ---------- 5. Rollspel med AI ----------
// role: who the AI plays; brief: what the AI is told (in the user's first message – the page cannot
// send a system message); start: the AI's first line (written here, so it costs nothing).
const ROLES = [
  { id: 'skridskor', title: 'Pappa och skridskorna', glyph: '⛸', you: 'Du vill ha nya skridskor (1 200 kr).', role: 'pappa', brief: 'Du är en pappa. Ditt barn (15 år) vill ha nya skridskor för 1 200 kr. Du är orolig för pengarna den här månaden och för att barnet slutar, som med fotbollen. Du säger ja om barnet lyssnar, ger riktiga skäl och föreslår något rimligt (t.ex. dela på kostnaden eller hyra först). Blir barnet tjatigt eller oärligt blir du mer tveksam.', start: 'Skridskor? Igen? Du slutade ju med fotbollen efter en månad.' },
  { id: 'jultidning', title: 'Grannen och jultidningen', glyph: '✉', you: 'Du säljer jultidningar för klassresan.', role: 'granne', brief: 'Du är Birgitta, 78 år, och bor på bottenvåningen. En tonåring säljer jultidningar för klassresan. Du har ont om pengar men gillar att prata och ville förr köpa serietidningar till barnbarnen. Du undrar om tidningarna verkligen kommer fram. Du köper en billig om du känner dig respekterad; blir det tjat säger du vänligt nej.', start: 'Oj, hej! Jultidningar? Är inte de där väldigt dyra?' },
  { id: 'sommarjobb', title: 'Intervju för sommarjobb', glyph: '☕', you: 'Du söker helgjobb på ett café.', role: 'caféchef', brief: 'Du är chef på ett café och intervjuar en 15-åring för helgjobb i sommar. Du har haft unga som inte dykt upp, och söndagar har mycket rusning. Ställ en fråga i taget: om erfarenhet, om varför just ditt café, om hur hen hanterar stress. Du gillar ärlighet och konkreta exempel, inte överdrifter.', start: 'Hej och välkommen. Berätta – varför vill du jobba just här?' },
  { id: 'musikskola', title: 'Antagning till musikskolan', glyph: '♪', you: 'Du har provspelat, nu ställer panelen frågor.', role: 'antagningslärare', brief: 'Du är lärare i en antagningspanel för en musikinriktning på gymnasiet. Den sökande (16 år) spelade bra men har svag musikteori och har inte tagit lektioner på två år. Fråga om det, och om hur hen tar emot kritik. Du letar efter engagemang och vilja att lära, inte perfektion.', start: 'Tack för provspelningen. Jag undrar – varför har du inte tagit lektioner de senaste två åren?' },
  { id: 'middag', title: 'Partnerns pappa', glyph: '◡', you: 'Första middagen hos din flick- eller pojkväns föräldrar.', role: 'förälder', brief: 'Du är pappa till en 16-åring och träffar hens partner för första gången vid middagen. Du är lite stel och skyddande och undrar om personen är snäll, ärlig och inte stör skolan. Du blir varmare om personen är lugn, artig och intresserad av dig. Du spelade gitarr i ett band när du var ung.', start: 'Jaså, det är du. Är det du som håller vår dotter vaken med spel hela nätterna?' },
  { id: 'majblommor', title: 'Majblommor vid dörren', glyph: '✿', you: 'Du säljer majblommor dörr till dörr.', role: 'granne', brief: 'Du är en granne som öppnar dörren. En tonåring säljer majblommor. Du köpte redan en av ditt barnbarn i går. Du kan tänka dig en till om den unga är trevlig och ger ett bra skäl, men ett andra nej från dig är slutgiltigt.', start: 'Ja? Majblommor? Jag köpte faktiskt en av mitt barnbarn i går.' },
];
const RP_MAX_TURNS = 10;
const RP_RULES = 'Regler för dig: Svara bara som personen, på svenska, med en till tre korta meningar. Gå inte ur rollen. Ställ aldrig frågor om namn, adress, skola, telefon eller annat personligt. Var realistisk: ge en eller två invändningar, säg ja om du blir övertygad på ett schysst sätt, och säg nej vänligt om du blir pressad eller lurad. Inga svordomar.';
const COACH_BRIEF = 'Du är en vänlig säljcoach för tonåringar. Läs samtalet nedan, där Eleven övar att övertyga. Svara på svenska i exakt tre korta rader:\nBra: (en sak som gick bra)\nProva: (en sak att prova nästa gång)\nTeknik: (en teknik som passar, välj bland: öppen fråga, sätt ord på känslan, ett riktigt skäl, fråga tydligt och var tyst, bekräfta–förklara värdet–fråga igen, ett litet första steg, en reservplan, ett tydligt nästa steg, ta ett nej snyggt)\nHögst 60 ord. Ingen moralpredikan.';

// ---------- 6. Genomskåda tricket: pressure used on YOU ----------
const TRICKS = {
  brist: { name: 'Falsk brist', text: '”Bara två kvar!” – det som verkar ta slut känns mer värt. Ofta är det inte ens sant.', src: 'C' },
  tid: { name: 'Bara i dag', text: 'En deadline som stressar dig så att du inte hinner tänka eller jämföra.', src: 'C' },
  fot: { name: 'Foten i dörren', text: 'Först ett litet ja, sedan ett större. Den som sagt ja en gång vill vara konsekvent.', src: 'FF' },
  skuld: { name: 'Skuldkänsla', text: 'Du ska känna att du gör någon besviken om du säger nej.', src: '' },
  smicker: { name: 'Smicker', text: 'Du får komplimanger, och sedan är det svårt att säga nej till den som är så trevlig.', src: 'C' },
  gratis: { name: '”Gratis” som blir abonnemang', text: 'En gratis provperiod som automatiskt blir betald om du inte säger upp i tid.', src: '' },
  alla: { name: 'Alla andra gör det', text: 'Socialt tryck: om alla andra köper, borde du också. Ofta överdrivet.', src: 'C' },
  gava: { name: 'Gåvan som kräver något', text: 'Du får något gratis – och känner att du måste ge något tillbaka.', src: 'C' },
};
const TRICK_ORDER = ['brist', 'tid', 'fot', 'skuld', 'smicker', 'gratis', 'alla', 'gava'];
// each: the situation, the trick, the best way to say no (first) and two weaker ones, and whether it is a
// "middagsbordet" wink
const TRICK_CASES = [
  { s: 'En säljare ringer: ”Det här mobilabonnemanget finns bara kvar i dag. Säger du ja nu får du det halva priset.”', t: 'tid', no: ['”Jag bestämmer aldrig något i telefon. Skicka erbjudandet skriftligt så läser jag det.”', '”Okej, då tar jag det.”', '”Ehm … kanske?” (och fortsätter lyssna i tio minuter)'], why: 'En äkta deal finns kvar i morgon också. I Sverige har du i regel 14 dagars ångerrätt när du köper på distans, men det enklaste är att aldrig säga ja i telefon.' },
  { s: 'I en klädapp blinkar det: ”Bara 2 kvar i din storlek! 14 personer tittar just nu.”', t: 'brist', no: ['Lägger tröjan i önskelistan och bestämmer i morgon.', 'Köper direkt så att ingen annan tar den.', 'Köper två så att den inte tar slut.'], why: 'Siffror som blinkar är gjorda för att du ska stressa. Stänger du appen och den fortfarande känns bra i morgon – då är det ditt eget beslut.' },
  { s: 'Ett gym: ”Första månaden är gratis! Fyll bara i kortnumret.” Det finstilta: sedan 499 kr i månaden, tolv månaders bindning.', t: 'gratis', no: ['Läser villkoren, frågar en förälder och tackar nej till bindningstiden.', 'Skriver in kortnumret – det är ju gratis.', 'Tänker att det går att säga upp när som helst.'], why: 'Är du under 18 behöver du i regel en förälders ja för att teckna avtal. Läs alltid vad som händer efter ”gratis”.' },
  { s: 'Ett spel: ”Du är en av våra bästa spelare! Som tack får du ett specialpaket – bara 99 kr.”', t: 'smicker', no: ['”Kul att höra – men jag köper inte saker i spelet.”', 'Köper det, eftersom de var så snälla.', 'Köper det men bara den här gången.'], why: 'Komplimangen är automatisk – alla får den. Den finns där för att göra det svårare att säga nej.' },
  { s: 'Någon på stan ger dig ett gratis armband, och frågar sedan om du vill skänka 200 kr.', t: 'gava', no: ['”Tack, men jag ger inte pengar på gatan.” – och ger tillbaka armbandet.', 'Ger 200 kr, du fick ju ett armband.', 'Ger 50 kr för att det känns pinsamt.'], why: 'En oväntad gåva får oss att vilja ge något tillbaka. Du får tacka nej – och lämna tillbaka gåvan.' },
  { s: 'En kompis: ”Kan jag låna din laddare?” Sedan: ”Kan jag låna dina hörlurar?” Sedan: ”Kan jag låna din mobil över helgen?”', t: 'fot', no: ['”Laddaren gick bra, men mobilen lånar jag inte ut.”', '”Okej då, jag har ju redan lånat ut det andra.”', '”Jag vet inte …” (och lånar ut den ändå)'], why: 'Ett litet ja gör ett större ja lättare – men du har rätt att säga nej till nästa steg, även om du sa ja till det första.' },
  { s: 'Klassen ska köpa en present. En klasskompis: ”Alla har swishat 100 kr, bara du är kvar.” Du vet att flera bara gett 20.', t: 'alla', no: ['”Jag swishar 20, som flera andra.”', 'Swishar 100 för att inte sticka ut.', 'Swishar 200 för att visa att du bryr dig.'], why: '”Alla andra” är ett av de vanligaste sätten att få någon att följa med. Kolla om det stämmer.' },
  { s: 'En insamlare vid dörren: ”Om du inte skänker något får barnen ingen mat i vinter.”', t: 'skuld', no: ['”Jag skänker bara till organisationer jag kollat själv. Har ni ett 90-konto?”', 'Ger allt du har i plånboken.', 'Säger att du ska ge – och stänger dörren.'], why: 'Seriösa insamlingar i Sverige har ofta ett 90-konto (kontrollerat av Svensk Insamlingskontroll). Skuld är ingen anledning att ge.' },
  { s: 'Du till pappa: ”Kan jag stanna ute till tio?” – ”Okej.” – ”Och om jag sover hos Alex efter, då?”', t: 'fot', wink: true, no: ['Frågar om båda sakerna från början, rakt och ärligt.', 'Fortsätter: ”Och om vi åker till stan på söndag?”', 'Säger att Alex mamma redan har sagt ja (fast du inte vet).'], why: 'Känner du igen den här från middagsbordet? Föräldrar känner också igen den. Fråga om allt på en gång – ärligt ger mer förtroende.' },
  { s: 'Du till mamma: ”Alla andra i klassen har redan fått nya mobiler.”', t: 'alla', wink: true, no: ['”Min är tre år och laddar ur på en timme. Kan vi kolla vad ett nytt batteri kostar?”', '”Typ alla. Seriöst.”', '”Du är den enda mamman som säger nej.”'], why: 'Känner du igen den här från middagsbordet? ”Alla andra” är ett trick – ett riktigt skäl fungerar bättre.' },
  { s: 'Du till lillasyster: ”Du är världens bästa syster … Kan du ta disken i kväll?”', t: 'smicker', wink: true, no: ['”Kan du ta disken i kväll? Jag tar den på lördag i stället.”', '”Du är så bra, du är bäst på disk!”', '”Snälla, snälla …”'], why: 'Känner du igen den här från middagsbordet? Smicker som förpackning syns. Ett ärligt byte – ge och ta – fungerar bättre.' },
  { s: 'Sms: ”Grattis! Du har vunnit en iPhone. Klicka här inom 10 minuter och betala 19 kr frakt.”', t: 'tid', no: ['Klickar inte, raderar sms:et.', 'Klickar – det är bara 19 kr.', 'Svarar och frågar om det är äkta.'], why: 'Tidspress plus en ”vinst” du aldrig tävlat om är ett typiskt bedrägeri. Klicka aldrig.' },
];

// ---------- 7. Min säljresa: levels and badges ----------
const LEVELS = [[0, 'Nybörjare'], [80, 'Lärling'], [220, 'Säljare'], [450, 'Förhandlare'], [800, 'Proffs']];
const BADGES = [
  { id: 'nej', name: 'Nej-samlaren', glyph: '✋', how: 'Ta fem nej lugnt på en och samma Torgdag.' },
  { id: 'fragaren', name: 'Frågaren', glyph: '?', how: 'Välj öppna frågor tio gånger i Situationer.' },
  { id: 'lyssnaren', name: 'Lyssnaren', glyph: '◉', how: 'Lyssna och sätt ord på känslor fem gånger i Situationer.' },
  { id: 'lugn', name: 'Lugn under press', glyph: '≈', how: 'Fem bra svar i rad i Invändningskort.' },
  { id: 'arlig', name: 'Ärlig säljare', glyph: '✓', how: 'En hel Torgdag utan ett enda fulknep – och minst ett snyggt avslut.' },
  { id: 'grund', name: 'Grunderna klara', glyph: '▦', how: 'Gör alla lektioner i Grunderna.' },
  { id: 'genom', name: 'Genomskådaren', glyph: '⊘', how: 'Minst fem av sex rätt i Genomskåda tricket.' },
  { id: 'situ', name: 'Tio situationer', glyph: '✦', how: 'Nå ett slut i alla tio situationer.' },
];

// ---------- 8. Källor ----------
const SOURCES = [
  { a: 'Jeb Blount', t: 'Objections: The Ultimate Guide for Mastering the Art and Science of Getting Past No', y: 2018, p: 'Wiley', use: 'Hur man frågar tydligt och är tyst, olika sorters nej, att bekräfta – förklara värdet – fråga igen, att avsluta efter andra nejet, en inövad första mening, att hålla sig lugn, ”ja har ett nummer”.' },
  { a: 'Jeb Blount', t: 'Inked: The Ultimate Guide to Powerful Closing and Sales Negotiation Tactics That Unlock Yes and Seal the Deal', y: 2020, p: 'Wiley', use: 'Ge och ta, att sluta argumentera och fråga i stället, de fem tysta frågorna, att svara lugnt när tonen blir hård – och att känna igen tryck från andra.' },
  { a: 'Jeb Blount', t: 'Fanatical Prospecting', y: 2015, p: 'Wiley', use: 'Ett riktigt skäl (”för att …”), vad den andra vinner, att studsa tillbaka efter ett nej, att bli känd och ge värde innan man ber.' },
  { a: 'Robert B. Cialdini', t: 'Influence: The Psychology of Persuasion', y: 1984, p: 'William Morrow', use: 'Hur brist, socialt tryck, gåvor, smicker och tidspress påverkar oss – här för att känna igen dem när någon använder dem på dig.' },
  { a: 'Chris Voss och Tahl Raz', t: 'Never Split the Difference', y: 2016, p: 'HarperBusiness', use: 'Att lugnt sätta ord på den andras känsla.' },
  { a: 'Dale Carnegie', t: 'How to Win Friends and Influence People', y: 1936, p: 'Simon & Schuster', use: 'Att vara intresserad av den andra och låta hen prata.' },
  { a: 'Ellen Langer, Arthur Blank och Benzion Chanowitz', t: 'The mindlessness of ostensibly thoughtful action', y: 1978, p: 'Journal of Personality and Social Psychology', use: 'Experimentet med kön till kopiatorn: en fråga med ett skäl får oftare ja (som Blount berättar om).' },
  { a: 'Jonathan L. Freedman och Scott C. Fraser', t: 'Compliance without pressure: The foot-in-the-door technique', y: 1966, p: 'Journal of Personality and Social Psychology', use: '”Foten i dörren”: ett litet ja gör ett större ja lättare.' },
];
