// Plates: small drawn silhouettes, made by code, so a guide never needs a photo.
// Every plate is a 100 x 100 drawing built from named paint slots. A theme decides
// how each slot looks (hatching, flat colour, watercolour wash, glow):
//   s1  main colour (petals, breast, cap, shell)      s2  second colour (leaves, back, bark of foliage)
//   s3  pale parts (belly, gills, stem)               s4  dark parts (bark, beak, eye)
//   ln  fine line      lg  heavy line      fr  green stroke      fs  tint stroke
//   gd  ground shadow  hl  highlight       sh  soft shade        fx  fill without outline
// The drawings are original and general: they show a type of shape, not one true specimen.

const n1 = (v) => String(Math.round(v * 10) / 10);
const rad = (a) => (a * Math.PI) / 180;
const pol = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))];
const xy = ([x, y]) => `${n1(x)} ${n1(y)}`;
const poly = (pts, close = true) => 'M' + pts.map(xy).join('L') + (close ? 'Z' : '');

function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}

/** A smooth closed (or open) curve through the points (Catmull-Rom as cubic Beziers). */
function smooth(pts, closed = true) {
  const n = pts.length;
  const at = (i) => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${xy(pts[0])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    d += `C${xy([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6])} ${xy([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6])} ${xy(p2)}`;
  }
  return d + (closed ? 'Z' : '');
}

const P = (cls, d) => `<path class="${cls}" d="${d}"/>`;
const E = (cls, cx, cy, rx, ry, rot = 0) =>
  `<ellipse class="${cls}" cx="${n1(cx)}" cy="${n1(cy)}" rx="${n1(rx)}" ry="${n1(ry)}"${rot ? ` transform="rotate(${n1(rot)} ${n1(cx)} ${n1(cy)})"` : ''}/>`;
const C = (cls, cx, cy, r) => `<circle class="${cls}" cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}"/>`;
const at = (inner, tx, ty, s = 1, a = 0) => `<g transform="translate(${n1(tx)} ${n1(ty)}) rotate(${n1(a)}) scale(${n1(s)})">${inner}</g>`;
const ground = (rx = 32) => E('gd', 50, 93, rx, 3.2);

/** Scattered short strokes that suggest leaf or bark texture inside an ellipse. */
function tex(cx, cy, rx, ry, count, seed, len = 5) {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < count; i++) {
    const a = r() * 6.283;
    const rr = Math.sqrt(r()) * 0.82;
    d += `M${n1(cx + Math.cos(a) * rx * rr)} ${n1(cy + Math.sin(a) * ry * rr)}q${n1(len / 2)} ${n1(-len * 0.6)} ${n1(len)} 0`;
  }
  return P('ln', d);
}

function blob(cx, cy, rx, ry, k, seed, jit = 0.1) {
  const r = rng(seed);
  const pts = [];
  for (let i = 0; i < k * 2; i++) {
    const a = rad((360 / (k * 2)) * i - 90);
    const f = (i % 2 ? 0.9 : 1.04) * (1 + (r() - 0.5) * jit);
    pts.push([cx + Math.cos(a) * rx * f, cy + Math.sin(a) * ry * f]);
  }
  return smooth(pts);
}

// ---------------------------------------------------------------- trees

const TREES = {
  round: { t1: '#7aa05a', t2: '#4d7a45', label: 'Tree with a round crown' },
  spreading: { t1: '#8aa860', t2: '#55804a', label: 'Tree with a wide, spreading crown' },
  conical: { t1: '#5c8a62', t2: '#2f5d4b', label: 'Conifer with a cone-shaped crown' },
  columnar: { t1: '#7ea35e', t2: '#4b7a42', label: 'Tall, narrow tree' },
  weeping: { t1: '#9bb86a', t2: '#5f8c4c', label: 'Tree with hanging branches' },
};

function tree(kind) {
  let s = ground(30);
  let marks = [[36, 26], [66, 32], [50, 78], [30, 50]];
  const trunk = (w = 5, top = 56) => P('s4', `M${50 - w - 1} 94C${50 - w + 1} 82 ${50 - w + 2} 70 ${50 - w / 2} ${top}L${50 + w / 2} ${top}C${50 + w - 2} 70 ${50 + w - 1} 82 ${50 + w + 1} 94Z`) + P('ln', 'M48 90C48.4 80 48 70 48.6 60M52 88C52 78 52.4 70 51.8 62');
  if (kind === 'round') {
    s += trunk(5, 54) + P('s2', blob(50, 36, 31, 27, 9, 7)) + P('hl', blob(42, 27, 17, 13, 6, 3)) + tex(50, 38, 30, 26, 22, 11);
  } else if (kind === 'spreading') {
    s += P('s4', 'M44 94C46 82 47 70 46 56L40 46L44 44L48 50L50 40L54 40L52 50L56 44L60 46L54 56C53 70 54 82 56 94Z') + P('s2', blob(50, 34, 43, 21, 11, 4)) + P('hl', blob(38, 27, 22, 10, 7, 9)) + tex(50, 35, 42, 20, 24, 5) + P('ln', 'M47 62C44 54 42 50 40 46M53 62C56 54 58 50 60 46');
    marks = [[26, 34], [66, 26], [50, 80], [74, 42]];
  } else if (kind === 'conical') {
    s += P('s4', 'M46 94L47 80L53 80L54 94Z');
    for (const [y0, y1, w] of [[58, 88, 35], [44, 72, 29], [30, 56, 22], [13, 40, 15]]) {
      s += P('s2', `M50 ${y0}L${50 + w} ${y1}Q${50 + w / 2} ${y1 - 5} 50 ${y1 - 2}Q${50 - w / 2} ${y1 - 5} ${50 - w} ${y1}Z`);
      s += P('ln', `M50 ${y0 + 6}L${50 + w * 0.55} ${y1 - 7}M50 ${y0 + 8}L${50 - w * 0.55} ${y1 - 7}M50 ${y0 + 12}L50 ${y1 - 4}`);
    }
    marks = [[50, 24], [62, 58], [38, 74], [50, 90]];
  } else if (kind === 'columnar') {
    s += trunk(4, 60) + P('s2', blob(50, 36, 21, 33, 10, 12, 0.08)) + P('hl', blob(43, 28, 9, 20, 6, 2)) + tex(50, 38, 20, 30, 22, 6);
    marks = [[42, 20], [60, 44], [50, 82], [38, 56]];
  } else {
    // weeping
    s += trunk(4.5, 40);
    const r = rng(21);
    for (let x = 21; x <= 79; x += 3.6) {
      const y0 = 30 + Math.abs(x - 50) * 0.1;
      const y1 = 68 + r() * 20 - Math.abs(x - 50) * 0.2;
      const bend = (r() - 0.5) * 6;
      s += P('s2', `M${n1(x - 2.2)} ${n1(y0)}C${n1(x - 1 + bend)} ${n1(y0 + 14)} ${n1(x - bend)} ${n1(y1 - 16)} ${n1(x + 0.4)} ${n1(y1)}L${n1(x + 1.4)} ${n1(y1)}C${n1(x - bend + 2)} ${n1(y1 - 16)} ${n1(x + 1 + bend)} ${n1(y0 + 14)} ${n1(x + 2.2)} ${n1(y0)}Z`);
    }
    s += P('s2', blob(50, 27, 28, 17, 9, 5)) + P('hl', blob(42, 21, 14, 8, 6, 8)) + tex(50, 28, 27, 15, 18, 3);
    marks = [[36, 24], [26, 62], [50, 84], [72, 58]];
  }
  return { svg: s, marks };
}

// ---------------------------------------------------------------- leaves

/** A leaf outline along a midrib that runs from base (bottom) to tip (top). */
function leafShape({ cx = 50, base = 90, tip = 10, W = 28, p = 0.85, q = 0.85, lobes = 0, depth = 0.4, teeth = 0, n = 22 }) {
  const len = base - tip;
  const yAt = (t) => base - len * t;
  const half = (t, i = 0) => {
    let h = W * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(t, p))), q);
    if (lobes) h *= 1 - depth * (0.5 - 0.5 * Math.cos(2 * Math.PI * lobes * t));
    if (teeth && t > 0.04 && t < 0.96 && i % 2) h += teeth;
    return h;
  };
  const right = [];
  const left = [];
  const m = teeth ? n * 2 : n;
  for (let i = 0; i <= m; i++) {
    const t = i / m;
    right.push([cx + half(t, i), yAt(t)]);
    left.push([cx - half(t, i), yAt(t)]);
  }
  const ring = right.concat(left.reverse().slice(1, -1));
  const d = teeth ? poly(ring) : smooth(ring);
  let veins = '';
  for (let t = 0.14; t < 0.8; t += 0.11) {
    const t2 = Math.min(0.97, t + 0.13);
    for (const s of [-1, 1]) veins += `M${n1(cx)} ${n1(yAt(t))}Q${n1(cx + s * half(t) * 0.55)} ${n1(yAt(t) - 2)} ${n1(cx + s * half(t2) * 0.9)} ${n1(yAt(t2))}`;
  }
  return { d, veins, mid: `M${n1(cx)} ${n1(base + 4)}L${n1(cx)} ${n1(tip + 5)}`, half, yAt };
}

const LEAVES = {
  ovate: { t1: '#7aa05a', t2: '#5a8a45', label: 'Simple oval leaf' },
  serrate: { t1: '#7aa05a', t2: '#5a8a45', label: 'Oval leaf with toothed edges' },
  lobed: { t1: '#7aa05a', t2: '#5a8a45', label: 'Lobed leaf' },
  maple: { t1: '#8aa860', t2: '#5a8a45', label: 'Leaf with pointed lobes' },
  palmate: { t1: '#7aa05a', t2: '#4f8442', label: 'Leaf of fingers from one point' },
  compound: { t1: '#7aa05a', t2: '#5a8a45', label: 'Leaf of many leaflets on one stalk' },
  needles: { t1: '#5c8a62', t2: '#2f6a4a', label: 'Twig with needles and a cone' },
};

function leaf(kind) {
  let s = '';
  let marks = [[50, 14], [72, 50], [50, 74], [32, 58]];
  const body = (opt, fillCls = 's2') => {
    const L = leafShape(opt);
    return { L, svg: P(fillCls, L.d) + P('ln', L.veins + L.mid) };
  };
  if (kind === 'ovate') {
    const { svg, L } = body({ W: 31, p: 0.8, q: 0.8 });
    s = svg + P('hl', smooth([[50, 22], [66, 38], [60, 62], [50, 70], [44, 46]]));
    marks = [[50, 16], [L.half(0.5) + 46, 48], [50, 80], [34, 60]];
  } else if (kind === 'serrate') {
    const { svg, L } = body({ W: 28, p: 0.85, q: 0.8, teeth: 2.2, n: 18 });
    s = svg;
    marks = [[50, 14], [L.half(0.5) + 46, 48], [50, 80], [34, 36]];
  } else if (kind === 'lobed') {
    const { svg, L } = body({ W: 30, p: 0.9, q: 0.7, lobes: 3.5, depth: 0.55, n: 40 });
    s = svg;
    marks = [[50, 14], [L.half(0.4) + 48, 56], [50, 82], [30, 36]];
  } else if (kind === 'maple') {
    const cxy = [50, 66];
    const tips = [[-90, 52], [-52, 40], [-128, 40], [-14, 27], [-166, 27]].sort((a, b) => a[0] - b[0]);
    const ring = [];
    for (let i = 0; i < tips.length; i++) {
      const [a, l] = tips[i];
      ring.push(pol(cxy[0], cxy[1], l, a));
      ring.push(pol(cxy[0], cxy[1], l * 0.88, a + 6));
      ring.push(pol(cxy[0], cxy[1], 20, a + 19));
      if (i < tips.length - 1) ring.push(pol(cxy[0], cxy[1], l * 0.4 + 6, a + 24));
    }
    ring.push(pol(50, 66, 12, 100), pol(50, 66, 12, 80));
    s = P('s2', poly(ring)) + P('ln', tips.map(([a, l]) => `M50 66L${xy(pol(50, 66, l * 0.82, a))}`).join('')) + P('lg', 'M50 66L50 96');
    marks = [[50, 18], [74, 50], [50, 70], [28, 52]];
  } else if (kind === 'palmate') {
    const set = [[-70, 30], [70, 30], [-45, 38], [45, 38], [-22, 46], [22, 46], [0, 54]];
    for (const [a, l] of set) {
      const L = leafShape({ cx: 50, base: 70, tip: 70 - l, W: l * 0.21, p: 1.5, q: 0.8, n: 12 });
      s += `<g transform="rotate(${a} 50 70)">${P('s2', L.d)}${P('ln', L.mid)}</g>`;
    }
    s += P('lg', 'M50 70L50 96');
    marks = [[50, 14], [80, 40], [50, 72], [22, 44]];
  } else if (kind === 'compound') {
    s += P('lg', 'M50 96C51 70 49 40 50 14');
    const pairs = [[80, 15, 5.8], [66, 15.5, 6], [52, 14, 5.6], [38, 12, 5], [26, 10, 4.4]];
    for (const [y, l, w] of pairs) {
      for (const sd of [-1, 1]) {
        const dir = [sd * 0.82, -0.57];
        const c = [50 + dir[0] * l, y + dir[1] * l];
        const ang = (Math.atan2(dir[1], dir[0]) * 180) / Math.PI;
        s += E('s2', c[0], c[1], l, w, ang) + P('ln', `M${xy([c[0] - dir[0] * l, c[1] - dir[1] * l])}L${xy([c[0] + dir[0] * l * 0.9, c[1] + dir[1] * l * 0.9])}`);
      }
    }
    s += E('s2', 50, 11, 11, 5, 90);
    marks = [[22, 40], [50, 8], [78, 62], [50, 90]];
  } else {
    // needles
    // Pine twig: needles sweep forward in bundles, and a cone hangs below.
    s += P('lg', 'M6 84C28 74 56 56 86 30');
    for (let u = 0.1; u < 0.99; u += 0.09) {
      const x = 6 + 80 * u;
      const y = 84 - 54 * Math.pow(u, 0.9) - 2 * Math.sin(u * 3);
      const len = 22 - u * 9;
      for (const a of [-46, -24, 24, 46]) {
        s += P('fr', `M${n1(x)} ${n1(y)}L${xy(pol(x, y, len, -33 + a))}`);
      }
    }
    const cone = [];
    for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) cone.push(P('ln', `M${n1(-8 + j * 5.4)} ${n1(5 + k * 7)}Q${n1(-5.3 + j * 5.4)} ${n1(10 + k * 7)} ${n1(-2.6 + j * 5.4)} ${n1(5 + k * 7)}`));
    s += at(P('s3', 'M0 0C-12 6 -12 26 -1 38C10 26 12 6 0 0Z') + cone.join(''), 28, 71, 0.62, 6);
    marks = [[78, 24], [34, 84], [58, 50], [12, 82]];
  }
  return { svg: s, marks };
}

// ---------------------------------------------------------------- flowers

const FLOWERS = {
  daisy: { t1: '#f2c744', t2: '#5a8a45', label: 'Flower with many thin petals around a centre' },
  five: { t1: '#7a58b0', t2: '#4f8442', label: 'Flower with five petals' },
  spider: { t1: '#d8453a', t2: '#5a8a45', label: 'Flower with long curled petals and stamens' },
  raceme: { t1: '#f4f1e6', t2: '#6a9a4a', label: 'Spike with small flowers and flat seed pods' },
  trumpet: { t1: '#5b7fd0', t2: '#4f8442', label: 'Trumpet flower on a twining vine' },
  clover: { t1: '#d878a8', t2: '#4f8442', label: 'Round flower head over three-part leaves' },
  bell: { t1: '#6a72c8', t2: '#4f8442', label: 'Arching stem with nodding bells' },
};

const HEART = 'M0 0C-16 -6 -17 -22 -7 -22C-3 -22 0 -19 0 -16C0 -19 3 -22 7 -22C17 -22 16 -6 0 0Z';

function spear(x, y, len, w, ang, cls = 's2') {
  const d = smooth([[0, 0], [len * 0.3, -w], [len * 0.75, -w * 0.7], [len, 0], [len * 0.75, w * 0.7], [len * 0.3, w]]);
  return at(P(cls, d) + P('ln', `M0 0L${n1(len * 0.9)} 0`), x, y, 1, ang);
}

function flower(kind) {
  let s = ground(26);
  let marks = [[50, 28], [64, 40], [50, 66], [34, 82]];
  if (kind === 'daisy') {
    s += P('fr', 'M50 42C49 60 52 76 50 92') + spear(50, 90, 30, 6, -158) + spear(50, 90, 30, 6, -22);
    for (let i = 0; i < 20; i++) s += E('s1', ...pol(50, 30, 15, (360 / 20) * i), 9.5, 2.9, (360 / 20) * i);
    s += C('s4', 50, 30, 8) + C('hl', 47, 27, 3);
    marks = [[50, 30], [70, 18], [50, 66], [30, 84]];
  } else if (kind === 'five') {
    s += P('fr', 'M50 46C50 60 56 70 58 90') + at(P('s2', HEART) + P('ln', 'M0 0L0 -14'), 30, 90, 1.25, -8) + at(P('s2', HEART) + P('ln', 'M0 0L0 -14'), 74, 92, 0.95, 10);
    const pet = [[-122, 13, 11, 8.5], [-58, 13, 11, 8.5], [172, 14, 10, 7.5], [8, 14, 10, 7.5], [90, 14, 12, 10]];
    for (const [a, r, rx, ry] of pet) s += E('s1', ...pol(50, 34, r, a), rx, ry, a);
    s += C('s3', 50, 34, 4.4) + P('ln', 'M50 34L50 52M44 34L42 46M56 34L58 46');
    marks = [[40, 20], [50, 34], [58, 70], [28, 78]];
  } else if (kind === 'spider') {
    s += P('fr', 'M50 40L50 94');
    for (let i = 0; i < 7; i++) {
      const a = -168 + i * 26;
      const e = pol(50, 30, 24, a);
      const c = pol(50, 30, 22, a - 14);
      const tipEnd = pol(e[0], e[1], 10, a + 70);
      s += P('fs', `M50 32Q${xy(c)} ${xy(e)}Q${xy(pol(e[0], e[1], 7, a + 40))} ${xy(tipEnd)}`);
      const e2 = pol(50, 30, 33, a + 6);
      s += P('ln', `M50 32Q${xy(pol(50, 30, 28, a - 8))} ${xy(e2)}`) + C('s4', e2[0], e2[1], 1.5);
    }
    marks = [[28, 14], [72, 18], [50, 66], [50, 92]];
  } else if (kind === 'raceme') {
    s += P('fr', 'M50 94L50 14');
    s += spear(50, 92, 26, 5.6, -150) + spear(50, 92, 26, 5.6, -30) + spear(50, 92, 22, 4.6, -112);
    for (let i = 0; i < 6; i++) {
      const y = 28 + i * 9.5;
      const sd = i % 2 ? 1 : -1;
      const ex = 50 + sd * 14;
      s += P('fr', `M50 ${y + 2}L${ex} ${y - 4}`) + at(P('s2', HEART), ex, y + 12, 0.46, 0);
    }
    for (const [x, y] of [[46, 12], [52, 10], [49, 16], [55, 15], [43, 17]]) s += C('s1', x, y, 2.4);
    marks = [[50, 13], [66, 36], [36, 52], [30, 84]];
  } else if (kind === 'trumpet') {
    // The vine climbs from the ground to the flower, and each heart-shaped leaf hangs from it on a short stalk.
    const hleaf = (ax, ay, dirDeg, sc) => {
      const a = dirDeg - 90;
      const t = [ax - 16 * sc * Math.sin(rad(a)), ay + 16 * sc * Math.cos(rad(a))];
      return at(P('s2', HEART) + P('ln', 'M0 0L0 -16'), t[0], t[1], sc, a);
    };
    s += P('fr', 'M42 93C30 84 22 76 34 68C46 62 40 58 56 56') + P('fr', 'M42 93C52 90 58 86 66 84');
    s += hleaf(34, 68, 200, 0.95) + hleaf(66, 84, 20, 0.85) + hleaf(40, 84, 150, 0.8);
    const pts = [];
    for (let i = 0; i < 10; i++) pts.push(pol(56, 34, i % 2 ? 22 : 25, -90 + i * 36));
    s += P('s1', smooth(pts)) + C('s3', 56, 34, 9) + P('ln', Array.from({ length: 5 }, (_, i) => `M56 34L${xy(pol(56, 34, 23, -90 + i * 72))}`).join(''));
    s += C('s4', 56, 34, 2);
    marks = [[56, 12], [74, 40], [26, 60], [64, 82]];
  } else if (kind === 'clover') {
    s += P('fr', 'M50 44L50 78M50 78L26 94M50 78L78 94');
    const r = rng(8);
    for (let ring = 0; ring < 3; ring++) {
      const cnt = [14, 9, 4][ring];
      const rr = [14, 9, 3][ring];
      for (let i = 0; i < cnt; i++) {
        const a = (360 / cnt) * i + ring * 12 + r() * 8;
        s += E('s1', ...pol(50, 30, rr, a), 5.2 - ring * 0.6, 2.8, a);
      }
    }
    for (const [a, x, y] of [[-150, 50, 78], [-30, 50, 78], [-90, 50, 78]]) {
      const c = pol(x, y, 13, a);
      s += E('s2', c[0], c[1], 13, 9, a) + P('ln', `M${xy(pol(x, y, 6, a - 28))}Q${xy(pol(x, y, 9, a))} ${xy(pol(x, y, 6, a + 28))}`);
    }
    marks = [[50, 24], [66, 38], [32, 70], [66, 70]];
  } else {
    s += P('fr', 'M30 94C28 52 40 22 76 22') + spear(30, 92, 32, 4.6, -112) + spear(30, 92, 26, 4, -72);
    for (const [x, y, sc] of [[44, 36, 1], [54, 27, 1], [64, 23, 0.95], [37, 50, 0.9], [72, 24, 0.7]]) {
      s += P('fr', `M${x} ${y - 2}L${x} ${y + 3}`) + at(P('s1', 'M0 0C-3 4 -7 10 -8 16Q-4 18 0 14Q4 18 8 16C7 10 3 4 0 0Z') + P('ln', 'M0 4L0 14'), x, y + 3, sc);
    }
    marks = [[54, 38], [74, 24], [32, 60], [30, 86]];
  }
  return { svg: s, marks };
}

// ---------------------------------------------------------------- birds

const BIRDS = {
  robin: { t1: '#e0642c', t2: '#7a6048', label: 'Small round songbird with a coloured face and breast', o: { fat: 4, head: 1.06, tl: 22, ta: 42, tw: 9, beak: 6, bth: 2.6, face: true } },
  tit: { t1: '#f2d23a', t2: '#5a86c8', label: 'Tiny bird with a pale cheek and a short beak', o: { fat: 1, tl: 20, ta: 42, tw: 8, beak: 5, bth: 2.8, under: true, cheek: true, eyeline: true, bar: true } },
  greattit: { t1: '#e8d034', t2: '#6f8a62', label: 'Small bird with a dark head, pale cheek and striped front', o: { fat: 2, head: 1.05, tl: 24, ta: 42, tw: 9, beak: 6, bth: 3.2, under: true, hood: true, cheek: true, bar: true } },
  thrush: { t1: '#f0a82c', t2: '#3a3430', label: 'Larger songbird with a long tail and a bright bill', o: { fat: 3, head: 1.1, tl: 30, ta: 46, tw: 10, beak: 10, bth: 4.2, beakCls: 's1' } },
  songthrush: { t1: '#e6d2a4', t2: '#8a6a4a', label: 'Larger songbird with a spotted chest', o: { fat: 3, head: 1.08, tl: 26, ta: 46, tw: 9, beak: 8, bth: 3.4, under: true, spots: true } },
  sparrow: { t1: '#8a6a50', t2: '#9a7656', label: 'Stout brown bird with a thick beak', o: { fat: 3, head: 1.1, tl: 22, ta: 44, tw: 9, beak: 6, bth: 5, cheek: true, bib: true, bar: true, streak: true } },
  finch: { t1: '#d8352a', t2: '#6a5444', label: 'Small bird with a pointed beak and a bright face', o: { fat: 1, tl: 20, ta: 42, tw: 8, beak: 8, bth: 3.4, face: true, cap: true, cheek: true, bar: true, beakCls: 's3' } },
  pigeon: { t1: '#d89aa8', t2: '#8a93a6', label: 'Plump bird with a small head', o: { fat: 8, head: 0.9, tl: 30, ta: 44, tw: 13, beak: 6, bth: 3, breast: true, bar: true, beakCls: 's3' } },
  wren: { t1: '#a67c52', t2: '#8a6a4a', label: 'Tiny round bird with a cocked tail', o: { fat: 6, tl: 17, ta: -56, tw: 9, beak: 9, bth: 2.2, streak: true, bar: true } },
};

function bird(o, uid) {
  const d = { fat: 0, head: 1, tl: 24, ta: 42, tw: 9, beak: 8, bth: 3.4, beakCls: 's4', ...o };
  const f = d.fat;
  const H = (p) => [30 + (p[0] - 30) * d.head, 32 + (p[1] - 32) * d.head];
  // The tail sits behind the body: a tapered strip from the rump.
  const dir = [Math.cos(rad(d.ta)), Math.sin(rad(d.ta))];
  const perp = [-dir[1], dir[0]];
  const root = [77, 59];
  const tip = [root[0] + dir[0] * d.tl, root[1] + dir[1] * d.tl];
  const tailPts = [
    [root[0] + perp[0] * 4.4, root[1] + perp[1] * 4.4],
    [tip[0] + (perp[0] * d.tw) / 2, tip[1] + (perp[1] * d.tw) / 2],
    [tip[0] - (perp[0] * d.tw) / 2, tip[1] - (perp[1] * d.tw) / 2],
    [root[0] - perp[0] * 4.4, root[1] - perp[1] * 4.4],
  ];
  const ring = [
    H([25, 31]), H([29, 23]), H([37, 21.5]), H([45, 26]), [56, 33], [67, 42], [77, 52], [80, 60], [72, 68],
    [58, 72 + f * 0.5], [44, 73 + f], [32, 66 + f], [26, 54 + f * 0.6], H([23, 43]), H([22, 36]),
  ];
  const body = smooth(ring);
  const id = `bc${uid}`;
  // Branch with a small twig and leaf, then legs.
  let s = P('s4', 'M2 84Q36 80 66 84Q84 87 98 82L98 86Q84 91 66 88Q36 84 2 88Z') + P('s2', smooth([[10, 82], [16, 74], [27, 71], [20, 80]])) + P('ln', 'M10 82L24 73M70 87Q76 94 82 96M30 83Q26 90 22 92');
  s += P('lg', `M52 ${70 + f}L50 84M60 ${70 + f}L61 84`) + P('ln', 'M45 84.4L53 84M56 84L64 84.2');
  s += P('s2', poly(tailPts)) + P('sh', poly(tailPts)) + P('ln', `M${xy([root[0] + dir[0] * 2, root[1] + dir[1] * 2])}L${xy([tip[0] - dir[0] * 1.5, tip[1] - dir[1] * 1.5])}`);
  s += `<clipPath id="${id}"><path d="${body}"/></clipPath>`;
  s += P('s2', body);
  let inner = P('s3', smooth([[34, 68], [50, 70], [72, 70], [90, 68], [88, 100], [30, 100]]));
  if (d.under) inner += P('s1', smooth([[10, 38], [24, 44], [38, 58], [56, 66], [84, 68], [88, 100], [10, 100]]));
  if (d.breast) inner += P('s1', smooth([[12, 40], [28, 46], [40, 58], [48, 72], [30, 82], [12, 74]]));
  if (d.face) inner += P('s1', smooth([[8, 22], [26, 26], [38, 38], [46, 56], [48, 74], [30, 84], [8, 80]]));
  if (d.hood) inner += P('s4', smooth([[6, 8], [52, 8], [48, 26], [40, 34], [30, 40], [18, 40], [6, 44]]));
  if (d.cap) inner += P('s4', 'M6 8L52 8L46 24Q34 26 22 34L6 36Z');
  if (d.cheek) inner += E('s3', 27.5 + (d.head - 1) * -3, 36.5, 5.8, 3.6, -8);
  if (d.eyeline) inner += P('s4', 'M14 29.6L28 29L40 31L28 32.6L14 32Z');
  if (d.bib) inner += P('s4', smooth([[16, 39], [26, 40], [31, 49], [21, 52], [16, 46]]));
  s += `<g clip-path="url(#${id})">${inner}</g>`;
  s += P('ln', body);
  if (d.hood) s += P('ln', 'M29 44Q36 56 40 66');
  if (d.streak) s += P('ln', 'M32 56l3 3M39 60l3 3M31 62l3 3M45 64l3 3M37 67l3 3M26 58l3 3');
  if (d.spots) for (const [x, y] of [[29, 54], [35, 59], [30, 63], [41, 63], [46, 68], [36, 69], [42, 56], [25, 47]]) s += C('s4', x, y, 1.15);
  const wing = smooth([[46, 38], [60, 38], [75, 50], [90, 66], [72, 64], [54, 56]]);
  s += P('s2', wing) + P('sh', wing);
  if (d.bar) s += P('s3', 'M56 40L62.4 40.6L72 53L65.6 53.4Z');
  s += P('ln', 'M54 50L78 62M58 45L82 62M49 45L68 58');
  const hx = 30 - (d.head - 1) * 1;
  const hy = 31;
  s += P(d.beakCls, `M23.4 ${n1(hy - d.bth / 2 - 0.5)}L${n1(23.4 - d.beak)} ${n1(hy + 2.2)}L23.4 ${n1(hy + d.bth / 2 + 1)}Z`);
  s += C('s4', hx - 1.8, hy - 1.6, 2.3 * d.head) + C('s3', hx - 2.5, hy - 2.3, 0.75);
  const marks = [[23, 16], [30, 62], [62, 50], [tip[0] - dir[0] * 2, tip[1] - dir[1] * 2 + (d.ta < 0 ? 5 : -5)]];
  return { svg: ground(34) + s, marks };
}

// ---------------------------------------------------------------- shore

const SHORE = {
  scallop: { t1: '#e8b4a0', t2: '#8a7a68', label: 'Fan-shaped shell with ribs' },
  spiral: { t1: '#d8c8a8', t2: '#8a7a68', label: 'Coiled shell with a pointed top' },
  limpet: { t1: '#b8a890', t2: '#8a7a68', label: 'Cone-shaped shell' },
  mussel: { t1: '#3a4a78', t2: '#8a7a68', label: 'Long, wedge-shaped shell' },
  crab: { t1: '#6a8a5a', t2: '#8a7a68', label: 'Crab with two claws' },
  starfish: { t1: '#e07848', t2: '#8a7a68', label: 'Starfish with five arms' },
  wrack: { t1: '#8a8a3a', t2: '#6a7a38', label: 'Forked seaweed with paired bladders' },
  urchin: { t1: '#b87aa8', t2: '#8a7a68', label: 'Round sea urchin shell with rows of bumps' },
};

function shore(kind) {
  let s = ground(32);
  let marks = [[50, 40], [30, 62], [70, 62], [50, 84]];
  if (kind === 'scallop') {
    const R = 62;
    const ends = [];
    const m = 9;
    for (let i = 0; i <= m; i++) ends.push(-148 + (116 / m) * i);
    let d = `M50 82L${xy(pol(50, 82, R, ends[0]))}`;
    for (let i = 1; i <= m; i++) d += `Q${xy(pol(50, 82, R * 1.1, (ends[i - 1] + ends[i]) / 2))} ${xy(pol(50, 82, R, ends[i]))}`;
    d += 'Z';
    s += P('s1', 'M50 84L32 72Q26 76 28 84Q40 90 50 88Z') + P('s1', 'M50 84L68 72Q74 76 72 84Q60 90 50 88Z') + P('s1', d);
    s += P('ln', ends.map((a) => `M50 82L${xy(pol(50, 82, R * 0.98, a))}`).join(''));
    for (const r of [0.3, 0.52, 0.76]) s += P('ln', `M${xy(pol(50, 82, R * r, ends[0]))}A${n1(R * r)} ${n1(R * r)} 0 0 1 ${xy(pol(50, 82, R * r, ends[m]))}`);
    marks = [[50, 30], [28, 50], [72, 52], [50, 80]];
  } else if (kind === 'spiral') {
    const w = [[52, 14, 6, 4.5], [52, 26, 11, 7.5], [51, 40, 17, 10.5], [49, 58, 24, 14.5], [46, 77, 31, 17]];
    for (const [cx, cy, rx, ry] of w) {
      s += E('s1', cx, cy, rx, ry, -6);
      for (const fr of [-0.55, -0.15, 0.25, 0.6]) s += P('ln', `M${n1(cx + fr * rx)} ${n1(cy - ry * Math.sqrt(1 - fr * fr) * 0.9)}Q${n1(cx + fr * rx * 1.25)} ${n1(cy)} ${n1(cx + fr * rx)} ${n1(cy + ry * Math.sqrt(1 - fr * fr) * 0.9)}`);
    }
    s += E('s3', 36, 80, 12, 8.5, -28) + E('s4', 36, 81, 7.5, 4.6, -28);
    marks = [[52, 12], [50, 40], [70, 62], [36, 80]];
  } else if (kind === 'limpet') {
    s += E('s4', 50, 80, 41, 7) + P('s1', 'M10 79C14 52 34 22 50 18C66 22 86 52 90 79Q50 88 10 79Z');
    const rib = (i) => {
      const x = 10 + i * 6.67;
      return [`${n1(50 + (x - 50) * 0.42)} 48`, `${n1(x)} ${n1(79 + Math.sin((i / 12) * Math.PI) * 4)}`];
    };
    for (let i = 0; i < 12; i += 2) {
      const [c0, e0] = rib(i);
      const [c1, e1] = rib(i + 1);
      s += P('s2', `M50 20Q${c0} ${e0}L${e1}Q${c1} 50 20Z`);
    }
    for (let i = 0; i <= 12; i++) s += P('ln', `M50 20Q${rib(i)[0]} ${rib(i)[1]}`);
    s += P('hl', 'M44 28C38 42 30 56 26 66C34 50 44 40 50 30Z') + C('s3', 50, 19, 2.6);
    marks = [[50, 18], [32, 52], [70, 60], [50, 84]];
  } else if (kind === 'mussel') {
    const pts = [[24, 26], [44, 22], [66, 32], [82, 54], [84, 70], [66, 80], [44, 74], [30, 56]];
    s += P('s1', smooth(pts));
    for (const k of [0.3, 0.48, 0.66, 0.84]) s += P('ln', smooth(pts.map(([x, y]) => [24 + (x - 24) * k, 26 + (y - 26) * k]).slice(1, 6), false));
    s += P('hl', 'M30 30C46 28 62 38 74 56C60 44 44 36 30 30Z') + C('s3', 25, 27, 2.4);
    marks = [[25, 27], [58, 44], [78, 66], [46, 70]];
  } else if (kind === 'crab') {
    for (const sd of [-1, 1]) {
      for (let j = 0; j < 4; j++) {
        const y = 52 + j * 7;
        const x0 = 50 + sd * 22;
        s += P('lg', `M${x0} ${y}L${x0 + sd * 15} ${y - 6 + j}L${x0 + sd * 21} ${y + 9 + j * 2}`);
      }
      s += P('lg', `M${50 + sd * 14} 44L${50 + sd * 24} 32L${50 + sd * 28} 24`);
      // Pincer: a round palm, a fixed finger and a moving finger that curve towards each other.
      const cx = 50 + sd * 28;
      s += at(E('s1', 0, 0, 9, 8) + P('s1', 'M-8 -3C-14 -12 -9 -23 2 -28C-1 -19 0 -11 2 -4Z') + P('s1', 'M8 -3C13 -10 10 -19 5 -24C4 -17 4 -11 2 -4Z') + P('ln', 'M2 -4C3 -10 3 -18 3 -24'), cx, 32, 0.85, -sd * 10);
      s += P('ln', `M${50 + sd * 6} 40L${50 + sd * 7} 32`) + C('s4', 50 + sd * 7, 31, 2.3);
    }
    s += P('s1', smooth([[26, 56], [32, 42], [50, 38], [68, 42], [74, 56], [66, 72], [50, 76], [34, 72]]));
    s += P('ln', 'M38 46Q50 42 62 46M30 56L36 50M70 56L64 50') + P('hl', 'M36 52Q50 44 62 52Q50 50 36 52Z');
    marks = [[50, 56], [20, 22], [80, 22], [74, 70]];
  } else if (kind === 'starfish') {
    const pts = [];
    for (let i = 0; i < 10; i++) pts.push(pol(50, 54, i % 2 ? 15 : 43, -90 + i * 36));
    s += P('s1', smooth(pts));
    for (let i = 0; i < 5; i++) {
      const a = -90 + i * 72;
      s += P('ln', `M50 54L${xy(pol(50, 54, 38, a))}`);
      for (let r = 14; r < 36; r += 6.5) s += C('s3', ...pol(50, 54, r, a + 6), 1.1) + C('s3', ...pol(50, 54, r, a - 6), 1.1);
    }
    s += C('s3', 50, 54, 4.2);
    marks = [[50, 14], [50, 54], [82, 44], [30, 84]];
  } else if (kind === 'wrack') {
    // Bladder wrack: flat forking straps with a midrib, paired round bladders and swollen tips.
    const strap = (x, y, a, len, w, depth, bend) => {
      const dir = rad(a);
      const nx = -Math.sin(dir);
      const ny = Math.cos(dir);
      const cen = [];
      const L = [];
      const R = [];
      const N = 12;
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        const off = Math.sin(t * Math.PI) * len * 0.07 * bend;
        const c = [x + Math.cos(dir) * len * t + nx * off, y + Math.sin(dir) * len * t + ny * off];
        const h = (w / 2) * (0.7 + 0.3 * Math.sin(Math.PI * Math.min(1, t * 1.4))) * (1 - 0.18 * t) * (1 + 0.1 * Math.sin(t * 22 + depth));
        cen.push(c);
        L.push([c[0] + nx * h, c[1] + ny * h]);
        R.push([c[0] - nx * h, c[1] - ny * h]);
      }
      let o = P('s1', smooth(L.concat(R.reverse()))) + P('ln', smooth(cen.slice(0, N), false));
      for (const t of [0.3, 0.6]) {
        const i = Math.round(t * N);
        for (const sd of [-1, 1]) o += C('s3', cen[i][0] + nx * sd * w * 0.27, cen[i][1] + ny * sd * w * 0.27, w * 0.2);
      }
      const end = cen[N];
      if (depth > 0) {
        o += strap(end[0], end[1], a - 30, len * 0.92, w * 0.88, depth - 1, -1) + strap(end[0], end[1], a + 30, len * 0.92, w * 0.88, depth - 1, 1);
      } else {
        o += E('s2', end[0] + Math.cos(dir) * 1.5, end[1] + Math.sin(dir) * 1.5, w * 0.62, w * 0.42, a);
      }
      return o;
    };
    s += E('s4', 50, 89, 11, 3.6) + strap(50, 88, -90, 25, 9, 2, 1);
    marks = [[50, 74], [30, 34], [70, 34], [50, 90]];
  } else {
    // Sea urchin: a round test with ridges of bumps, ringed by long spines.
    const cy = 52;
    const spines = [];
    for (let i = 0; i < 29; i++) {
      const a = -205 + (230 / 28) * i;
      const r0 = 24;
      const r1 = i % 2 ? 34 : 39;
      spines.push(`M${xy(pol(50, cy, r0, a))}L${xy(pol(50, cy, r1, a))}`);
    }
    s += P('lg', spines.join(''));
    s += C('s1', 50, cy, 26);
    for (const fr of [-0.74, -0.37, 0, 0.37, 0.74]) {
      s += P('ln', `M50 ${cy - 25}C${n1(50 + fr * 50)} ${cy - 14} ${n1(50 + fr * 50)} ${cy + 14} 50 ${cy + 25}`);
      for (const t of [-0.6, -0.2, 0.2, 0.6]) s += C('s3', 50 + fr * 25 * Math.sqrt(1 - t * t), cy + t * 22, 1.5);
    }
    s += P('hl', `M34 ${cy - 12}C38 ${cy - 22} 46 ${cy - 24} 50 ${cy - 24}C44 ${cy - 18} 38 ${cy - 10} 34 ${cy - 12}Z`);
    marks = [[50, 12], [20, 52], [80, 52], [50, 80]];
  }
  return { svg: s, marks };
}

// ---------------------------------------------------------------- mushrooms

const MUSH = {
  convex: { t1: '#b8764a', t2: '#7a5a3a', label: 'Mushroom with a domed cap and gills' },
  spotted: { t1: '#d83a2e', t2: '#7a5a3a', label: 'Mushroom with a spotted cap, a ring and a swollen base' },
  flat: { t1: '#c8a070', t2: '#7a5a3a', label: 'Mushroom with a wide, flat cap' },
  bell: { t1: '#c8b890', t2: '#7a5a3a', label: 'Mushroom with a narrow bell-shaped cap' },
  funnel: { t1: '#b09a78', t2: '#7a5a3a', label: 'Mushroom with a funnel-shaped cap' },
  bolete: { t1: '#8a5a38', t2: '#7a5a3a', label: 'Mushroom with a thick stem and pores under the cap' },
  cluster: { t1: '#c89a4a', t2: '#7a5a3a', label: 'Cluster of mushrooms growing together' },
  bracket: { t1: '#c8884a', t2: '#7a5a3a', label: 'Shelf fungus on a log' },
};

const CAPS = {
  dome: { d: 'M14 54C12 22 36 12 50 12C64 12 88 22 86 54Q50 62 14 54Z', l: 14, r: 86, y: 54, dep: 14 },
  flat: { d: 'M8 50C16 34 40 30 50 30C60 30 84 34 92 50Q50 60 8 50Z', l: 8, r: 92, y: 50, dep: 11 },
  bell: { d: 'M30 54C26 20 40 12 50 12C60 12 74 20 70 54Q50 60 30 54Z', l: 30, r: 70, y: 54, dep: 8 },
};

function mush(kind, uid) {
  let s = P('ln', 'M8 92l3-6M13 92l-1-7M84 92l3-7M89 92l-1-6M30 94l2-4M70 94l2-4') + ground(34);
  let marks = [[50, 24], [30, 60], [50, 80], [58, 90]];
  const classic = (cap, o = {}) => {
    const c = CAPS[cap];
    let g = '';
    g += P('s3', `M${c.l + 2} ${c.y}Q50 ${c.y + c.dep + 4} ${c.r - 2} ${c.y}Q50 ${c.y + 8} ${c.l + 2} ${c.y}Z`);
    if (o.pores) g += P('ln', 'M24 60l2 0M32 62l2 0M40 63l2 0M58 63l2 0M66 62l2 0M74 60l2 0');
    else {
      for (let i = 0; i < 11; i++) {
        const x = c.l + 6 + ((c.r - c.l - 12) / 10) * i;
        g += P('ln', `M${n1(x)} ${c.y + 2}Q${n1(50 + (x - 50) * 0.8)} ${c.y + 8} ${n1(50 + (x - 50) * 0.25)} ${c.y + 6}`);
      }
    }
    const sw = o.bulb ? 11 : 7;
    g += P('s3', `M${50 - sw * 0.6} ${c.y - 2}C${50 - sw * 0.5} 70 ${50 - sw * 0.5} 80 ${50 - sw} 90Q50 95 ${50 + sw} 90C${50 + sw * 0.5} 80 ${50 + sw * 0.5} 70 ${50 + sw * 0.6} ${c.y - 2}Z`);
    if (o.bulb) g += P('ln', 'M44 62Q50 66 56 62M42 70Q50 75 58 70M42 78Q50 83 58 78');
    if (o.ring) g += P('s3', 'M42 68Q50 74 58 68L59 73Q50 81 41 73Z') + P('ln', 'M43 70l0 4M47 72l0 5M51 72l0 5M55 71l0 5');
    g += P('s1', c.d) + P('hl', `M${c.l + 10} ${c.y - 14}C${c.l + 14} ${c.y - 28} 38 ${c.y - 36} 48 ${c.y - 38}C36 ${c.y - 30} ${c.l + 20} ${c.y - 22} ${c.l + 14} ${c.y - 6}Z`);
    if (o.spots) for (const [x, y, r] of [[34, 30, 2.8], [52, 22, 3.2], [66, 32, 2.6], [44, 40, 2.4], [60, 44, 2.8], [26, 44, 2]]) g += C('s3', x, y, r);
    return g;
  };
  if (kind === 'spotted') {
    s += classic('dome', { ring: true, bulb: true, spots: true }) + at(P('s3', 'M-4 0C-4 8 -5 14 -6 18Q0 21 6 18C5 14 4 8 4 0Z') + P('s1', 'M-10 2C-10 -9 -3 -13 0 -13C3 -13 10 -9 10 2Q0 6 -10 2Z') + C('s3', -3, -6, 1.4) + C('s3', 3, -4, 1.2), 84, 72, 0.7);
    marks = [[50, 22], [30, 60], [50, 70], [50, 88]];
  } else if (kind === 'convex') {
    s += at(classic('dome', {}), 0, 0) + at(P('s3', 'M-4 0C-4 8 -5 14 -6 18Q0 21 6 18C5 14 4 8 4 0Z') + P('s1', 'M-10 2C-10 -9 -3 -13 0 -13C3 -13 10 -9 10 2Q0 6 -10 2Z'), 82, 72, 0.7);
  } else if (kind === 'flat') {
    s += classic('flat', { ring: true, spots: false });
    marks = [[50, 38], [28, 56], [50, 82], [50, 70]];
  } else if (kind === 'bell') {
    s += classic('bell', {}) + at(P('s3', 'M-3 0L-3 18L3 18L3 0Z') + P('s1', 'M-8 2C-8 -9 -3 -11 0 -11C3 -11 8 -9 8 2Q0 5 -8 2Z'), 80, 74, 0.7) + at(P('s3', 'M-3 0L-3 18L3 18L3 0Z') + P('s1', 'M-8 2C-8 -9 -3 -11 0 -11C3 -11 8 -9 8 2Q0 5 -8 2Z'), 20, 76, 0.6);
    marks = [[50, 24], [40, 58], [50, 80], [58, 90]];
  } else if (kind === 'funnel') {
    s += P('s3', 'M44 50C45 66 44 80 43 90Q50 94 57 90C56 80 55 66 56 50Z') + P('s1', 'M14 32C18 52 40 56 46 62L54 62C60 56 82 52 86 32Q50 44 14 32Z') + E('s2', 50, 33, 36, 6.5) + P('ln', 'M18 36Q50 48 82 36') + E('hl', 40, 31, 12, 2);
    marks = [[50, 32], [28, 46], [50, 76], [62, 90]];
  } else if (kind === 'bolete') {
    s += P('s3', 'M42 50C36 66 34 80 38 90Q50 97 62 90C66 80 64 66 58 50Z') + P('ln', 'M42 62Q50 66 58 62M40 72Q50 77 60 72M40 82Q50 87 60 82') + P('s3', 'M18 54Q50 66 82 54Q50 60 18 54Z') + P('ln', 'M26 57l2 0M34 59l2 0M42 61l2 0M50 61l2 0M58 61l2 0M66 59l2 0M74 57l2 0') + P('s1', 'M14 54C12 24 36 14 50 14C64 14 88 24 86 54Q50 64 14 54Z') + P('hl', 'M24 40C28 28 38 22 48 20C36 26 28 34 26 46Z');
    marks = [[50, 26], [30, 58], [50, 78], [40, 90]];
  } else if (kind === 'cluster') {
    const one = (sc, x, y, a) => at(P('s3', 'M-4 0C-4 12 -5 22 -7 32Q0 36 7 32C5 22 4 12 4 0Z') + P('s1', 'M-17 2C-18 -16 -6 -22 0 -22C6 -22 18 -16 17 2Q0 8 -17 2Z') + P('hl', 'M-11 -6C-10 -14 -5 -18 -1 -19C-6 -14 -9 -10 -9 -4Z'), x, y, sc, a);
    s += one(1.25, 48, 38, 0) + one(0.95, 22, 52, -16) + one(1.0, 78, 50, 14) + one(0.65, 64, 76, 6) + one(0.6, 34, 78, -8);
    s += P('s4', 'M14 92Q50 84 86 92L86 95Q50 90 14 95Z');
    marks = [[48, 30], [24, 46], [48, 70], [50, 90]];
  } else {
    s = ground(36) + P('s4', 'M6 80Q10 66 30 66L82 64Q96 66 96 80Q94 90 80 92L20 92Q6 90 6 80Z') + P('ln', 'M14 74Q40 70 88 72M12 82Q40 80 90 82M20 88Q50 87 84 88');
    const shelf = (cx, cy, r, k) => P('s1', `M${cx - r} ${cy}A${r} ${r * 0.62} 0 0 1 ${cx + r} ${cy}Q${cx} ${cy + r * 0.22} ${cx - r} ${cy}Z`) + P('ln', `M${cx - r * 0.72} ${cy - 1}A${r * 0.72} ${r * 0.44} 0 0 1 ${cx + r * 0.72} ${cy - 1}M${cx - r * 0.42} ${cy - 1}A${r * 0.42} ${r * 0.26} 0 0 1 ${cx + r * 0.42} ${cy - 1}`) + P('s3', `M${cx - r} ${cy}Q${cx} ${cy + r * 0.22} ${cx + r} ${cy}L${cx + r - 1} ${cy + 2}Q${cx} ${cy + r * 0.28} ${cx - r + 1} ${cy + 2}Z`);
    s += shelf(52, 64, 32, 0) + shelf(46, 46, 26, 0) + shelf(54, 31, 19, 0);
    marks = [[52, 24], [34, 44], [74, 62], [50, 86]];
  }
  return { svg: s, marks };
}

// ---------------------------------------------------------------- placeholder

function placeholder() {
  return {
    svg: P('ph', 'M12 14H88V86H12Z') + P('s2', smooth([[50, 74], [40, 56], [50, 30], [60, 56]])) + P('lg', 'M50 82L50 56') + P('s2', smooth([[50, 64], [34, 54], [30, 44], [44, 50]])) + P('s2', smooth([[50, 60], [66, 50], [70, 40], [56, 46]])),
    marks: [[50, 34], [36, 50], [64, 48], [50, 76]],
  };
}

// ---------------------------------------------------------------- registry

const FAMILIES = [
  ['tree', TREES, (k) => tree(k)],
  ['leaf', LEAVES, (k) => leaf(k)],
  ['flower', FLOWERS, (k) => flower(k)],
  ['bird', BIRDS, (k, uid) => bird(BIRDS[k].o, uid)],
  ['shore', SHORE, (k) => shore(k)],
  ['mushroom', MUSH, (k, uid) => mush(k, uid)],
];

export const PLATES = { placeholder: { family: 'placeholder', t1: '#9aa89a', t2: '#8a9a8a', label: 'Empty frame for a picture to come', make: () => placeholder() } };
for (const [fam, table, make] of FAMILIES) {
  for (const [k, v] of Object.entries(table)) {
    const id = `${fam}-${k}`;
    PLATES[id] = { family: fam, t1: v.t1, t2: v.t2, label: v.label, make: (uid) => make(k, uid) };
  }
}
export const PLATE_IDS = Object.keys(PLATES);

/** Luminance 0..1 of a #rrggbb colour. */
export function luminance(hex) {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}

/** The SVG for one plate. `label` is escaped text for the accessible name; `marks` is how many numbered badges to draw. */
export function drawPlate(id, { uid = 0, label = '', marks = 0 } = {}) {
  const def = PLATES[id] || PLATES.placeholder;
  const { svg, marks: anchors } = def.make(uid);
  const badges = anchors
    .slice(0, marks)
    .map(([x, y], i) => `<g class="mk"><circle cx="${n1(x)}" cy="${n1(y)}" r="5.4"/><text x="${n1(x)}" y="${n1(y + 0.4)}">${i + 1}</text></g>`)
    .join('');
  return `<svg class="pl" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label}">${svg}${badges}</svg>`;
}
