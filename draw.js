/* Drawing helpers and people, the same as in talk-app/app/cards.js: Dad and the boy must look alike in both apps. */
const INK = '#22223b', SKIN = '#ffd2ad', SHIRT = '#ef3e36', PANTS = '#3b5bdb', HAIR = '#8a5230';

const G = (cls, s) => `<g class="${cls}">${s}</g>`;
const at = (x, y, s, art) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
const shape = (d, c, more = '') => `<path d="${d}" fill="${c}" ${more}/>`;
const oval = (x, y, rx, ry, c, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${more}/>`;
const box = (x, y, w, h, r, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const line = (d, c = INK, w = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const limb = (d, c, w = 14, sleeve) => line(d, INK, w + 8) + line(d, c, w)
  + (sleeve ? `<path d="${d}" fill="none" stroke="${sleeve}" stroke-width="${w}" pathLength="100" stroke-dasharray="40 100" stroke-linecap="butt"/>` : '');
const leg = (d, c) => { const [x, y] = d.match(/-?[\d.]+/g).slice(-2).map(Number); return limb(d, c) + oval(x + Math.sign(x) * 3, y + 4, 12, 7, '#fff'); };

const MOUTH = {
  smile: line('M-10 11Q0 22 10 11', INK, 4),
  o: oval(0, 15, 5, 5, '#8c1c2b'),
  open: oval(0, 15, 9, 8, '#8c1c2b'),
  scream: oval(0, 14, 13, 14, '#8c1c2b') + shape('M-9 22Q0 14 9 22Q0 30-9 22z', '#ff7a8a', 'stroke="none"'),
  sad: line('M-10 19Q0 8 10 19', INK, 4),
};
const EYES = {
  open: oval(-11, 1, 3.6, 4.4, INK, 'stroke="none"') + oval(11, 1, 3.6, 4.4, INK, 'stroke="none"'),
  shut: line('M-17 1Q-11 7-5 1M5 1Q11 7 17 1', INK, 3.5),
  tight: line('M-17-5L-7 0L-17 5M17-5L7 0L17 5', INK, 3.5),
};
const CUT = {
  boy: c => shape('M-31 0C-38-44 38-44 31 0C25-14 14-17 4-15C-8-13-22-14-31 0z', c),
  dad: c => `<g fill="${c}" stroke="none"><path d="M-28-9C-24-36 24-36 28-9C22-19 12-21 0-21S-22-19-28-9z" opacity=".18"/><path d="M-30 5C-32-14-26-23-16-26C-21-18-23-10-25-1Q-27 5-30 5zM30 5C32-14 26-23 16-26C21-18 23-10 25-1Q27 5 30 5z" opacity=".75"/></g>`
    + line('M-17-9Q-11-13-6-10M6-10Q11-13 17-9', c, 4),      // cropped very short, thin in the middle, more at the sides, no beard
  mom: c => shape('M-31 2C-36-42 36-42 31 2C26-12 12-20 0-24C-10-16-24-12-31 2z', c),
};
const head = (x, y, s = 1, { eyes = 'open', mouth = 'smile', cut = 'boy', hair = HAIR } = {}) => at(x, y, s,
  (cut === 'mom' ? shape('M-33-6C-40 40-34 44-20 40H20C34 44 40 40 33-6z', hair) : '')
  + oval(-30, 3, 6, 7, SKIN) + oval(30, 3, 6, 7, SKIN) + oval(0, 0, 30, 30, SKIN) + CUT[cut](hair)
  + oval(-19, 11, 5, 3.5, '#ff9d8a', 'stroke="none" opacity=".7"') + oval(19, 11, 5, 3.5, '#ff9d8a', 'stroke="none" opacity=".7"')
  + EYES[eyes] + MOUTH[mouth]);

/* A whole person; 0, 0 is the middle of the head, the feet are at y = 124. */
const person = (x, y, s, { arms = ['M-18 46L-34 78', 'M18 46L34 78'], legs = ['M-10 84L-12 118', 'M10 84L12 118'], shirt = SHIRT, pants = PANTS, over = false, ...face } = {}) => {
  const a = arms.map((d, i) => G('a-arm' + i, limb(d, SKIN, 11, shirt))).join('');
  return at(x, y, s, legs.map((d, i) => G('a-leg' + i, leg(d, pants))).join('') + (over ? '' : a)
    + shape('M-20 36Q0 28 20 36L22 86Q0 92-22 86z', shirt) + (over ? a : '') + head(0, 0, 1, face));
};
const SIT = ['M-10 82L-14 94L-14 118', 'M10 82L14 94L14 118'];
const sun = (x, y) => line([0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return `M${(x + c * 25).toFixed()} ${(y + s * 25).toFixed()}L${(x + c * 33).toFixed()} ${(y + s * 33).toFixed()}`; }).join(''), '#f59f00', 6) + oval(x, y, 17, 17, '#ffd23f');
const couch = (x, w) => box(x + 8, 78, w - 16, 80, 16, '#20a39e') + box(x + 12, 128, w - 24, 38, 8, '#4fd1c5')
  + box(x, 108, 26, 64, 12, '#20a39e') + box(x + w - 26, 108, 26, 64, 12, '#20a39e') + line(`M${x + 14} 174v10M${x + w - 14} 174v10`, INK, 8);
const block = (x, y, c) => box(x, y, 34, 34, 5, c);
