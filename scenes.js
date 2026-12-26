/* Who does what: every hero with every verb. A scene is 'dog-jump'. Its phrase: "Dog jumping", its sentence: "The dog is jumping". */
const DOG = '#c98b52', DOG2 = '#a86f3c', MUZZLE = '#fbe3c6';

const dogHead = (x, y, turn = 0, { shut, tongue } = {}) => `<g transform="translate(${x} ${y}) rotate(${turn})">` + oval(0, 0, 25, 24, DOG)
  + (tongue ? G('s-tongue', shape('M20 16Q20 40 28 40Q36 38 33 14z', '#ff7a8a')) : '') + oval(23, 8, 18, 12, MUZZLE) + oval(38, 2, 6, 5, INK)
  + line('M26 14Q33 16 38 11', INK, 3.5) + (shut ? line('M3-4Q8 2 14-4', INK, 3.5) : oval(8, -5, 3.8, 4.6, INK, 'stroke="none"'))
  + shape('M-6-21C-32-22-36 12-22 20C-10 20-6 0-6-21z', DOG2) + '</g>';
const BODY = 'M-46-6C-48-30-20-28 6-27C30-32 50-24 48-4C46 18 28 22 4 20C-24 24-46 20-46-6z';
const paw = (d, c) => { const [x, y] = d.match(/-?[\d.]+/g).slice(-2).map(Number); return limb(d, c, 13) + oval(x + 4, y + 3, 11, 6, MUZZLE); };
const STAND = ['M-22 12L-20 50', 'M22 12L22 50', 'M-34 10L-36 52', 'M34 10L36 52'], GALLOP = ['M-24 10L-44 40', 'M26 10L50 34', 'M-34 8L-62 32', 'M36 8L64 26'];
const dog = (x, y, s, { legs = STAND, at: [hx, hy, turn] = [52, -40, 0], tail = 'M-44-12Q-64-20-64-44', nod = '', ...face } = {}) => at(x, y, s,
  G('s-tail', limb(tail, DOG, 9)) + legs.map((d, i) => G('s-paw' + i, paw(d, i < 2 ? DOG2 : DOG))).join('') + shape(BODY, DOG)
  + G(nod, limb(`M32-6L${hx - 6} ${hy + 8}`, DOG, 26) + `<path d="${BODY}" fill="${DOG}" stroke="none" transform="scale(.94)"/>`
    + line(`M${hx - 18} ${hy + 12}L${hx + 2} ${hy + 24}`, '#ef3e36', 8) + dogHead(hx, hy, turn, face)));
const sittingDog = (x, y, s, face = {}, extra = '') => at(x, y, s, G('s-tail', limb('M-30 46Q-58 52-64 28', DOG, 9)) + shape('M-36 54C-46 8-10-30 14-38C36-34 40 10 34 54z', DOG)
  + oval(-12, 38, 26, 19, DOG) + paw('M24 4L26 50', DOG) + oval(-2, 54, 15, 6, MUZZLE) + line('M4-28L36-22', '#ef3e36', 8) + dogHead(20, -54, 0, face) + extra);

/* 320 x 240, the ground at y = 214 */
const inside = `<path d="M0 0H320V240H0z" fill="#fff4df" stroke="none"/><path d="M0 192H320V240H0z" fill="#ecd0a4" stroke="none"/>`;
const outside = `<path d="M0 0H320V240H0z" fill="#d4f0ff" stroke="none"/><path d="M0 186H320V240H0z" fill="#93dc82" stroke="none"/>`;
const tree = x => box(x - 6, 120, 12, 68, 3, '#8a5230') + oval(x, 100, 25, 32, '#2f9e44');
const moving = G('s-scroll', [30, 190, 350, 510, 670].map(tree).join('')) + G('s-scroll near', [0, 80, 160, 240, 320, 400, 480, 560].map(x => line(`M${x} 230h26`, '#5fb84f', 6)).join(''));
const shadow = G('s-shadow', oval(160, 218, 56, 9, '#5fb84f', 'stroke="none"'));
const zzz = (x, y) => G('s-zzz', at(x, y, 1, line('M0 26H16L0 44H16M26-4H46L26 18H46', '#4263eb', 6)));
const night = box(226, 20, 66, 66, 6, '#364fc7') + shape('M262 34A19 19 0 10280 62A22 22 0 01262 34z', '#ffd23f');
const bowl = (x, y, c, food) => food + shape(`M${x - 32} ${y}H${x + 32}Q${x + 28} ${y + 24} ${x + 16} ${y + 24}H${x - 16}Q${x - 28} ${y + 24} ${x - 32} ${y}z`, c);

const bath = `<path d="M0 0H320V240H0z" fill="#e3fafc" stroke="none"/><path d="M0 64H320M0 128H320M64 0V200M128 0V200M192 0V200M256 0V200" stroke="#c5eff3" stroke-width="3"/><path d="M0 196H320V240H0z" fill="#a5d8e6" stroke="none"/>`;
const foam = (x, y, s = 1) => at(x, y, s, [[-16, 4, 11], [16, 4, 11], [0, 5, 12], [-8, -7, 11], [9, -8, 11]].map(([a, b, c]) => oval(a, b, c, c, '#fff', 'stroke-width="3.5"')).join(''));
const shower = x => line(`M288 200V12H${x}`, INK, 12) + line(`M288 200V12H${x}`, '#ced4da', 5) + shape(`M${x - 16} 12H${x + 16}L${x + 32} 30H${x - 32}z`, '#ced4da');
const rain = (x, to) => G('s-rain', line([-52, -27, 27, 52].map(d => [44, 74, 104].filter(y => y < to).map(y => `M${x + d} ${y}v12`).join('')).join(''), '#339af0', 6));

const sneaker = (x, y, s) => at(x, y, s, shape('M-17-16H9Q14 0 32 4Q46 8 45 22H-17z', '#e64980') + box(-20, 18, 68, 10, 5, '#fff') + line('M12-4L20-10M20 1L27-6', '#fff', 4));

const LOOK = { boy: { cut: 'boy' }, dad: { cut: 'dad', hair: '#4a3527', shirt: '#2f9e44', pants: '#7a5c3e' } };
const tall = { boy: 1.06, dad: 1.3 };
const stand = (who, x, more, s = tall[who]) => person(x, 212 - 126 * s, s, { ...LOOK[who], ...more });
const PEOPLE = {
  run: who => outside + moving + line('M46 110H78M36 140H72M50 170H78', '#fff', 6) + G('s-bob', stand(who, 170, { legs: ['M-8 84L-26 112', 'M8 84L26 112'], arms: ['M-18 46L-36 60L-28 74', 'M18 46L36 62L48 48'], mouth: 'open' })),
  jump: who => outside + shadow + G('s-jump', stand(who, 160, { arms: ['M-18 46L-44 16', 'M18 46L44 16'], legs: ['M-10 84L-28 94L-20 112', 'M10 84L28 94L20 112'], mouth: 'open' }, who === 'dad' ? 1.12 : .96)),
  eat: who => {
    const s = tall[who], y = who === 'dad' ? 62 : 78, my = y + 16 * s, e = my + 54;
    return inside + person(160, y, s, { ...LOOK[who], mouth: 'open', arms: ['M-18 46L-38 78', `M18 46L${(46 / s).toFixed(1)} ${((e - y) / s).toFixed(1)}`], over: true })
      + box(30, 168, 260, 80, 6, '#74c0fc') + bowl(138, 148, '#fff', oval(138, 147, 30, 9, '#ffb84d'))
      + `<g class="s-spoon" style="transform-origin:206px ${e}px">` + limb(`M206 ${e}L190 ${my + 26}`, SKIN, 13) + line(`M192 ${my + 28}L172 ${my + 6}`, INK, 10) + line(`M192 ${my + 28}L172 ${my + 6}`, '#dee2e6', 4) + oval(168, my + 1, 11, 8, '#ffb84d') + '</g>';
  },
  drink: who => {
    const s = who === 'dad' ? 1.72 : 1.5, y = 84, my = y + 15 * s, t = my + 20;
    const arm = k => limb(`M${160 + k * 19 * s} ${y + 45 * s}L${160 + k * 40 * s} ${y + 66 * s}L${160 + k * 25} ${t + 50}`, SKIN, 17, LOOK[who].shirt || SHIRT);
    return inside + person(160, y, s, { ...LOOK[who], mouth: 'o', arms: [] }) + line(`M166 ${t + 12}L160 ${my + 3}`, '#fff', 11) + line(`M166 ${t + 12}L160 ${my + 3}`, '#ef3e36', 6)
      + shape(`M132 ${t}H188L182 ${t + 64}H138z`, '#fff') + `<g class="s-level" style="transform-origin:160px ${t + 62}px">` + shape(`M135 ${t + 14}H185L180 ${t + 61}H140z`, '#ff9f1c', 'stroke="none"') + '</g>'
      + shape(`M132 ${t}H188L182 ${t + 64}H138z`, 'none') + arm(-1) + arm(1);
  },
  sleep: who => {
    const s = who === 'dad' ? 1.3 : 1.08;
    return inside + night + at(18, 212 - 190 * s, s, box(8, 78, 16, 112, 6, '#a9683a') + box(176, 122, 16, 68, 6, '#a9683a') + box(16, 146, 168, 28, 6, '#fff') + box(24, 116, 66, 34, 14, '#e7f5ff')
      + `<g transform="rotate(-14 64 108)">${head(64, 106, .95, { ...LOOK[who], eyes: 'shut' })}</g>` + G('s-breathe', shape('M82 164Q74 124 104 118Q150 104 180 134V164z', '#748ffc'))) + zzz(150, who === 'dad' ? 34 : 60);
  },
  play: who => {
    const s = tall[who];
    return inside + block(232, 130, '#51cf66') + block(214, 164, '#ffd23f') + block(250, 164, '#4dabf7')
      + person(98, 206 - 112 * s, s, { ...LOOK[who], legs: ['M-10 82L-40 92L-20 108', 'M10 82L40 92L20 108'], arms: ['M-18 46L-36 72', `M18 46L${who === 'dad' ? '56 76' : '62 78'}`], over: true })
      + line('M120 226H312', '#8a5230', 5) + G('s-toy', at(152, 178, .5, ENGINE));
  },
  shower: who => {      // behind a curtain, only the head is seen
    const s = who === 'dad' ? 1.42 : 1.2, y = 106;
    return bath + shower(160) + head(160, y, s, { ...LOOK[who], eyes: 'shut' }) + foam(160, y - 31 * s, s) + G('s-rub', limb(`M${160 + 46 * s} 170L${160 + 47 * s} ${y + 6}L${160 + 24 * s} ${y - 27 * s}`, SKIN, 15))
      + rain(160, 120) + shape('M48 146H272V244H48z', '#ffd43b') + line('M84 148V240M122 148V240M160 148V240M198 148V240M236 148V240', '#f59f00', 4) + line('M36 146H284', INK, 9);
  },
  wash: who => {
    const s = who === 'dad' ? 1.6 : 1.4, y = 84, arm = k => limb(`M${160 + k * 19 * s} ${y + 46 * s}L${160 + k * 46 * s} ${y + 50 * s}L${160 + k * 24 * s} ${y + 16 * s}`, SKIN, 17, LOOK[who].shirt || SHIRT);
    return bath + person(160, y, s, { ...LOOK[who], eyes: 'shut', arms: [] }) + foam(160 - 19 * s, y + 13 * s, .55 * s) + foam(160 + 19 * s, y + 13 * s, .55 * s) + G('s-rub', arm(-1) + arm(1))
      + G('s-drops', line(`M${160 - 42 * s} ${y - 6}l-9-8M${160 + 42 * s} ${y - 6}l9-8M${160 - 44 * s} ${y + 18}h-11M${160 + 44 * s} ${y + 18}h11`, '#339af0', 7))
      + line('M250 206V178Q250 164 236 164H224V172', INK, 15) + line('M250 206V178Q250 164 236 164H224V172', '#ced4da', 7) + line('M224 180V204', '#339af0', 8) + shape('M58 202H266Q260 246 220 246H104Q64 246 58 202z', '#fff');
  },
  shoes: who => {
    const s = who === 'dad' ? 1.16 : .98, x = 112, y = 208 - 120 * s, fx = x + 62 * s, fy = y + 86 * s;
    return inside + box(54, y + 86 * s, 124, 212 - y - 86 * s, 6, '#a9683a') + person(x, y, s, { ...LOOK[who], legs: [SIT[0]], arms: [] }) + sneaker(x - 18 * s, y + 112 * s, .62 * s)
      + limb(`M${x + 10 * s} ${y + 82 * s}L${x + 42 * s} ${y + 70 * s}L${fx} ${fy}`, LOOK[who].pants || PANTS, 15 * s) + limb(`M${fx} ${fy + 2}L${fx + 14 * s} ${fy + 12 * s}`, '#fff', 14 * s)
      + G('s-shoe', sneaker(fx + 2, fy + 4, 1.15 * s)) + G('s-reach', limb(`M${x + 14 * s} ${y + 45 * s}L${x + 52 * s} ${y + 54 * s}L${fx + 14 * s} ${fy - 8}`, SKIN, 12 * s, LOOK[who].shirt || SHIRT));
  },
  sit: who => {
    const s = who === 'dad' ? 1.14 : .94;
    return inside + at(38, -10, 1.22, couch(8, 184) + G('s-sit', person(100, 142 - 84 * s, s, { ...LOOK[who], legs: SIT, arms: ['M-18 46L-30 66L-14 82', 'M18 46L30 66L14 82'], over: true })));
  },
};
const ANIMAL = {
  run: () => outside + moving + line('M22 120H52M14 146H44M26 172H52', '#fff', 6) + G('s-bob', dog(156, 146, 1.24, { legs: GALLOP, tail: 'M-44-12Q-66-18-76-34', tongue: true })),
  jump: () => outside + shadow + G('s-jump', `<g transform="rotate(-10 156 146)">${dog(156, 142, 1.24, { legs: GALLOP })}</g>`),
  eat: () => inside + bowl(262, 188, '#ef3e36', shape('M234 188Q240 172 262 170Q284 172 290 188z', '#8d5a34')) + dog(128, 146, 1.24, { at: [66, 2, 22], nod: 's-nod' }),
  drink: () => inside + bowl(262, 188, '#fff', oval(262, 187, 30, 9, '#4dabf7')) + G('s-drops', line('M240 168l-6-10M284 170l6-12M262 160v-10', '#4dabf7', 7)) + dog(128, 146, 1.24, { at: [64, -4, 22], nod: 's-lap', tongue: true }),
  sleep: () => inside + night + oval(158, 204, 132, 24, '#748ffc') + G('s-breathe', dog(140, 164, 1.24, { legs: ['M-20 16L6 22', 'M20 14L66 24'], at: [58, 0, 8], tail: 'M-42 6Q-70 14-54 28', shut: true })) + zzz(168, 58),
  play: () => outside + dog(120, 146, 1.24, { legs: ['M-22 12L-20 50', 'M22 12L50 36', 'M-34 10L-36 52', 'M34 10L64 26'], tongue: true }) + G('s-ball', oval(268, 194, 22, 22, '#ffd23f') + line('M248 188Q268 200 288 188M262 173Q276 194 266 215', '#ef3e36', 5)),
  shower: () => bath + shower(150) + dog(140, 134, 1.2, { shut: true }) + foam(112, 104, 1.1) + foam(152, 104, 1.1) + foam(192, 58, .8) + rain(150, 80)
    + shape('M34 164H270Q266 226 236 226H68Q38 226 34 164z', '#fff') + line('M26 164H278', INK, 9) + foam(66, 158, .9) + foam(236, 158, .9),
  wash: () => bath + oval(150, 214, 100, 12, '#4fd1c5') + bowl(268, 188, '#4dabf7', foam(268, 182, 1.2))
    + sittingDog(150, 140, 1.24, { shut: true }, foam(36, -40, .75) + G('s-rub', paw('M26 8L58-6L46-32', DOG))) + G('s-drops', line('M226 58l9-9M232 80h12M178 34v-11', '#339af0', 7)),
  shoes: () => inside + oval(140, 214, 100, 12, '#4fd1c5') + sittingDog(134, 140, 1.24, {}, sneaker(26, 40, .62) + limb('M26 6L62 4', DOG, 13) + G('s-shoe', sneaker(64, -2, .8))),
  sit: () => inside + oval(156, 214, 100, 12, '#4fd1c5') + G('s-sit', sittingDog(156, 140, 1.24)),
};

const wheel = (x, y, r, c) => `<g class="s-wheel" style="transform-origin:${x}px ${y}px">` + oval(x, y, r, r, c) + line(`M${x - r + 3} ${y}H${x + r - 3}M${x} ${y - r + 3}V${y + r - 3}`, '#dee2e6', 4) + '</g>';
const ENGINE = box(4, 22, 48, 64, 6, '#2f80ed') + box(15, 32, 26, 22, 4, '#d4f0ff') + shape('M76 46V26H69L72 14H97L100 26H93V46z', '#495057') + box(48, 44, 60, 42, 14, '#ef3e36') + oval(108, 62, 6, 9, '#ffd23f')
  + shape('M104 76L124 98H92z', '#ffd23f') + wheel(18, 92, 13, '#343a40') + wheel(48, 92, 13, '#343a40') + wheel(80, 92, 13, '#343a40');
const train = at(4, 0, 1, box(-84, 38, 78, 48, 8, '#ffd23f') + box(-74, 48, 24, 20, 4, '#d4f0ff') + box(-42, 48, 24, 20, 4, '#d4f0ff') + line('M-6 80H6', INK, 7) + wheel(-66, 92, 13, '#343a40') + wheel(-24, 92, 13, '#343a40') + ENGINE);
const car = shape('M-76 84V54Q-74 42-58 40L-36 12Q-32 6-22 6H26Q36 6 42 14L62 40L88 46Q100 50 100 64V84z', '#ef3e36') + shape('M-34 40L-20 18H0V40zM12 40V18H26Q30 18 34 24L44 40z', '#d4f0ff') + box(88, 54, 14, 14, 5, '#ffd23f') + box(-80, 56, 10, 14, 4, '#ffb3b3')
  + wheel(-40, 86, 19, '#343a40') + wheel(58, 86, 19, '#343a40');
const smoke = G('s-smoke', oval(0, 0, 12, 10, '#fff')) + G('s-smoke late', oval(0, 0, 12, 10, '#fff'));
const lightPole = red => box(291, 104, 8, 112, 2, '#495057') + box(278, 40, 34, 70, 10, '#343a40') + oval(295, 59, 11, 11, red ? '#ff3b30' : '#5c4040', red ? 'class="s-lamp"' : '') + oval(295, 91, 11, 11, red ? '#40543f' : '#40e060', red ? '' : 'class="s-lamp"');
const rail = line('M0 218H320', '#8a5230', 7), road = `<path d="M0 200H320V240H0z" fill="#868e96" stroke="none"/>` + line('M10 230h30M80 230h30M150 230h30M220 230h30M290 230h30', '#fff', 5);
const machine = (art, ground, dx, y, smoky) => ({
  go: () => outside + moving + ground + G('s-go', at(dx, y, 1.12, art)) + (smoky ? at(dx + 100, y, 1, smoke) : ''),
  stop: () => outside + tree(36) + tree(214) + ground + lightPole(true) + G('s-stop', at(dx - 10, y, 1.12, art)),
});

const HEROES = {
  dog: { name: 'Dog', the: 'the dog', icon: at(44, 52, 1.35, dogHead(0, 0)), acts: ANIMAL },
  boy: { name: 'Boy', the: 'the boy', icon: head(50, 54, 1.25, LOOK.boy), acts: PEOPLE },
  dad: { name: 'Dad', the: 'Dad', icon: head(50, 50, 1.25, LOOK.dad), acts: PEOPLE },
  train: { name: 'Train', the: 'the train', icon: at(8, 14, .72, ENGINE), acts: machine(train, rail, 140, 96, true) },
  car: { name: 'Car', the: 'the car', icon: at(44, 26, .5, car), acts: machine(car, road, 140, 96) },
};
const VERBS = { jump: 'jumping', eat: 'eating', run: 'running', sleep: 'sleeping', play: 'playing', drink: 'drinking', sit: 'sitting', shower: 'taking a shower', wash: 'washing his face', shoes: 'putting on shoes', go: 'going', stop: 'stopping' };

const svg = (art, w = 320, h = 240, cls = '') => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art}</svg>`;
const up = t => t[0].toUpperCase() + t.slice(1);
const scene = id => {
  const [who, verb] = id.split('-'), h = HEROES[who], v = VERBS[verb], machine = verb === 'go' || verb === 'stop';
  return { id, who, verb, name: h.name, act: up(v), phrase: `${h.name} ${v}`, full: `${up(h.the)} is ${v}`, ask: `What is ${h.the} doing?`, find: `${machine ? 'What' : 'Who'} is ${v}?`, draw: () => svg(h.acts[verb](who), 320, 240, 'scene') };
};
const LIVING = ['dog', 'boy', 'dad'], ACTS = ['jump', 'wash', 'eat', 'shoes', 'sleep', 'shower', 'play', 'drink', 'sit', 'run'];
const ALL = [...LIVING.flatMap(w => ACTS.map(v => w + '-' + v)), 'train-go', 'train-stop', 'car-go', 'car-stop'];

/* One lesson has three verbs of living heroes. Look, find and say show the same verbs, each time with another hero, so the child
   meets the verb itself and not one picture of it (matrix training). In 10 lessons every verb comes three times;
   in this order of ACTS shower and wash never meet in one lesson: they look alike. */
const lesson = n => {
  const verbs = [0, 1, 3].map(k => ACTS[(n + k) % ACTS.length]), turn = t => verbs.map((v, i) => LIVING[(i + t + n) % 3] + '-' + v);
  const [a, b, c] = n % 2 ? ['car-stop', 'train-stop', 'car-go'] : ['train-go', 'car-go', 'train-stop'];
  return { look: [...turn(0), a], find: [...turn(1), b], say: [...turn(2), c] };
};
