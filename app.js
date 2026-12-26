/* A lesson: Look (hear it), Find (who is jumping?), Say (what is the dog doing? and a silent wait). Nothing goes on by itself:
   the green arrow does. The star is for the parent: the child said it. */
const $ = id => document.getElementById(id);
const file = text => 'voice/' + text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.mp3';
const wait = ms => new Promise(ok => setTimeout(ok, ms));

const Voice = {
  ctx: null, sounds: {}, src: null, turn: null,
  make() {
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    try { navigator.audioSession.type = 'playback'; } catch (e) { /* before Safari 16.4: silent mode also silences the app */ }
  },
  load(text) {
    return this.sounds[text] ||= fetch(file(text)).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(data => new Promise((ok, no) => this.ctx.decodeAudioData(data, ok, no)))
      .catch(e => { delete this.sounds[text]; throw e; });
  },
  /* iPadOS lets sound begin only in a touch, and may leave it stuck after a sleep: then a new context helps. */
  async wake() {
    if (!this.ctx || this.ctx.state === 'running') return;
    this.ctx.resume().catch(() => {});
    for (let i = 0; i < 8 && this.ctx.state !== 'running'; i++) await wait(50);
    if (this.ctx.state === 'running') return;
    this.ctx.close().catch(() => {}); this.make(); this.ctx.resume().catch(() => {});
  },
  hush() { this.turn = null; try { this.src?.stop(); } catch (e) { /* ended */ } this.src = null; },
  /* Words one after another, a number is a pause; true when all was said, false when something else began. */
  async play(...list) {
    this.hush();
    const me = this.turn = {}, awake = this.wake();
    for (const t of list) {
      if (typeof t === 'number') await wait(t);
      else try {
        const sound = await this.load(t); await awake;
        if (this.turn !== me) return false;
        const src = this.src = this.ctx.createBufferSource();
        src.buffer = sound; src.connect(this.ctx.destination);
        await new Promise(ok => { src.onended = ok; src.start(); setTimeout(ok, sound.duration * 1000 + 400); });
      } catch (e) { await wait(900); }
      if (this.turn !== me) return false;
    }
    return true;
  },
};
try { Voice.make(); } catch (e) { console.warn('No sound here'); }

const line24 = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  home: line24('<path d="M4 11.500L12 4l8 7.500M6.500 10v9.500h11V10"/>'),
  next: line24('<path d="M4 12h15M13 5.500l6.500 6.500-6.500 6.500"/>'),
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12.500-7.500z" fill="currentColor" stroke="currentColor" stroke-width="2.500" stroke-linejoin="round"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.500" y="5.500" width="13" height="13" rx="2.500" fill="currentColor"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.700 5.800 6.300.800-4.600 4.300 1.200 6.300L12 17.100l-5.600 3.100 1.200-6.300L3 9.600l6.300-.800z" fill="#ffd23f" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round"/></svg>',
  look: line24('<path d="M2.500 12Q12 1.500 21.500 12Q12 22.500 2.500 12z"/><circle cx="12" cy="12" r="3" fill="currentColor"/>'),
  find: line24('<path d="M9.500 13V5a1.800 1.800 0 013.600 0v6l5 1.200Q20 12.800 19.700 15l-.700 5.500h-8.500L6 15q1.500-2.500 3.500 0"/>'),
  say: line24('<path d="M4 4.500h16v11h-8.500L7 20v-4.500H4z"/>'),
  speaker: line24('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9q2 3 0 6M18.500 6.500q4 5.500 0 11"/>'),
};
const STEPS = ['look', 'find', 'say'], TITLE = { look: 'Look', find: 'Find', say: 'Say' };

const store = { lesson: 0, said: {} };
try { Object.assign(store, JSON.parse(localStorage.getItem('who') || '{}')); } catch (e) { /* first time */ }
const save = () => { try { localStorage.setItem('who', JSON.stringify(store)); } catch (e) { /* private mode */ } };
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-'); };

const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let plan, step, at_, now, screen = null;      // screen: a new object for each screen, so that a late voice does not touch the next one

function show(name) { Voice.hush(); document.body.classList.remove('ready', 'listening'); document.body.dataset.at = name; screen = {}; return screen; }

function start() {
  show('start');
  const all = Object.values(store.said).reduce((a, b) => a + b, 0);
  $('stage').innerHTML = `<div id="cover">${scene('dog-jump').draw()}</div><h1>Who?</h1><button class="big go" data-do="begin" aria-label="Play">${ICON.play}</button>`
    + `<p>${all ? `Said it: ${store.said[today()] || 0} today, ${all} in all` : ''}</p>`;
}
function begin() {
  plan = lesson(store.lesson); plan.find = mix(plan.find); plan.say = mix(plan.say);
  for (const id of new Set([...plan.look, ...plan.find, ...plan.say])) { const s = scene(id); for (const t of [s.phrase, s.full, s.ask, s.find, s.name, s.act]) Voice.ctx && Voice.load(t).catch(() => {}); }
  open('look', 0);
}
function open(to, i) {
  step = to; at_ = i; now = scene(plan[step][i]);
  const me = show(step);
  $('steps').innerHTML = STEPS.map(s => `<button data-step="${s}" aria-label="${TITLE[s]}" ${s === step ? 'aria-current="step"' : ''}>${ICON[s]}<i>${plan[s].map((_, k) => `<b class="${STEPS.indexOf(s) < STEPS.indexOf(step) || (s === step && k <= i) ? 'full' : ''}"></b>`).join('')}</i></button>`).join('');
  ({ look, find, say })[step](me);
}
const ready = me => { if (screen === me && STEPS.includes(document.body.dataset.at)) document.body.classList.add('ready'); };
const chips = () => `<div class="strip"><button class="chip" data-say="name">${svg(HEROES[now.who].icon, 100, 100)}<span>${now.name}</span></button><button class="chip act" data-say="act"><span>${now.act.toLowerCase()}</span></button></div>`;
const big = () => `<button class="picture" data-do="again" aria-label="${now.full}">${now.draw()}</button>`;

/* "Dog jumping", each half lights up as it is said; then the whole sentence, one step more. */
async function model(me, ...first) {
  document.body.classList.remove('listening');
  const [a, b] = document.querySelectorAll('.chip'), lit = [];
  if (first.length && !await Voice.play(...first)) return;
  if (screen !== me) return;
  const len = Voice.ctx ? await Voice.load(now.phrase).then(s => s.duration * 1000).catch(() => 1000) : 1000;
  if (screen !== me) return;
  a.classList.add('lit'); b.classList.remove('lit');
  lit.push(setTimeout(() => { a.classList.remove('lit'); b.classList.add('lit'); }, Math.min(len * .42, 480)), setTimeout(() => b.classList.remove('lit'), len + 200));
  await Voice.play(now.phrase, 800, now.full);
  ready(me);
}
function look(me) { $('stage').innerHTML = big() + chips(); model(me, 500); }

function find(me) {
  const others = plan.find.filter(x => x !== now.id && !/-(go|stop)$/.test(x));
  const wrong = /-(go|stop)$/.test(now.id) ? (now.who === 'car' ? 'train' : 'car') + '-' + (now.verb === 'go' ? 'stop' : 'go') : others[Math.floor(Math.random() * others.length)];
  $('stage').innerHTML = `<button class="strip ask" data-do="ask"><span>${now.find}</span>${ICON.speaker}</button><div class="pair">`
    + mix([now.id, wrong]).map(id => `<button class="picture" data-pick="${id}">${scene(id).draw()}<span></span></button>`).join('') + '</div>';
  Voice.play(400, now.find);
}
async function pick(b) {
  const me = screen, s = scene(b.dataset.pick), done = document.body.classList.contains('ready');
  b.querySelector('span').textContent = s.phrase;
  if (done || document.querySelector('.found')) { Voice.play(s.phrase); return; }
  if (s.id === now.id) {
    b.classList.remove('glow'); b.classList.add('found');
    await Voice.play('Yes!', 150, s.phrase, 700, s.full); ready(me);
  } else {      // never "no": it says what this one does, asks again, and the right one glows
    document.querySelector(`[data-pick="${now.id}"]`).classList.add('glow');
    Voice.play(s.phrase, 700, now.find);
  }
}

let answered;
async function say(me) {
  answered = false;
  $('stage').innerHTML = big() + `<div class="strip"><button class="ask" data-do="ask"><span>${now.ask}</span>${ICON.speaker}</button><button id="star" data-do="star" aria-label="The child said it">${ICON.star}</button></div>`;
  question(me);
}
async function question(me) {
  document.body.classList.remove('listening');
  if (!await Voice.play(400, now.ask)) return;
  if (screen !== me || answered) return;
  document.body.classList.add('listening');
  if (await Voice.play(6000) && screen === me && !answered) answer(me);
}
function answer(me, ...first) {
  answered = true;
  const star = $('star'); document.querySelector('.strip').outerHTML = chips(); document.querySelector('.strip').append(star);
  model(me, ...first);
}
function star() {
  const b = $('star'); if (b.disabled) return;
  b.disabled = true; store.said[today()] = (store.said[today()] || 0) + 1; save();
  if (answered) Voice.play('Yes!', 150, now.phrase, 700, now.full).then(() => ready(screen)); else answer(screen, 'Yes!', 150);
}

function next() {
  if (at_ + 1 < plan[step].length) return open(step, at_ + 1);
  const s = STEPS[STEPS.indexOf(step) + 1];
  if (s) return open(s, 0);
  store.lesson = (store.lesson + 1) % (ACTS.length * 2); save();
  show('more');
  $('stage').innerHTML = `<button class="big go" data-do="begin">${ICON.play}<span>Play more</span></button><button class="big halt" data-do="bye">${ICON.stop}<span>Stop</span></button>`;
  Voice.play('Great job');
}
const DO = {
  begin: () => { begin(); }, next, star, home: start, ask: () => { if (step === 'say') question(screen); else Voice.play(now.find); },
  bye: () => { start(); Voice.play('All done'); },
  again: () => { if (step === 'say' && !answered) answer(screen); else model(screen); },
};

/* A touch counts when the finger goes up, even if it slid a little: small hands press long and move. */
const down = new Map();
function act(b) {
  lastTouch = Date.now(); const d = b.dataset;
  if (b.disabled) return;
  if (d.do) DO[d.do](); else if (d.pick) pick(b); else if (d.say) { Voice.play(now[d.say]).then(() => ready(screen)); } else if (d.step) open(d.step, 0);
}
addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b && !e.button) { down.set(e.pointerId, b); b.classList.add('held'); } });
addEventListener('pointerup', e => {
  const b = down.get(e.pointerId); down.delete(e.pointerId); b?.classList.remove('held');
  if (b?.isConnected && document.elementFromPoint(e.clientX, e.clientY)?.closest('button') === b) act(b);
});
addEventListener('pointercancel', e => { down.get(e.pointerId)?.classList.remove('held'); down.delete(e.pointerId); });
addEventListener('click', e => { const b = e.target.closest('button'); if (b && !e.detail) act(b); });      // keyboard and VoiceOver
addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('visibilitychange', () => { if (document.hidden) { Voice.hush(); document.body.classList.remove('listening'); if (['look', 'say'].includes(document.body.dataset.at)) ready(screen); } });

$('home').innerHTML = ICON.home; $('next').innerHTML = ICON.next;
start();
if (location.hash === '#all') $('stage').innerHTML = `<div id="all">${ALL.map(id => `<div>${scene(id).draw()}${scene(id).phrase}</div>`).join('')}</div>`;      // every scene, to look them over
