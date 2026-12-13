'use strict';
// Säljskolan – the engine. Content is in content.js. No account; progress stays in localStorage.
// Outside requests: only Skolappar's snippet (index.html) and api.shipholm.com for the AI role-play.
const APP_NAME = 'saljskolan';
const AI_URL = `https://api.shipholm.com/ai/${APP_NAME}`;
const TALK_JS = 'https://api.shipholm.com/talk.js';

const $ = (id) => document.getElementById(id);
const sk = (name, value) => { try { window.skolappar?.event(name, value); } catch { /* the snippet is optional */ } };
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

// ---------- storage (device only) ----------
const KEY = 'saljskolan:v1';
const fresh = () => ({ xp: 0, lessons: {}, scen: {}, counts: { q: 0, l: 0 }, badges: {}, deck: 6, streakBest: 0, torgBest: 0, tricksBest: 0, sound: true, timer: false });
let P = fresh();
try { P = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* private mode */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch { /* private mode */ } };

// ---------- sound: made in the browser, after a tap ----------
let ctx = null;
const audio = () => { if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) ctx = new AC(); } if (ctx?.state === 'suspended') ctx.resume(); return ctx; };
function tone(f, g = 0.12, d = 0.18, type = 'sine') {
  if (!P.sound || !audio()) return;
  const o = ctx.createOscillator(); const v = ctx.createGain(); const t = ctx.currentTime;
  o.type = type; o.frequency.value = f; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + 0.02); v.gain.linearRampToValueAtTime(0, t + d);
  o.connect(v).connect(ctx.destination); o.start(t); o.stop(t + d + 0.02);
}
const sfx = { ok: () => { tone(660); setTimeout(() => tone(880, 0.12, 0.22), 100); }, mid: () => tone(520, 0.1, 0.2), no: () => tone(220, 0.09, 0.25, 'triangle'),
  win: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.1, 0.22), i * 120)) };
function showSound() { const b = $('sound'); b.setAttribute('aria-pressed', String(P.sound)); b.setAttribute('aria-label', P.sound ? 'Ljud på' : 'Ljud av'); }
$('sound').addEventListener('click', () => { P.sound = !P.sound; save(); showSound(); if (!P.sound) sk('sound_off'); else sfx.mid(); });

// ---------- rounds: exactly one round_start before each round_done ----------
let inRound = false;
const round = { start(level) { inRound = true; sk('round_start'); if (level) sk('level', level); }, done(pct) { if (!inRound) return; inRound = false; sk('round_done', Math.max(0, Math.min(100, Math.round(pct)))); } };

// ---------- progress: xp, levels, badges ----------
function levelOf(xp) { let i = 0; LEVELS.forEach(([min], k) => { if (xp >= min) i = k; }); return i; }
function toast(text) { const t = $('toast'); t.textContent = text; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 3200); }
function addXp(n) {
  const before = levelOf(P.xp); P.xp += Math.max(0, Math.round(n)); save(); showLevel();
  const after = levelOf(P.xp); if (after > before) { sfx.win(); toast(`Ny nivå: ${LEVELS[after][1]}!`); }
}
function badge(id) {
  if (P.badges[id]) return false;
  P.badges[id] = new Date().toISOString().slice(0, 10); save();
  const b = BADGES.find((x) => x.id === id); setTimeout(() => { sfx.win(); toast(`Nytt märke: ${b.name}`); }, 400); return true;
}
function showLevel() { const i = levelOf(P.xp); $('level').innerHTML = `<span class="lvl-name">${LEVELS[i][1]} · </span>★ ${P.xp} p`; $('level').setAttribute('aria-label', `Min säljresa: ${LEVELS[i][1]}, ${P.xp} poäng`); }
$('level').addEventListener('click', () => go('journey'));

// ---------- navigation ----------
const view = $('view');
let parent = null; let cleanup = null;
const LABEL = { home: 'Start', lessons: 'Grunderna', scenarios: 'Situationer', roles: 'Rollspel', teach: 'För vuxna' };
function go(name, arg) {
  if (cleanup) { cleanup(); cleanup = null; }
  const r = SCREENS[name](arg) || {};
  parent = r.parent ?? (name === 'home' ? null : 'home');
  $('back').hidden = !parent; $('back-label').textContent = LABEL[parent] || 'Start';
  window.scrollTo(0, 0); view.focus({ preventScroll: true });
}
$('back').addEventListener('click', () => { if (parent) go(parent); });
function render(html) { view.innerHTML = ''; const el = h(`<div class="view-inner">${html}</div>`); view.append(...el.childNodes); }
const on = (sel, fn) => view.querySelectorAll(sel).forEach((b) => b.addEventListener('click', (e) => { audio(); fn(b, e); }));
function techBox(id) {
  const t = TECH[id]; if (!t) return '';
  return `<div class="tech${t.bad ? ' bad' : ''}"><b>${t.bad ? 'Fallgrop' : 'Teknik'}: ${esc(t.name)}</b><span>${esc(t.text)}</span>${t.src ? `<span class="src">${SRC[t.src]}</span>` : ''}</div>`;
}
const mark = (s) => (s >= 2 ? '✓' : s === 1 ? '~' : '✗');
const cls = (s) => (s >= 2 ? 'ok' : s === 1 ? 'mid' : 'no');

const SCREENS = {};

// ---------- home ----------
SCREENS.home = () => {
  const doneL = Object.keys(P.lessons).length; const doneS = Object.keys(P.scen).length;
  render(`
    <h1>Säljskolan</h1>
    <p class="lead">Sälja är att få någon att säga ja – till skridskor, ett sommarjobb eller en sovövernattning. Öva på att fråga, lyssna och klara ett nej. Utan fulknep.</p>
    <div class="tiles">
      <button class="tile hot" type="button" data-go="lessons"><span class="g" aria-hidden="true">▦</span><b>Grunderna</b><small>${LESSONS.length} korta lektioner, 2–3 minuter var</small>${doneL ? `<span class="tick">${doneL}/${LESSONS.length}</span>` : ''}</button>
      <button class="tile" type="button" data-go="scenarios"><span class="g" aria-hidden="true">⑂</span><b>Situationer</b><small>Välj väg genom ${SCENARIOS.length} samtal – från skridskor till sommarjobb</small>${doneS ? `<span class="tick">${doneS}/${SCENARIOS.length}</span>` : ''}</button>
      <button class="tile" type="button" data-go="cards"><span class="g" aria-hidden="true">▤</span><b>Invändningskort</b><small>Bygg det bästa svaret på ett nej</small></button>
      <button class="tile" type="button" data-go="torg"><span class="g" aria-hidden="true">☰</span><b>Torgdagen</b><small>Sälj till tio personer i rad. De flesta säger nej.</small>${P.badges.nej ? '<span class="tick">✋</span>' : ''}</button>
      <button class="tile" type="button" data-go="roles"><span class="g" aria-hidden="true">✎</span><b>Rollspel med AI</b><small>Skriv – eller prata – med en förälder, en kund eller en chef</small></button>
      <button class="tile" type="button" data-go="tricks"><span class="g" aria-hidden="true">⊘</span><b>Genomskåda tricket</b><small>Känn igen trycket när någon säljer till dig</small></button>
      <button class="tile" type="button" data-go="journey"><span class="g" aria-hidden="true">★</span><b>Min säljresa</b><small>Nivå, märken och vad du har gjort</small></button>
      <button class="tile" type="button" data-go="teach"><span class="g" aria-hidden="true">i</span><b>För lärare och vuxna</b><small>Vad appen tränar, lektionsidéer, källor</small></button>
    </div>
    <p class="fine">Gratis – ingen reklam, inga köp, inget konto. Dina framsteg sparas bara på den här enheten. Rollspelet skickar det du skriver till en AI-tjänst för att få ett svar; appen sparar det inte.</p>
    <div class="row"><button class="ghost" type="button" data-go="sources">Källor</button><button class="ghost" type="button" data-go="teach">För vuxna</button></div>
    <p class="fine">Version ${document.querySelector('meta[name="skolappar:version"]')?.content || ''} · ${document.querySelector('meta[name="skolappar:updated"]')?.content || ''}</p>`);
  on('[data-go]', (b) => go(b.dataset.go));
};

// ---------- 1. Grunderna ----------
SCREENS.lessons = () => {
  render(`<h2>Grunderna</h2><p class="lead">Åtta korta lektioner. Läs korten, gör övningen.</p>
    <div class="tiles">${LESSONS.map((l, i) => `<button class="tile" type="button" data-l="${i}"><span class="g" aria-hidden="true">${esc(l.glyph)}</span><b>${i + 1}. ${esc(l.title)}</b><small>${esc(l.cards[0][0])}</small>${P.lessons[l.id] ? '<span class="tick">✓ klar</span>' : ''}</button>`).join('')}</div>`);
  on('[data-l]', (b) => go('lesson', +b.dataset.l));
};
SCREENS.lesson = (i) => {
  const L = LESSONS[i]; const total = L.cards.length + 2; let step = 0; let firstTry = 1;
  round.start(1);
  const dots = () => `<div class="steps" aria-hidden="true">${Array.from({ length: total }, (_, k) => `<i class="${k <= step ? 'on' : ''}"></i>`).join('')}</div>`;
  const show = () => {
    if (step < L.cards.length) {
      const [title, text, src] = L.cards[step];
      render(`${dots()}<p class="kicker">Lektion ${i + 1} · ${esc(L.title)}</p><div class="card pop"><h2>${esc(title)}</h2><p>${esc(text)}</p>${src ? `<p class="fine">${SRC[src]}</p>` : ''}</div>
        <div class="row"><button class="primary" type="button" id="next">${step < L.cards.length - 1 ? 'Nästa' : 'Till övningen'}</button></div>`);
      on('#next', () => { step++; show(); });
    } else if (step === L.cards.length) {
      render(`${dots()}<p class="kicker">Övning</p><div id="ex"></div>`);
      exercise($('ex'), L.ex, (score) => { firstTry = score; step++; show(); });
    } else {
      const first = !P.lessons[L.id]; P.lessons[L.id] = true; save(); addXp(first ? 15 : 3);
      round.done(firstTry * 100); sfx.win();
      if (LESSONS.every((l) => P.lessons[l.id])) badge('grund');
      render(`${dots()}<div class="card end pop"><p class="kicker">Det här kan du nu</p><h2>${esc(L.now)}</h2>
        <p class="fine">${first ? '+15 p' : '+3 p'}</p>
        <div class="row" style="width:100%">${i < LESSONS.length - 1 ? '<button class="primary" type="button" id="nextl">Nästa lektion</button>' : ''}<button class="secondary" type="button" id="list">Alla lektioner</button></div></div>`);
      on('#nextl', () => go('lesson', i + 1)); on('#list', () => go('lessons'));
    }
  };
  show();
  return { parent: 'lessons' };
};

// exercise widgets: choose, sort, order. done(score 0..1 for right at first try)
function exercise(box, ex, done) {
  if (ex.kind === 'choose') {
    box.innerHTML = `<div class="card"><h3>${esc(ex.q)}</h3><div class="choices" role="group"></div><div id="exfb" aria-live="polite"></div></div>`;
    const c = box.querySelector('.choices'); let miss = false;
    for (const [t, ok, why] of shuffle(ex.opts)) {
      const b = h(`<button type="button">${esc(t)}</button>`); c.append(b);
      b.addEventListener('click', () => {
        if (b.classList.contains('right') || b.classList.contains('wrong') || c.dataset.done) return;
        if (ok) { c.dataset.done = 1; b.classList.add('right'); b.prepend(h('<span class="mark">✓</span>')); sfx.ok(); }
        else { miss = true; b.classList.add('wrong'); b.prepend(h('<span class="mark">✗</span>')); sfx.no(); sk('hint'); }
        box.querySelector('#exfb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? 'Ja!' : 'Nästan – prova igen.'}</b><span>${esc(why)}</span></div>${ok ? '<div class="row"><button class="primary" type="button" id="exnext">Fortsätt</button></div>' : ''}`;
        box.querySelector('#exnext')?.addEventListener('click', () => done(miss ? 0.5 : 1));
      });
    }
  } else if (ex.kind === 'sort') {
    const items = shuffle(ex.items.map((x, k) => ({ t: x[0], bin: x[1], k })));
    let sel = null; let miss = 0; let left = items.length;
    box.innerHTML = `<div class="card"><h3>${esc(ex.q)}</h3><div class="choices" id="items"></div><div class="sort-bins" id="bins">${ex.bins.map((b, k) => `<button type="button" data-bin="${k}" aria-label="Lägg i ${esc(b)}">${esc(b)}</button>`).join('')}</div><div id="exfb" aria-live="polite"></div></div>`;
    const list = box.querySelector('#items');
    for (const it of items) {
      const b = h(`<button type="button" aria-pressed="false">${esc(it.t)}</button>`); it.el = b; list.append(b);
      b.addEventListener('click', () => { items.forEach((x) => { x.el.classList.remove('picked'); x.el.setAttribute('aria-pressed', 'false'); }); sel = it; b.classList.add('picked'); b.setAttribute('aria-pressed', 'true'); });
    }
    box.querySelectorAll('[data-bin]').forEach((bb) => bb.addEventListener('click', () => {
      const fb = box.querySelector('#exfb');
      if (!sel) { fb.innerHTML = '<div class="feedback mid">Tryck först på en fråga eller ett svar ovanför.</div>'; return; }
      if (+bb.dataset.bin === sel.bin) {
        sfx.ok(); bb.append(h(`<span>✓ ${esc(sel.t)}</span>`)); sel.el.remove(); sel = null; left--;
        fb.innerHTML = left ? '<div class="feedback ok">Rätt!</div>' : `<div class="feedback ok"><b>Alla rätt sorterade.</b><span>${esc(ex.why)}</span></div><div class="row"><button class="primary" type="button" id="exnext">Fortsätt</button></div>`;
        box.querySelector('#exnext')?.addEventListener('click', () => done(Math.max(0, 1 - miss / items.length)));
      } else { miss++; sfx.no(); sk('hint'); fb.innerHTML = `<div class="feedback no"><b>✗ Nästan – prova en annan låda.</b><span>${esc(ex.why)}</span></div>`; }
    }));
  } else if (ex.kind === 'order') {
    let next = 0; let miss = 0;
    box.innerHTML = `<div class="card"><h3>${esc(ex.q)}</h3><div class="order-out" id="out"></div><div class="choices" id="parts"></div><div id="exfb" aria-live="polite"></div></div>`;
    const parts = box.querySelector('#parts');
    for (const k of shuffle(ex.parts.map((_, k) => k))) {
      const b = h(`<button type="button">${esc(ex.parts[k])}</button>`); parts.append(b);
      b.addEventListener('click', () => {
        const fb = box.querySelector('#exfb');
        if (k === next) {
          sfx.ok(); box.querySelector('#out').append(h(`<div><small>${next + 1}. ${esc(ex.labels[next])}</small>${esc(ex.parts[k])}</div>`)); b.remove(); next++;
          fb.innerHTML = next < ex.parts.length ? '' : `<div class="feedback ok"><b>Rätt ordning!</b><span>${esc(ex.why)}</span></div><div class="row"><button class="primary" type="button" id="exnext">Fortsätt</button></div>`;
          box.querySelector('#exnext')?.addEventListener('click', () => done(Math.max(0, 1 - miss / 3)));
        } else { miss++; sfx.no(); sk('hint'); fb.innerHTML = `<div class="feedback no"><b>✗ Inte än.</b><span>Vad kommer först: ${esc(ex.labels[next].toLowerCase())}?</span></div>`; }
      });
    }
  }
}

// ---------- 2. Situationer ----------
SCREENS.scenarios = () => {
  render(`<h2>Situationer</h2><p class="lead">Välj vad du säger. Varje val får en kommentar och en teknik. Ett vänligt nej som hanteras snyggt är också ett bra slut.</p>
    <div class="tiles">${SCENARIOS.map((s, i) => { const e = P.scen[s.id]; return `<button class="tile" type="button" data-s="${i}"><span class="g" aria-hidden="true">${esc(s.glyph)}</span><b>${esc(s.title)}</b><small>${esc(s.who)} · ${esc(s.goal)}</small>${e ? `<span class="tick">${e.length} slut</span>` : ''}</button>`; }).join('')}</div>`);
  on('[data-s]', (b) => go('scene', +b.dataset.s));
};
SCREENS.scene = (i) => {
  const S = SCENARIOS[i]; let k = 0; let score = 0; let last = 2; const used = []; const bad = []; let trick = false;
  const intro = () => {
    render(`<p class="kicker">Situation · ${esc(S.who)}</p><div class="card pop"><h2>${esc(S.title)}</h2><p>${esc(S.intro)}</p><p><b>Mål:</b> ${esc(S.goal)}</p></div>
      <div class="row"><button class="primary" type="button" id="go">Starta</button></div>`);
    on('#go', () => { round.start(2); step(); });
  };
  const dots = () => `<div class="steps" aria-hidden="true">${S.steps.map((_, n) => `<i class="${n <= k ? 'on' : ''}"></i>`).join('')}</div>`;
  const step = () => {
    const st = S.steps[k]; const line = last <= 0 && st.bad ? st.bad : st.line;
    render(`${dots()}<div class="bubble pop"><span class="who">${esc(S.who)}</span><span class="big-line">${esc(line)}</span></div>
      <p class="fine">Vad gör du?</p><div class="choices" id="ch"></div><div id="fb" aria-live="polite"></div>`);
    const box = $('ch');
    for (const c of shuffle(st.choices)) {
      const b = h(`<button type="button">${esc(c.t)}</button>`); box.append(b);
      b.addEventListener('click', () => { if (box.dataset.done) return; box.dataset.done = 1; choose(c, b); });
    }
  };
  const choose = (c, b) => {
    score += Math.max(0, c.s); last = c.s;
    b.classList.add(c.s >= 2 ? 'right' : c.s >= 1 ? 'picked' : 'wrong'); b.prepend(h(`<span class="mark">${mark(c.s)}</span>`));
    view.querySelectorAll('#ch button').forEach((x) => { if (x !== b) x.disabled = true; });
    if (c.s >= 2) { sfx.ok(); used.push(c.tech); } else if (c.s === 1) sfx.mid(); else { sfx.no(); sk('hint'); if (TECH[c.tech]?.bad) bad.push(c.tech); }
    if (c.tag === 'x') trick = true;
    if (c.tag === 'q' && c.s >= 1) P.counts.q++;
    if (c.tag === 'l' && c.s >= 1) P.counts.l++;
    save(); if (P.counts.q >= 10) badge('fragaren'); if (P.counts.l >= 5) badge('lyssnaren');
    const endKey = c.end || (k === S.steps.length - 1 ? ending() : null);
    $('fb').innerHTML = `<div class="feedback ${cls(c.s)}"><b>${c.s >= 2 ? 'Starkt val.' : c.s === 1 ? 'Okej – det finns ett bättre.' : 'Det här brukar inte fungera.'}</b><span>${esc(c.fb)}</span>${techBox(c.tech)}</div>
      <div class="row"><button class="primary" type="button" id="cont">${endKey ? 'Se hur det slutade' : 'Fortsätt'}</button></div>`;
    $('cont').addEventListener('click', () => { if (endKey) finish(endKey); else { k++; step(); } });
    $('cont').focus({ preventScroll: true });
  };
  const ending = () => { const pct = score / (2 * S.steps.length); if (pct >= 0.75 && !trick) return 'ja'; if (pct >= 0.4) return 'mitt'; return 'sprack'; };
  const finish = (key) => {
    const E = S.endings[key]; const stars = key === 'ja' ? 3 : key === 'mitt' ? 2 : 1;
    const seen = P.scen[S.id] || []; const firstEnd = !seen.includes(key); if (firstEnd) seen.push(key); P.scen[S.id] = seen; save();
    addXp(firstEnd ? (key === 'ja' ? 25 : key === 'mitt' ? 15 : 8) : 3);
    round.done(Math.round(100 * score / (2 * S.steps.length))); if (stars === 3) sfx.win();
    if (Object.keys(P.scen).length >= SCENARIOS.length) badge('situ');
    const techs = [...new Set(used)].map((t) => `<span>${esc(TECH[t].name)}</span>`).join('');
    const pits = [...new Set(bad)].map((t) => `<span class="bad">${esc(TECH[t].name)}</span>`).join('');
    render(`<div class="card end pop" id="ending"><p class="kicker">${esc(S.title)} · ${key === 'ja' ? 'Ja!' : key === 'mitt' ? 'Halvvägs – och det är okej' : 'Inte den här gången'}</p>
      <div class="stars" aria-label="${stars} av 3 stjärnor">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <h2>${esc(E.title)}</h2><p>${esc(E.text)}</p>
      ${techs ? `<p class="fine">Tekniker du använde</p><div class="chips">${techs}</div>` : ''}
      ${pits ? `<p class="fine">Fallgropar på vägen</p><div class="chips">${pits}</div>` : ''}
      <p class="fine">Slut du har nått här: ${seen.length} av 3</p>
      <div class="row" style="width:100%"><button class="primary" type="button" id="again">Spela igen</button><button class="secondary" type="button" id="list">Andra situationer</button></div></div>`);
    on('#again', () => go('scene', i)); on('#list', () => go('scenarios'));
  };
  intro();
  return { parent: 'scenarios' };
};

// ---------- 3. Invändningskort ----------
const DECK_ORDER = [0, 1, 3, 12, 6, 2, 4, 13, 7, 5, 8, 14, 9, 10, 15, 11, 16, 17];
let streak = 0;
SCREENS.cards = () => {
  render(`<h2>Invändningskort</h2><p class="lead">Ett nej kommer. Bygg svaret av tre delar: <b>bekräfta</b>, <b>skäl eller värde</b>, och <b>fråga</b>. Är det andra nejet? Då är bästa frågan ingen fråga – avsluta snyggt.</p>
    <div class="card"><div class="stat"><div><b>${P.deck}</b><small>kort i leken</small></div><div><b>${P.streakBest}</b><small>bästa svit</small></div><div><b>5</b><small>kort per runda</small></div></div>
    <p class="fine">Får du 70 % eller mer växer leken med tre nya kort.</p>
    <div class="row"><button class="ghost toggle" type="button" id="timer" aria-pressed="${P.timer}">Timer 30 s: ${P.timer ? 'på' : 'av'}</button><button class="primary" type="button" id="start">Starta runda</button></div></div>
    ${techBox('bvf')}${techBox('stopp')}`);
  on('#timer', (b) => { P.timer = !P.timer; save(); b.setAttribute('aria-pressed', P.timer); b.textContent = `Timer 30 s: ${P.timer ? 'på' : 'av'}`; });
  on('#start', () => cardRound());
};
function cardRound() {
  const deck = shuffle(DECK_ORDER.slice(0, P.deck)).slice(0, 5).map((n) => CARDS[n]); let n = 0; let total = 0; let timer = null;
  round.start(3);
  cleanup = () => clearInterval(timer);
  const show = () => {
    const C = deck[n]; const pick = {}; const second = C.kind === 'second';
    const opts = {
      ack: shuffle([[C.ack[0], 2], [C.ack[1], 1], [shuffle(CARD_BAD.ack)[0], 0]]),
      val: shuffle([[C.val[0], 2], [C.val[1], 1], [shuffle(CARD_BAD.val)[0], 0]]),
      ask: shuffle(second ? [[CARD_STOP, 2], [C.ask, 0], [shuffle(CARD_BAD.ask)[0], 0]] : [[C.ask, 2], [CARD_STOP, 1], [shuffle(CARD_BAD.ask)[0], 0]]),
    };
    const slot = (key, title) => `<div class="slot"><h3>${title}</h3><div class="opts" data-slot="${key}">${opts[key].map(([t], j) => `<button class="opt" type="button" data-j="${j}" aria-pressed="false">${esc(t)}</button>`).join('')}</div></div>`;
    render(`<div class="row" style="justify-content:space-between"><span class="kicker">Kort ${n + 1} av 5 · svit ${streak}</span>${P.timer ? '<span class="timer" id="clock">30</span>' : ''}</div>
      <div class="bubble pop"><span class="who">${esc(C.who)}</span><span class="big-line">”${esc(C.o)}”</span></div>
      ${slot('ack', '1. Bekräfta')}${slot('val', '2. Skäl eller värde')}${slot('ask', '3. Fråga – eller avsluta')}
      <div class="row"><button class="primary" type="button" id="say" disabled>Säg det</button></div><div id="fb" aria-live="polite"></div>`);
    view.querySelectorAll('[data-slot]').forEach((g) => g.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      if (pick.done) return; audio();
      g.querySelectorAll('button').forEach((x) => { x.classList.remove('picked'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('picked'); b.setAttribute('aria-pressed', 'true'); pick[g.dataset.slot] = +b.dataset.j;
      $('say').disabled = !(pick.ack != null && pick.val != null && pick.ask != null);
    })));
    const reveal = (timeout) => {
      if (pick.done) return; pick.done = true; clearInterval(timer);
      const part = (k) => (pick[k] == null ? ['(inget)', 0] : opts[k][pick[k]]);
      const [a, v, q] = ['ack', 'val', 'ask'].map(part); const sc = a[1] + v[1] + q[1]; total += sc;
      streak = sc >= 5 ? streak + 1 : 0; if (streak > P.streakBest) { P.streakBest = streak; save(); } if (streak >= 5) badge('lugn');
      view.querySelectorAll('[data-slot] button').forEach((b) => { b.disabled = true; }); $('say').disabled = true;
      const line = (label, p, why) => `<div>${mark(p[1])} <b>${label}:</b> ${esc(why[p[1]])}</div>`;
      const askWhy = second ? ['Andra nejet – att fråga igen blir tjat.', '', 'Rätt: andra nejet är ett nej. Tacka och avsluta snyggt.'] : ['Pushigt – det gör ett nej hårdare.', 'Artigt, men det var första nejet: du kunde ha frågat en gång till.', 'Tydlig fråga – och sedan tyst.'];
      $('fb').innerHTML = `<div class="bubble me pop"><span class="who">Du</span>${[a, v, q].map((p) => esc(p[0]).replace(/^”|”$/g, '')).join(' ')}</div>
        <div class="feedback ${sc >= 5 ? 'ok' : sc >= 3 ? 'mid' : 'no'}"><b>${timeout ? 'Tiden tog slut. ' : ''}${sc} av 6</b>
        ${line('Bekräfta', a, ['Det säger emot eller avfärdar – då gräver den andra ner sig.', 'Okej, men lite kallt.', 'Lugnt och vänligt – visar att du hört.'])}
        ${line('Skäl/värde', v, ['Press eller ett skäl bara för dig.', 'Sant men tunt – säg vad den andra vinner.', 'Ett konkret värde för den andra.'])}
        ${line('Fråga', q, askWhy)}${techBox(second ? 'stopp' : 'bvf')}</div>
        <div class="row"><button class="primary" type="button" id="next">${n < 4 ? 'Nästa kort' : 'Se resultatet'}</button></div>`;
      if (sc >= 5) sfx.ok(); else if (sc >= 3) sfx.mid(); else { sfx.no(); sk('hint'); }
      on('#next', () => { n++; if (n < 5) show(); else end(); });
      $('next').focus({ preventScroll: true });
    };
    on('#say', () => reveal(false));
    if (P.timer) { let t = 30; timer = setInterval(() => { t--; const c = $('clock'); if (c) c.textContent = t; if (t <= 0) reveal(true); }, 1000); }
  };
  const end = () => {
    const pct = Math.round(100 * total / 30); round.done(pct); addXp(total);
    let grew = 0; if (pct >= 70 && P.deck < CARDS.length) { grew = Math.min(3, CARDS.length - P.deck); P.deck += grew; save(); }
    if (pct >= 80) sfx.win();
    render(`<div class="card end pop"><p class="kicker">Invändningskort</p><div class="stars">${'★'.repeat(pct >= 85 ? 3 : pct >= 60 ? 2 : 1)}${'☆'.repeat(3 - (pct >= 85 ? 3 : pct >= 60 ? 2 : 1))}</div>
      <h2>${total} av 30 poäng</h2><p>${pct >= 85 ? 'Lugn, tydlig och vänlig – du låter som någon som klarar ett nej.' : pct >= 60 ? 'Bra! Titta på delen som gav minst poäng och prova igen.' : 'Kom ihåg ordningen: bekräfta, värde, fråga – och efter andra nejet: avsluta snyggt.'}</p>
      <div class="stat"><div><b>${streak}</b><small>svit nu</small></div><div><b>${P.streakBest}</b><small>bästa svit</small></div><div><b>${P.deck}</b><small>kort i leken</small></div></div>
      ${grew ? `<p><b>Nya kort i leken: +${grew}</b></p>` : ''}
      <div class="row" style="width:100%"><button class="primary" type="button" id="again">Ny runda</button><button class="secondary" type="button" id="home">Start</button></div></div>`);
    on('#again', () => cardRound()); on('#home', () => go('home'));
  };
  show();
}

// ---------- 4. Torgdagen ----------
SCREENS.torg = () => {
  render(`<h2>Torgdagen</h2><p class="lead">Klassen säljer för klassresan. Tio personer kommer förbi, en i taget. De flesta säger nej – det är så det är. Tre ja av tio är en riktigt bra dag.</p>
    <div class="card"><p>Samla nej lugnt: tacka och gå vidare. Fem lugna nej på en dag ger märket <b>Nej-samlaren</b>.</p>${techBox('siffra')}
    <h3>Vad säljer du?</h3><div class="row">${Object.entries(TORG_GOODS).map(([k, g]) => `<button class="primary" type="button" data-g="${k}">${esc(g.name)}</button>`).join('')}</div></div>
    <p class="fine">I verkligheten: sälj tillsammans med någon, ha en vuxen i närheten och gå aldrig in i någons hem.</p>`);
  on('[data-g]', (b) => torgDay(b.dataset.g));
};
function torgDay(goodsKey) {
  const G = TORG_GOODS[goodsKey];
  const pickN = (kind, n) => shuffle(TORG_PEOPLE.filter((p) => p.kind === kind)).slice(0, n);
  const day = shuffle([...pickN('yes', 3), ...pickN('maybe', 2), ...pickN('no', 5)]);
  const res = []; let n = 0; let tricks = 0;
  round.start(4);
  const counter = () => `<div class="counter" aria-label="Person ${n + 1} av 10">${day.map((_, k) => `<i class="${res[k] || ''}${k === n && !res[k] ? ' now' : ''}">${res[k] === 'yes' ? '✓' : res[k] === 'calm' ? '–' : res[k] === 'push' ? '!' : ''}</i>`).join('')}</div>
    <div class="legend"><span>✓ ja</span><span>– lugnt nej</span><span>! nej efter tryck</span></div>`;
  const person = () => {
    const p = day[n];
    render(`<div class="row" style="justify-content:space-between"><span class="kicker">Person ${n + 1} av 10 · ${esc(G.name)}</span></div>${counter()}
      <div class="card pop"><div class="person"><div class="avatar" aria-hidden="true"><svg viewBox="0 0 40 40" width="34" height="34"><circle cx="20" cy="13" r="7" fill="currentColor"/><path d="M7 37c1-9 6-14 13-14s12 5 13 14z" fill="currentColor"/></svg></div><div><b>${esc(p.who)}</b><p class="fine">${esc(p.cue)}</p></div></div></div>
      <p class="fine">Hur börjar du?</p><div class="choices" id="ch"></div><div id="fb" aria-live="polite"></div>`);
    const [good, weak, push] = G.open;
    const box = $('ch');
    for (const [t, q] of shuffle([[good, 'good'], [weak, 'weak'], [push, 'push']])) {
      const b = h(`<button type="button">”${esc(t)}”</button>`); box.append(b);
      b.addEventListener('click', () => { if (box.dataset.done) return; box.dataset.done = 1; b.classList.add('picked'); audio(); opener(p, q); });
    }
  };
  const say = (who, text) => `<div class="bubble pop"><span class="who">${esc(who)}</span><span class="big-line">${esc(text)}</span></div>`;
  const opener = (p, q) => {
    view.querySelectorAll('#ch button').forEach((b) => { b.disabled = true; });
    if (q === 'push') { tricks++; return result(p, 'push', 'Hm. Nej, tack.', goodsKey === 'fika' ? 'brådska' : 'lurendrej'); }
    if (p.kind === 'yes' && (q === 'good' || Math.random() < 0.5)) return result(p, 'yes', q === 'good' ? 'Ja, gärna!' : 'Jaa … okej, en då.', q === 'good' ? 'skal' : 'svag');
    const obj = p.kind === 'yes' ? 'Nej tack.' : p.obj;
    objection(p, obj, q);
  };
  const objection = (p, obj, q) => {
    $('fb').innerHTML = `${say(p.who, obj)}<p class="fine">Och nu?</p><div class="choices" id="ch2"></div>`;
    const fix = p.kind === 'maybe' ? p.fix : `Det förstår jag! Pengarna går till klassresan – vill du ha en ändå?`;
    const box = $('ch2');
    for (const [t, a] of shuffle([[fix, 'try'], ['Tack ändå – ha en fin dag!', 'thank'], [`Kom igen, köp nu – det är snart slut!`, 'push']])) {
      const b = h(`<button type="button">”${esc(t)}”</button>`); box.append(b);
      b.addEventListener('click', () => { if (box.dataset.done) return; box.dataset.done = 1; b.classList.add('picked'); audio(); box.querySelectorAll('button').forEach((x) => { x.disabled = true; }); answer(p, a, q); });
    }
    $('ch2').querySelector('button').focus({ preventScroll: true });
  };
  const answer = (p, a, q) => {
    if (a === 'push') { tricks++; return result(p, 'push', 'Nej, sa jag.', 'tjat'); }
    if (a === 'thank') return result(p, 'calm', 'Okej, hej då!', p.kind === 'no' ? 'nasta_' : 'stopp', p.kind !== 'no');
    if (p.kind === 'yes' || (p.kind === 'maybe' && Math.random() < (q === 'good' ? 0.75 : 0.45))) return result(p, 'yes', 'Ja, då tar jag en!', 'bvf');
    // a second no: stop – or push
    $('fb').innerHTML += `${say(p.who, 'Nej, det räcker. Tack.')}<p class="fine">Andra nejet. Vad gör du?</p><div class="choices" id="ch3"></div>`;
    const box = $('ch3');
    for (const [t, x] of shuffle([['Absolut. Tack för att du stannade – ha en fin dag!', 'calm'], ['Men snälla, bara en?', 'push']])) {
      const b = h(`<button type="button">”${esc(t)}”</button>`); box.append(b);
      b.addEventListener('click', () => { if (box.dataset.done) return; box.dataset.done = 1; b.classList.add('picked'); audio(); box.querySelectorAll('button').forEach((y) => { y.disabled = true; }); if (x === 'push') tricks++; result(p, x, x === 'calm' ? '(ler och går)' : '(suckar och går)', x === 'calm' ? 'stopp' : 'tjat'); });
    }
    $('ch3').querySelector('button').focus({ preventScroll: true });
  };
  const result = (p, r, reply, tech, missed) => {
    res[n] = r; const yes = r === 'yes';
    if (yes) sfx.ok(); else if (r === 'calm') sfx.mid(); else { sfx.no(); sk('hint'); }
    const head = yes ? '✓ Ja!' : r === 'calm' ? '– Ett lugnt nej' : '! Nej – efter tryck';
    const extra = missed ? ' Fast här fanns ett sätt att lösa invändningen – titta på vad som egentligen hände.' : '';
    $('fb').innerHTML += `${say(p.who, reply)}<div class="feedback ${yes ? 'ok' : r === 'calm' ? 'mid' : 'no'}"><b>${head}</b><span><b>Det som egentligen hände:</b> ${esc(p.reveal)}${extra}</span>${techBox(tech)}</div>
      <div class="row"><button class="primary" type="button" id="next">${n < 9 ? 'NÄSTA!' : 'Dagen är slut – se resultatet'}</button></div>`;
    on('#next', () => { n++; if (n < 10) person(); else end(); });
    $('next').focus({ preventScroll: true });
  };
  const end = () => {
    const yes = res.filter((r) => r === 'yes').length; const calm = res.filter((r) => r === 'calm').length; const push = res.filter((r) => r === 'push').length;
    const pts = yes * 10 + calm * 5; round.done(Math.min(100, 100 * pts / 60)); addXp(yes * 4 + calm * 3);
    if (yes > P.torgBest) { P.torgBest = yes; save(); }
    if (calm >= 5) badge('nej'); if (tricks === 0 && calm >= 1) badge('arlig');
    const verdict = yes >= 5 ? 'En fantastisk dag – men räkna inte med det varje gång.' : yes >= 3 ? `${yes} ja av 10 är en riktigt bra dag.` : yes >= 1 ? 'Några ja och många nej. Helt normalt – ja har ett nummer.' : 'Inga ja i dag. Det händer alla. Nästa dag: ändra en sak i taget.';
    sfx.win();
    render(`<div class="card end pop" id="torgend"><p class="kicker">Torgdagen · ${esc(G.name)}</p><h2>${verdict}</h2>
      ${counter()}
      <div class="stat"><div><b>10</b><small>försök</small></div><div><b>${yes}</b><small>ja</small></div><div><b>${calm}</b><small>lugna nej</small></div><div><b>${push}</b><small>nej efter tryck</small></div></div>
      <p>${calm >= 5 ? 'Du samlade ' + calm + ' nej utan att tappa humöret. Det är det som gör att du orkar fråga nästa person.' : 'Tacka och gå vidare efter andra nejet – det är så man samlar nej lugnt.'}</p>
      ${tricks ? '<p class="fine">Du använde tryck ' + tricks + ' gång' + (tricks > 1 ? 'er' : '') + '. Det gav inga ja – bara surare nej.</p>' : '<p class="fine">Inga fulknep i dag. Snyggt.</p>'}
      <div class="row" style="width:100%"><button class="primary" type="button" id="again">En ny dag</button><button class="secondary" type="button" id="home">Start</button></div></div>`);
    on('#again', () => go('torg')); on('#home', () => go('home'));
  };
  person();
}

// ---------- 5. Rollspel med AI ----------
SCREENS.roles = () => {
  render(`<h2>Rollspel med AI</h2><p class="lead">Öva ett fritt samtal. AI:n spelar personen och håller sig i rollen. Efter samtalet får du kort feedback från en coach.</p>
    <p class="note">Det du skriver skickas till en AI-tjänst för att få ett svar. Appen sparar inget. Skriv inte ditt namn eller något annat om dig själv. Högst ${RP_MAX_TURNS} repliker per samtal.</p>
    <div class="tiles">${ROLES.map((r, i) => `<button class="tile" type="button" data-r="${i}"><span class="g" aria-hidden="true">${esc(r.glyph)}</span><b>${esc(r.title)}</b><small>${esc(r.you)}</small></button>`).join('')}</div>`);
  on('[data-r]', (b) => go('rp', +b.dataset.r));
};
function aiError(status, body) {
  if (status === 429 || status === 402) return { limit: true, text: 'Dagens AI-samtal är slut – i morgon går det igen. Allt annat i Säljskolan fungerar som vanligt: prova samma situation under Situationer.' };
  return { text: 'AI:n svarar inte just nu. Prova igen om en stund – resten av appen fungerar som vanligt.' };
}
async function askAi(payload) {
  try {
    const res = await fetch(AI_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout ? AbortSignal.timeout(45000) : undefined });
    let body = {}; try { body = await res.json(); } catch { /* not json */ }
    if (res.ok && typeof body.text === 'string' && body.text.trim()) return { text: body.text.trim().slice(0, 600) };
    return { fail: true, ...aiError(res.status, body) };
  } catch { return { fail: true, ...aiError(0) }; }
}
// the conversation as turns: the role brief goes in the first user turn (the page cannot send a system
// message); then the last turns, within the platform's limits (12 messages, 4000 characters)
function rpMessages(R, hist, maxChars = 3800, maxMsgs = 12) {
  const head = [{ role: 'user', content: `${R.brief}\n${RP_RULES}\nDu har redan sagt: ”${R.start}”. Nu svarar du på det jag skriver.` }, { role: 'assistant', content: R.start }];
  let tail = hist.map((m) => ({ role: m.me ? 'user' : 'assistant', content: m.text.slice(0, 400) }));
  const size = (a) => a.reduce((s, m) => s + m.content.length, 0);
  while (tail.length && (tail.length + 2 > maxMsgs || size(head) + size(tail) > maxChars || tail[0].role !== 'user')) tail = tail.slice(1);
  return [...head, ...tail];
}
SCREENS.rp = (i) => {
  const R = ROLES[i]; const hist = []; let turns = 0; let busy = false; let stopped = false; let rec = null;
  render(`<p class="kicker">Rollspel · ${esc(R.title)}</p><div class="card"><p><b>Du:</b> ${esc(R.you)}</p><p class="note">Det du skriver skickas till en AI-tjänst för att få ett svar. Appen sparar inget. Skriv inte ditt namn eller något annat om dig själv.</p></div>
    <div class="chat" id="chat" aria-live="polite"></div>
    <div class="card" id="composer"><label class="sr" for="msg">Ditt svar</label><textarea id="msg" maxlength="280" placeholder="Skriv vad du säger …"></textarea>
      <div class="row"><button class="primary" type="button" id="send">Skicka</button><button class="ghost" type="button" id="mic" aria-label="Prata i stället för att skriva">🎤 Prata</button></div>
      <div class="row" style="justify-content:space-between"><span class="fine" id="turns">Replik 0 av ${RP_MAX_TURNS}</span><button class="secondary" type="button" id="end" disabled>Avsluta och få feedback</button></div>
      <p class="fine" id="micnote" hidden>Pratar du: ljudet går till taligenkänning i Sverige och texten till en AI som svarar. Inget sparas.</p></div>
    <div id="coach"></div>`);
  const chat = $('chat'); const msg = $('msg');
  const bubble = (who, text, kind) => { const b = h(`<div class="bubble ${kind || ''} pop"><span class="who">${esc(who)}</span><span></span></div>`); b.lastChild.textContent = text; chat.append(b); b.scrollIntoView({ block: 'nearest' }); return b; };
  bubble(R.role[0].toUpperCase() + R.role.slice(1), R.start);
  round.start(5);
  const lock = (text, limit) => { bubble('Säljskolan', text, 'sys'); if (limit) { stopped = true; msg.disabled = true; $('send').disabled = true; $('mic').disabled = true; } busy = false; $('send').disabled = stopped; };
  const update = () => { $('turns').textContent = `Replik ${turns} av ${RP_MAX_TURNS}`; $('end').disabled = turns < 1 || stopped; };
  const reply = async (text) => {
    hist.push({ me: true, text }); bubble('Du', text, 'me'); turns++; update();
    const wait = bubble(R.role, '…'); busy = true; $('send').disabled = true;
    const last = turns >= RP_MAX_TURNS;
    const msgs = rpMessages(R, hist); if (last) msgs[msgs.length - 1].content += '\n(Det här är sista repliken i övningen – avsluta samtalet naturligt, i rollen.)';
    const r = await askAi({ messages: msgs });
    wait.remove();
    if (r.fail) { hist.pop(); turns--; update(); return lock(r.text, r.limit); }
    hist.push({ me: false, text: r.text }); bubble(R.role[0].toUpperCase() + R.role.slice(1), r.text);
    busy = false; $('send').disabled = false;
    if (last) coach();
  };
  const send = () => { if (busy || stopped) return; const t = msg.value.trim(); if (!t) { msg.focus(); return; } msg.value = ''; reply(t.slice(0, 280)); };
  $('send').addEventListener('click', send);
  msg.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
  $('end').addEventListener('click', () => { if (!busy) coach(); });
  // talking: the helper is loaded only when someone taps the microphone
  $('mic').addEventListener('click', async () => {
    if (busy || stopped) return; $('micnote').hidden = false;
    try {
      if (!window.ShipholmTalk) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = TALK_JS; s.onload = ok; s.onerror = no; document.head.append(s); });
      if (!rec) { rec = await window.ShipholmTalk.start({ maxSeconds: 20 }); $('mic').textContent = '■ Klar'; return; }
      $('mic').textContent = '🎤 Prata'; busy = true; const wait = bubble('Säljskolan', 'Lyssnar …', 'sys');
      const r = await rec.ask({ messages: rpMessages(R, hist, 2900, 10), voice: 'omni' }); rec = null; wait.remove(); busy = false;
      if (r.silent || !r.heard) return bubble('Säljskolan', 'Jag hörde inget – prova igen, eller skriv.', 'sys');
      hist.push({ me: true, text: r.heard }, { me: false, text: r.text }); bubble('Du', r.heard, 'me'); bubble(R.role[0].toUpperCase() + R.role.slice(1), r.text);
      turns++; update(); if (r.audio && P.sound) r.audio.play?.().catch(() => {});
      if (turns >= RP_MAX_TURNS) coach();
    } catch (e) {
      rec = null; busy = false; $('mic').textContent = '🎤 Prata';
      if (e?.status === 429) return lock('Dagens röstsamtal är slut – skriv i stället, eller prova i morgon.', false);
      bubble('Säljskolan', 'Mikrofonen gick inte att använda här. Skriv i stället – det fungerar lika bra.', 'sys');
    }
  });
  const coach = async () => {
    stopped = true; msg.disabled = true; $('send').disabled = true; $('mic').disabled = true; $('end').disabled = true;
    $('composer').hidden = true;
    const box = $('coach');
    box.innerHTML = `<div class="card"><h3>Coachen</h3><p class="fine" id="coachtext">Coachen läser samtalet …</p></div>`;
    const transcript = [`${R.role}: ${R.start}`, ...hist.map((m) => `${m.me ? 'Eleven' : R.role}: ${m.text.slice(0, 300)}`)].join('\n').slice(-3000);
    const r = hist.length ? await askAi({ input: `${COACH_BRIEF}\n\nSituation: ${R.you}\n\n${transcript}` }) : { fail: true, text: '' };
    const self = `<h3>Din egen check</h3><ul class="checks">${['Ställde jag minst en öppen fråga?', 'Gav jag ett riktigt skäl – som handlade om den andra?', 'Frågade jag tydligt, och var tyst efteråt?', 'Bekräftade jag invändningen i stället för att bråka?', 'Tog jag ett nej snyggt om det kom?'].map((q) => `<li>${esc(q)}</li>`).join('')}</ul>`;
    box.innerHTML = `<div class="card pop">${r.fail ? `<p class="fine">${esc(r.text || 'Ingen feedback från AI:n den här gången.')}</p>` : `<h3>Coachen</h3><p id="coachtext" style="white-space:pre-line">${esc(r.text)}</p><p class="fine">Feedbacken är skriven av en AI och kan ha fel.</p>`}
      ${self}<div class="row"><button class="primary" type="button" id="again">Nytt samtal</button><button class="secondary" type="button" id="others">Andra roller</button></div></div>`;
    on('#again', () => go('rp', i)); on('#others', () => go('roles'));
    if (turns) { round.done(Math.round(100 * Math.min(turns, RP_MAX_TURNS) / RP_MAX_TURNS)); addXp(5 + turns); }
    box.scrollIntoView({ block: 'start' });
  };
  cleanup = () => { stopped = true; try { rec?.cancel?.(); } catch { /* ignore */ } };
  return { parent: 'roles' };
};

// ---------- 6. Genomskåda tricket ----------
SCREENS.tricks = () => {
  render(`<h2>Genomskåda tricket</h2><p class="lead">Här är det någon annan som säljer – till dig. En telefonsäljare, ett gym, ett spel. Känn igen trycket och säg nej på ett bra sätt. (Några av knepen känner du kanske igen från middagsbordet …)</p>
    <div class="card"><h3>Knepen</h3>${TRICK_ORDER.map((k) => `<div class="tech bad"><b>${esc(TRICKS[k].name)}</b><span>${esc(TRICKS[k].text)}</span>${TRICKS[k].src ? `<span class="src">${SRC[TRICKS[k].src]}</span>` : ''}</div>`).join('')}</div>
    <div class="row"><button class="primary" type="button" id="start">Starta: sex fall</button></div>`);
  on('#start', () => trickRound());
};
function trickRound() {
  const wink = shuffle(TRICK_CASES.filter((c) => c.wink)).slice(0, 1);
  const cases = shuffle([...wink, ...shuffle(TRICK_CASES.filter((c) => !c.wink)).slice(0, 5)]);
  let n = 0; let spotted = 0; let saidNo = 0;
  round.start(6);
  const show = () => {
    const C = cases[n]; let miss = false;
    const names = shuffle([C.t, ...shuffle(TRICK_ORDER.filter((k) => k !== C.t)).slice(0, 3)]);
    render(`<p class="kicker">Fall ${n + 1} av 6${C.wink ? ' · Känner du igen den här från middagsbordet?' : ''}</p>
      <div class="card pop"><p class="big-line">${esc(C.s)}</p></div>
      <h3>Vilket knep är det?</h3><div class="choices" id="q1">${names.map((k) => `<button type="button" data-k="${k}">${esc(TRICKS[k].name)}</button>`).join('')}</div><div id="fb1" aria-live="polite"></div><div id="part2"></div>`);
    view.querySelectorAll('#q1 button').forEach((b) => b.addEventListener('click', () => {
      const box = $('q1'); if (box.dataset.done || b.classList.contains('wrong')) return; audio();
      if (b.dataset.k === C.t) {
        box.dataset.done = 1; b.classList.add('right'); b.prepend(h('<span class="mark">✓</span>')); sfx.ok(); if (!miss) spotted++;
        const T = TRICKS[C.t];
        $('fb1').innerHTML = `<div class="feedback ok"><b>${esc(T.name)}.</b><span>${esc(T.text)}</span>${T.src ? `<span class="fine">${SRC[T.src]}</span>` : ''}</div>`;
        part2();
      } else { miss = true; b.classList.add('wrong'); b.prepend(h('<span class="mark">✗</span>')); sfx.no(); sk('hint'); $('fb1').innerHTML = `<div class="feedback no">Nästan – titta på vad som pressar dig. Prova igen.</div>`; }
    }));
    const part2 = () => {
      let miss2 = false;
      $('part2').innerHTML = `<h3>${C.wink ? 'Vad är ett ärligare sätt?' : 'Bästa sättet att säga nej?'}</h3><div class="choices" id="q2">${shuffle(C.no.map((t, j) => [t, j])).map(([t, j]) => `<button type="button" data-j="${j}">${esc(t)}</button>`).join('')}</div><div id="fb2" aria-live="polite"></div>`;
      view.querySelectorAll('#q2 button').forEach((b) => b.addEventListener('click', () => {
        const box = $('q2'); if (box.dataset.done || b.classList.contains('wrong')) return; audio();
        if (b.dataset.j === '0') {
          box.dataset.done = 1; b.classList.add('right'); b.prepend(h('<span class="mark">✓</span>')); sfx.ok(); if (!miss2) saidNo++;
          $('fb2').innerHTML = `<div class="feedback ok"><b>Ja.</b><span>${esc(C.why)}</span></div><div class="row"><button class="primary" type="button" id="next">${n < 5 ? 'Nästa fall' : 'Se resultatet'}</button></div>`;
          on('#next', () => { n++; if (n < 6) show(); else end(); }); $('next').focus({ preventScroll: true });
        } else { miss2 = true; b.classList.add('wrong'); b.prepend(h('<span class="mark">✗</span>')); sfx.no(); sk('hint'); $('fb2').innerHTML = `<div class="feedback no">Det ger trycket det vill ha. Prova ett annat svar.</div>`; }
      }));
    };
  };
  const end = () => {
    const pct = Math.round(100 * (spotted + saidNo) / 12); round.done(pct); addXp(spotted * 2 + saidNo * 2);
    if (spotted + saidNo > P.tricksBest) { P.tricksBest = spotted + saidNo; save(); }
    if (spotted >= 5) badge('genom');
    const stars = pct >= 85 ? 3 : pct >= 60 ? 2 : 1; if (stars === 3) sfx.win();
    render(`<div class="card end pop"><p class="kicker">Genomskåda tricket</p><div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <h2>Bluffradar: ${spotted} av 6</h2><p>Du såg knepet direkt i ${spotted} fall och valde det bästa nejet direkt i ${saidNo}.</p>
      <div class="tech"><b>Så säger du nej till tryck</b><span>Bestäm aldrig i telefon eller vid dörren. Be om erbjudandet skriftligt. Sov på det. Fråga någon du litar på. Ett ”nej tack” behöver ingen förklaring.</span></div>
      <p class="fine">Mer om dina rättigheter som konsument: <a class="inline44" href="https://www.hallakonsument.se" target="_blank" rel="noopener">hallakonsument.se</a></p>
      <div class="row" style="width:100%"><button class="primary" type="button" id="again">Sex nya fall</button><button class="secondary" type="button" id="home">Start</button></div></div>`);
    on('#again', () => trickRound()); on('#home', () => go('home'));
  };
  show();
}

// ---------- 7. Min säljresa ----------
SCREENS.journey = () => {
  const i = levelOf(P.xp); const next = LEVELS[i + 1];
  const pct = next ? Math.round(100 * (P.xp - LEVELS[i][0]) / (next[0] - LEVELS[i][0])) : 100;
  render(`<h2>Min säljresa</h2>
    <div class="card"><p class="kicker">Nivå ${i + 1} av ${LEVELS.length}</p><h2>${LEVELS[i][1]}</h2>
      <div class="meter" role="progressbar" aria-label="Mot nästa nivå" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
      <p class="fine">${P.xp} poäng${next ? ` · ${next[0] - P.xp} kvar till ${next[1]}` : ' · högsta nivån!'}</p>
      <p class="fine">Nivåer: ${LEVELS.map((l) => l[1]).join(' → ')}</p></div>
    <div class="card"><h3>Märken</h3><div class="badges">${BADGES.map((b) => `<div class="badge${P.badges[b.id] ? ' on' : ''}"><span class="g" aria-hidden="true">${esc(b.glyph)}</span><div><b>${esc(b.name)}</b>${P.badges[b.id] ? '' : ' <span class="sr">(inte än)</span>'}<small>${esc(b.how)}</small></div></div>`).join('')}</div></div>
    <div class="card"><h3>Det du har gjort</h3><div class="stat">
      <div><b>${Object.keys(P.lessons).length}/${LESSONS.length}</b><small>lektioner</small></div>
      <div><b>${Object.values(P.scen).reduce((a, e) => a + e.length, 0)}</b><small>slut i situationer</small></div>
      <div><b>${P.streakBest}</b><small>bästa svit, kort</small></div>
      <div><b>${P.torgBest}</b><small>flest ja, torgdag</small></div>
      <div><b>${P.counts.q}</b><small>öppna frågor</small></div></div></div>
    <p class="fine">Allt sparas bara på den här enheten. <button class="ghost" type="button" id="reset">Börja om från noll</button></p>`);
  on('#reset', (b) => {
    if (b.dataset.sure) { const s = P.sound; P = fresh(); P.sound = s; save(); showLevel(); go('journey'); return; }
    b.dataset.sure = 1; b.textContent = 'Säker? Tryck igen för att radera allt';
  });
};

// ---------- 8. För lärare och vuxna, Källor ----------
SCREENS.teach = () => {
  render(`<h2>För lärare och vuxna</h2>
    <div class="card teach"><h3>Vad appen tränar</h3>
      <p>Att övertyga på ett schysst sätt: förstå vad den andra behöver, ge ett riktigt skäl, fråga tydligt, bemöta en invändning utan att bråka – och ta ett nej snyggt. Och omvänt: att känna igen tryck och fulknep när någon säljer till en själv.</p>
      <p>Inga fulknep lärs ut. Falsk brådska, bluff, att tjata efter två nej och att använda kompisar som påtryckning finns bara med som fallgropar – och i delen ”Genomskåda tricket”, för att kunna säga nej.</p>
      <h3>Läroplanen i klartext</h3>
      <ul><li><b>Svenska åk 7–9 (SV.7-9.2.1):</b> samtal – lyssna, ställa frågor, formulera och bemöta argument.</li>
      <li><b>Svenska åk 7–9 (SV.7-9.4.3):</b> anpassa språket till syfte och mottagare, och språkets betydelse för att påverka.</li>
      <li><b>Hem- och konsumentkunskap åk 7–9 (HKK.7-9.2.3):</b> skillnaden mellan saklig information och annan påverkan på köpbeslut.</li>
      <li><b>Hem- och konsumentkunskap åk 7–9 (HKK.7-9.2.2):</b> att teckna abonnemang – och vad som händer efter ”gratis”.</li>
      <li><b>Gymnasiet:</b> passar svenska (muntlig framställning, argumentation), samhällskunskap (konsumentmakt, privatekonomi) och entreprenörskap.</li></ul>
      <h3>Lektionsidéer</h3>
      <ul><li><b>Rollspel i par:</b> en elev väljer en situation, den andra spelar föräldern eller kunden med ett dolt behov på en lapp. Byt efter fem minuter.</li>
      <li><b>Torgdagen före den riktiga försäljningen:</b> spela en dag var, jämför antalet ja och lugna nej, och prata om vad som gjorde skillnad – innan klassen säljer på riktigt till klassresan.</li>
      <li><b>Genomskåda tillsammans:</b> visa ett fall på tavlan, låt klassen rösta på knepet och diskutera: var går gränsen mellan att övertyga och att lura?</li></ul>
      <h3>AI i rollspelet</h3>
      <p>Det eleven skriver skickas till en AI-tjänst (via Shipholm) för att få ett svar och sparas inte av appen. Eleven uppmanas att inte skriva namn eller annat om sig själv. Rollspelet kräver internet; allt annat fungerar utan.</p>
      <p><b>Gratis – ingen reklam, inga köp, inget konto.</b> Framsteg sparas bara på enheten.</p>
      <p><a href="https://www.skolappar.org/app/saljskolan">Mer om appen på Skolappar</a></p>
      <div class="row"><button class="secondary" type="button" id="src">Källor</button></div></div>`);
  on('#src', () => go('sources'));
};
SCREENS.sources = () => {
  render(`<h2>Källor</h2><p class="lead">Idéerna i appen bygger på de här böckerna och studierna. Allt är återberättat med egna ord, anpassat för unga – och utan de delar som handlar om press eller knep.</p>
    <div class="card"><ol class="src-list">${SOURCES.map((s) => `<li><b>${esc(s.a)}</b>, <i>${esc(s.t)}</i> (${s.y}), ${esc(s.p)}.<br><span class="fine">${esc(s.use)}</span></li>`).join('')}</ol>
    <p class="fine">Siffror och påståenden från böckerna återges som författarnas egna uppskattningar, inte som forskning. Vill du läsa mer finns böckerna på bibliotek.</p></div>`);
  return { parent: 'teach' };
};

// ---------- start ----------
showSound(); showLevel(); go('home');
