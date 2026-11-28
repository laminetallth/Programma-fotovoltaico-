/* Animazioni dei concetti. Ogni scena è una funzione del tempo t (secondi) che restituisce SVG: niente stato, si può fermare e riprendere. */
(function () {
  'use strict';
  const W = 480, H = 280;
  const K = { sun: 'var(--sun)', ink: 'var(--ink)', mu: 'var(--muted)', ac: 'var(--ac)', cell: 'var(--cell)', cl: 'var(--cell-line)', fr: 'var(--frame)', ok: 'var(--ok)', bad: 'var(--bad)', sf: 'var(--surface)', s2: 'var(--surface-2)', ln: 'var(--line)', st: 'var(--sun-tint)', at: 'var(--ac-tint)' };
  const f = n => Math.round(n * 10) / 10;
  const nf = (x, d = 0) => Number(x).toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), fr = (t, p) => (t % p) / p, tri = x => x < .5 ? x * 2 : 2 - x * 2;
  const sm = x => { x = cl(x); return x * x * (3 - 2 * x); }, seg = (x, a, b) => cl((x - a) / (b - a)), lerp = (a, b, u) => a + (b - a) * u;
  const rnd = i => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
  const op = o => `opacity="${Math.round(cl(o) * 100) / 100}"`, sk = (c, w = 2) => `stroke="${c}" stroke-width="${w}"`;
  const ln = (x1, y1, x2, y2, c, w = 2, e = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
  const rc = (x, y, w, h, c, e = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0, w))}" height="${f(Math.max(0, h))}" fill="${c}" ${e}/>`;
  const ci = (x, y, r, c, e = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(0, r))}" fill="${c}" ${e}/>`;
  const tx = (x, y, s, c = '', e = '') => `<text x="${f(x)}" y="${f(y)}" class="${c}" ${e}>${s}</text>`;
  const pts = p => p.map(q => f(q[0]) + ',' + f(q[1])).join(' ');
  const pl = (p, c, w = 2, e = '') => `<polyline points="${pts(p)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${e}/>`;
  const pg = (p, c, e = '') => `<polygon points="${pts(p)}" fill="${c}" ${e}/>`;
  function at(p, u) {
    const L = []; let tot = 0;
    for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); L.push(d); tot += d; }
    let d = cl(u) * tot;
    for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const k = L[i] ? d / L[i] : 0; return [lerp(p[i][0], p[i + 1][0], k), lerp(p[i][1], p[i + 1][1], k)]; } d -= L[i]; }
    return p[0];
  }
  const dots = (p, t, n, c, sp = .2, r = 4) => Array.from({ length: n }, (_, i) => { const q = at(p, (i / n + t * sp) % 1); return ci(q[0], q[1], r, c); }).join('');
  const flow = (p, t, c, w = 2.5, sp = 30, e = '') => pl(p, c, w, `stroke-dasharray="7 7" stroke-dashoffset="${f(-t * sp)}" ${e}`);
  const ray = (x1, y1, x2, y2, t, o = 1) => flow([[x1, y1], [x2, y2]], t, K.sun, 2.5, 40, op(o));
  const sole = (x, y, r, t) => ci(x, y, r, K.sun) + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + t * .4; return ln(x + Math.cos(a) * (r + 5), y + Math.sin(a) * (r + 5), x + Math.cos(a) * (r + 12), y + Math.sin(a) * (r + 12), K.sun, 3); }).join('');
  const luna = (x, y) => ci(x, y, 11, K.fr) + ci(x + 5, y - 4, 10, K.s2);
  const nuvola = (x, y) => ci(x - 20, y + 4, 16, K.ln) + ci(x, y - 4, 20, K.ln) + ci(x + 22, y + 6, 15, K.ln);
  function pan(x, y, w, h, o = {}) {
    const c = o.c || 3, r = o.r || 4; let s = rc(x, y, w, h, o.f || K.cell, `${sk(o.s || K.fr, 2)} rx="2"`);
    for (let i = 1; i < c; i++) s += ln(x + w * i / c, y + 1, x + w * i / c, y + h - 1, K.cl, 1);
    for (let i = 1; i < r; i++) s += ln(x + 1, y + h * i / r, x + w - 1, y + h * i / r, K.cl, 1);
    return s;
  }
  function pant(x, y, len, b, th = 7) { // modulo inclinato visto di lato: base in (x,y), sale verso destra
    const a = b * Math.PI / 180, x2 = x + len * Math.cos(a), y2 = y - len * Math.sin(a), nx = Math.sin(a) * th, ny = Math.cos(a) * th;
    return pg([[x, y], [x2, y2], [x2 + nx, y2 + ny], [x + nx, y + ny]], K.cell, sk(K.fr, 1.5)) + ln(x, y, x2, y2, K.cl, 2);
  }
  const termo = (x, y, h, u, c) => rc(x - 7, y, 14, h, K.sf, `${sk(K.fr, 1.5)} rx="7"`) + rc(x - 3, y + 4 + (h - 6) * (1 - cl(u)), 6, (h - 6) * cl(u) + 6, c) + ci(x, y + h + 6, 11, c, sk(K.fr, 1.5));
  const batt = (x, y, w, h, u, c = K.ac) => rc(x + w * .3, y - 6, w * .4, 7, K.fr) + rc(x, y, w, h, K.sf, `${sk(K.fr, 2)} rx="4"`) + rc(x + 4, y + 4 + (h - 8) * (1 - cl(u)), w - 8, (h - 8) * cl(u), c, 'rx="2"');
  const casa = (x, y, w, lit) => pg([[x - 8, y], [x + w / 2, y - w * .38], [x + w + 8, y]], K.fr) + rc(x, y, w, w * .6, K.sf, sk(K.fr, 2)) + rc(x + w * .16, y + w * .16, w * .26, w * .24, lit ? K.sun : K.ln) + rc(x + w * .58, y + w * .16, w * .26, w * .24, lit ? K.sun : K.ln);
  const box = (x, y, w, h, label, hi) => rc(x, y, w, h, hi ? K.st : K.sf, `${sk(hi ? K.sun : K.fr, 2)} rx="4"`) + tx(x + w / 2, y + h / 2 + 5, label, 'b');
  const spunta = (x, y, c = K.ok) => pl([[x - 7, y], [x - 2, y + 6], [x + 8, y - 7]], c, 3.5);
  const croce = (x, y, c = K.bad) => ln(x - 7, y - 7, x + 7, y + 7, c, 3.5) + ln(x - 7, y + 7, x + 7, y - 7, c, 3.5);
  const suolo = (y = 240) => ln(0, y, W, y, K.fr, 1.5);
  const onda = (x, y, col, k = 5) => pl(Array.from({ length: 10 }, (_, i) => [x + Math.sin((y - i * 4) / k) * 5, y - i * 4]), col, 3);
  const IV = (v, g = 1, vo = 1) => Math.max(0, g * (1 - Math.exp((v - vo) / .06)));

  const S = {};

  /* ---------- Modulo 1: il Sole ---------- */
  S.rubinetto = t => {
    const u = fr(t, 7), lev = sm(seg(u, .05, .8));
    return rc(120, 30, 110, 12, K.fr) + rc(218, 30, 12, 24, K.fr) + rc(170, 70, 110, 150, K.sf, sk(K.fr, 2)) + rc(172, 218 - 146 * lev, 106, 146 * lev, K.sun, op(.8))
      + (u > .05 && u < .8 ? flow([[224, 56], [224, 216 - 146 * lev]], t, K.sun, 7, 60) : '')
      + tx(70, 84, 'potenza') + tx(70, 110, '3 kW', 'big') + tx(385, 130, 'energia') + tx(385, 158, nf(lev * 6, 1) + ' kWh', 'big sun') + tx(225, 250, 'dopo ' + nf(lev * 2, 1) + ' ore', 'b');
  };
  S.metroquadro = t => sole(70, 44, 22, t) + rc(0, 104, W, 18, K.ac, op(.14)) + tx(425, 117, 'atmosfera')
    + [0, 1, 2].map(i => ray(92 + i * 10, 58, 250 + i * 30, 222, t)).join('') + suolo()
    + pg([[215, 224], [325, 224], [345, 244], [235, 244]], K.cell, sk(K.fr, 2)) + tx(280, 266, '1 m²', 'b')
    + tx(250, 92, '1361 W/m²') + tx(400, 180, '1000', 'big sun') + tx(400, 202, 'W/m² al suolo');
  S.trestrade = t => {
    const k = Math.floor(fr(t, 7.5) * 3), o = i => k === i ? 1 : .18;
    return sole(56, 44, 20, t) + nuvola(250, 50) + suolo() + pant(350, 236, 110, 35)
      + ray(78, 54, 395, 196, t, o(0)) + ray(80, 46, 228, 52, t, o(1)) + ray(262, 72, 400, 186, t, o(1)) + ray(70, 64, 215, 238, t, o(2)) + ray(215, 238, 385, 204, t, o(2))
      + tx(110, 166, ['diretta', 'diffusa', 'riflessa'][k], 'big sun') + tx(110, 188, ['dritta dal Sole', 'sparsa dal cielo', 'rimbalza da terra'][k]);
  };
  S.orepicco = t => {
    const m = sm(tri(fr(t, 7)) * 1.6 - .3), x0 = 60, x1 = 420, yb = 220, p = [];
    for (let i = 0; i <= 40; i++) { const u = i / 40; p.push([lerp(lerp(x0, x1, u), lerp(140, 340, u), m), lerp(yb - 150 * Math.pow(Math.sin(Math.PI * u), 1.5), yb - 150, m)]); }
    return ln(40, yb, 440, yb, K.fr, 1.5) + ln(40, 70, 440, 70, K.ln, 1.5, 'stroke-dasharray="4 4"') + tx(438, 62, '1000 W/m²', 'r')
      + pg([[lerp(x0, 140, m), yb], ...p, [lerp(x1, 340, m), yb]], K.sun, op(.8)) + tx(240, 160, '5 kWh/m²', 'big') + tx(240, 250, m > .6 ? '= 5 ore di pieno sole' : 'la luce di una giornata', 'b');
  };
  S.archi = t => {
    const u = fr(t, 10), est = u < .5, v = est ? u * 2 : (u - .5) * 2, a = est ? [50, 430, 170] : [130, 350, 72], sx = lerp(a[0], a[1], v), sy = 230 - a[2] * Math.sin(Math.PI * v);
    const arc = (q, c) => pl(Array.from({ length: 31 }, (_, i) => [lerp(q[0], q[1], i / 30), 230 - q[2] * Math.sin(Math.PI * i / 30)]), c, 1.5, 'stroke-dasharray="4 5"');
    const tip = cl(240 + (240 - sx) * 40 / Math.max(4, 190 - sy), 20, 460);
    return arc([50, 430, 170], est ? K.sun : K.fr) + arc([130, 350, 72], est ? K.fr : K.sun) + suolo(230) + ln(240, 230, tip, 230, K.ink, 6, op(.5)) + rc(233, 190, 14, 40, K.mu)
      + sole(sx, sy, 12, t) + tx(240, 260, est ? 'estate: Sole alto, ombra corta' : 'inverno: Sole basso, ombra lunga', 'b');
  };
  S.inclina = t => {
    const b = 40 + 38 * Math.sin(t * .7), eff = Math.max(0, Math.cos((40 - b) * Math.PI / 180)); let s = '';
    for (let i = 0; i < 5; i++) { const x = 205 + i * 30; s += ray(x - 129, 83, x, 236, t, .8); }
    return sole(48, 46, 20, t) + s + suolo(236) + pant(200, 236, 130, b) + tx(400, 90, nf(eff * 100) + '%', 'big sun') + tx(400, 112, 'luce raccolta')
      + rc(350, 126, 100, 10, K.sf, sk(K.ln, 1)) + rc(350, 126, 100 * eff, 10, K.sun) + tx(400, 170, 'inclinazione ' + nf(b) + '°', 'b');
  };

  /* ---------- Modulo 2: la cella ---------- */
  S.giunzione = t => {
    let s = rc(80, 50, 320, 70, K.at, sk(K.fr, 1.5)) + rc(80, 120, 320, 110, K.cell, `${sk(K.fr, 1.5)} ${op(.6)}`) + ln(80, 120, 400, 120, K.ink, 2, 'stroke-dasharray="7 5"');
    for (let i = 0; i < 12; i++) s += ci(100 + rnd(i) * 280 + Math.sin(t * 2 + i) * 4, 62 + rnd(i + 50) * 46 + Math.cos(t * 1.7 + i * 2) * 3, 5, K.ac);
    for (let i = 0; i < 12; i++) s += ci(100 + rnd(i + 9) * 280 + Math.sin(t * 1.3 + i) * 3, 150 + rnd(i + 70) * 68, 5, 'none', sk(K.bad, 2));
    const p = fr(t, 1.6);
    for (let i = 0; i < 3; i++) { const x = 160 + i * 80, y = 146 - p * 30; s += ln(x, y + 18, x, y, K.sun, 3.5, op(1 - p)) + pl([[x - 6, y + 7], [x, y], [x + 6, y + 7]], K.sun, 3.5, op(1 - p)); }
    return s + tx(240, 38, 'tipo n: elettroni in più', 'b') + tx(240, 254, 'tipo p: posti liberi', 'b') + tx(440, 124, 'giunzione', 'sm');
  };
  S.fotone = t => {
    const u = fr(t, 4.5), lamp = sm(seg(u, .6, .72)) * (1 - sm(seg(u, .92, 1)));
    let s = rc(70, 100, 250, 26, K.at, sk(K.fr, 1.5)) + rc(70, 126, 250, 84, K.cell, `${sk(K.fr, 1.5)} ${op(.6)}`) + rc(70, 92, 250, 8, K.fr) + rc(70, 210, 250, 8, K.fr)
      + pl([[320, 96], [400, 96], [400, 214], [320, 214]], K.ink, 2.5) + ci(400, 155, 22, K.sf, sk(K.ink, 2.5)) + ci(400, 155, 19, K.sun, op(.12 + .88 * lamp));
    if (u < .3) s += onda(190, lerp(10, 160, u / .3), K.sun);
    else if (u < .5) { const k = (u - .3) / .2; s += ci(190, lerp(160, 104, k), 6, K.ac) + ci(190, lerp(160, 202, k), 6, 'none', sk(K.bad, 2.5)); }
    else { const q = at([[190, 96], [320, 96], [400, 96], [400, 214], [320, 214]], sm((u - .5) / .5)); s += ci(q[0], q[1], 6, K.ac); }
    return s + tx(150, 30, 'luce', 'b') + tx(195, 250, 'cella', 'b') + tx(400, 250, 'carico', 'b');
  };
  S.trefotoni = t => {
    const X = [90, 240, 390], C = [K.bad, K.sun, K.ac], N = ['troppo debole', 'giusto', 'troppo forte'], D = ['passa oltre', 'libera un elettrone', 'elettrone + calore'];
    let s = rc(30, 100, 420, 80, K.cell, `${sk(K.fr, 1.5)} ${op(.6)}`);
    X.forEach((x, i) => {
      const u = fr(t + i * 1.3, 4.2), y = lerp(8, i === 0 ? 215 : 140, seg(u, 0, .45));
      if (u < .45) s += onda(x, y, C[i], [7, 5, 3][i]);
      if (i > 0 && u >= .45) { const k = seg(u, .45, .8); s += ci(x, 140 - k * 36, 6, K.ac, op(1 - seg(u, .85, 1))); if (i === 2) s += [0, 1].map(j => ci(x, 140, 10 + k * 22 + j * 9, 'none', `${sk(K.bad, 2)} ${op(.8 - k)}`)).join(''); }
      s += tx(x, 222, N[i], 'b') + tx(x, 244, D[i], 'sm');
    });
    return s;
  };
  S.barre = (t, o) => {
    const n = o.items.length, h = Math.min(36, 170 / n), u = fr(t, 6), y0 = (H - 30 - n * (h + 16)) / 2 + 8; let s = '';
    o.items.forEach((it, i) => {
      const y = y0 + i * (h + 16), g = sm(seg(u, .05 + i * .08, .35 + i * .08)), w = 200 * it[1] / o.max * g;
      s += tx(142, y + h / 2 + 5, it[0], 'r b') + rc(152, y, 200, h, K.sf, sk(K.ln, 1)) + rc(152, y, w, h, it[2] || K.sun, 'rx="2"') + tx(160 + w, y + h / 2 + 5, nf(it[1] * g, o.d || 0) + (o.u || ''), 'l b');
    });
    return s + (o.t ? tx(240, 264, o.t) : '');
  };
  S.bifacciale = t => sole(56, 42, 20, t) + suolo() + rc(180, 240, 260, 7, K.ln)
    + ln(285, 240, 285, 204, K.fr, 4) + ln(385, 240, 385, 146, K.fr, 4) + pant(250, 215, 150, 32)
    + ray(78, 54, 300, 170, t) + ray(80, 48, 350, 138, t) + ray(66, 62, 225, 238, t, .8) + ray(225, 238, 312, 198, t, .8) + ray(72, 64, 300, 238, t, .5) + ray(300, 238, 362, 174, t, .5)
    + tx(100, 196, '+5–15%', 'big sun') + tx(100, 218, 'dal retro');

  /* ---------- Modulo 3: il modulo ---------- */
  S.serie54 = t => {
    const n = Math.round(sm(seg(fr(t, 7), .05, .75)) * 54); let s = rc(40, 28, 214, 222, K.fr, 'rx="4"');
    for (let i = 0; i < 54; i++) { const c = i % 6, r = Math.floor(i / 6); s += rc(46 + c * 34.5, 34 + r * 23.6, 31, 21, i < n ? K.cell : K.s2, i === n - 1 ? sk(K.sun, 2.5) : ''); }
    return s + tx(370, 86, n + ' celle', 'b') + tx(370, 136, nf(n * .726, 1) + ' V', 'big sun') + tx(370, 160, '0,7 V per cella') + tx(370, 208, 'in serie le tensioni') + tx(370, 226, 'si sommano');
  };
  S.mezzecelle = t => {
    const g = sm(tri(fr(t, 5)) * 1.5 - .2) * 16, due = g > 8;
    return pan(60, 55 - g, 130, 75, { c: 5, r: 1 }) + pan(60, 130 + g, 130, 75, { c: 5, r: 1 }) + tx(125, 256, due ? 'due mezze celle' : 'una cella intera', 'b')
      + tx(340, 86, due ? 'I/2 + I/2' : 'I', 'big') + tx(340, 108, 'corrente') + tx(340, 170, due ? '÷ 4' : '× 1', 'big sun') + tx(340, 192, 'perdite nei contatti');
  };
  S.stc = t => {
    const u = sm(tri(fr(t, 8)) * 1.4 - .2), T = 25 + 40 * u, P = 440 * (1 - .003 * (T - 25));
    return ln(240, 20, 240, 260, K.ln, 1.5) + tx(120, 34, 'in laboratorio', 'b') + pan(50, 56, 70, 110, { c: 3, r: 5 }) + termo(165, 56, 84, .25, K.ac) + tx(165, 190, '25 °C') + tx(120, 240, '440 W', 'big')
      + tx(360, 34, 'sul tetto, d’estate', 'b') + pan(290, 56, 70, 110, { c: 3, r: 5 }) + termo(405, 56, 84, T / 100, K.bad) + tx(405, 190, nf(T) + ' °C') + tx(360, 240, nf(P) + ' W', 'big sun');
  };
  S.targa = t => {
    const R = [['Pmax', '440 W', 'potenza massima'], ['Voc', '39,2 V', 'tensione massima'], ['Isc', '14,0 A', 'corrente massima'], ['Vmpp', '32,9 V', 'tensione di lavoro'], ['Impp', '13,4 A', 'corrente di lavoro']], k = Math.floor(fr(t, 10) * 5);
    let s = rc(30, 22, 230, 236, K.sf, `${sk(K.fr, 2)} rx="6"`) + tx(145, 48, 'ETICHETTA', 'sm');
    R.forEach((r, i) => { const y = 62 + i * 37; s += (i === k ? rc(38, y, 214, 31, K.st, 'rx="3"') : '') + tx(52, y + 21, r[0], 'l b') + tx(246, y + 21, r[1], 'r' + (i === k ? ' b' : '')); });
    return s + tx(370, 124, R[k][1], 'big sun') + tx(370, 150, R[k][2], 'b');
  };
  S.curvaiv = t => {
    const v = .02 + .96 * tri(fr(t, 8)), i = IV(v), ox = 60, oy = 226, w = 250, h = 170, X = x => ox + x * w, Y = y => oy - y * h, pm = .84 * IV(.84), p = cl(v * i / pm);
    const c = Array.from({ length: 61 }, (_, k) => [X(k / 60), Y(IV(k / 60))]);
    return ln(ox, oy, ox + w + 20, oy, K.fr, 1.5) + ln(ox, oy, ox, oy - h - 16, K.fr, 1.5) + rc(ox, Y(i), v * w, i * h, K.sun, op(.3)) + pl(c, K.ac, 3)
      + ci(X(.84), Y(IV(.84)), 6, 'none', sk(K.sun, 2.5)) + ci(X(v), Y(i), 7, K.ac, sk(K.sf, 2))
      + tx(ox + w / 2, oy + 24, 'tensione →') + tx(ox + 8, Y(1) - 10, 'corrente', 'l') + tx(400, 76, 'potenza') + tx(400, 106, nf(p * 440) + ' W', 'big sun')
      + rc(350, 120, 100, 10, K.sf, sk(K.ln, 1)) + rc(350, 120, 100 * p, 10, K.sun) + tx(400, 166, p > .97 ? 'massima: è l’MPP' : 'P = V × I', p > .97 ? 'b' : '');
  };
  S.spostacurva = t => {
    const u = fr(t, 10), luce = u < .5, k = .5 + .5 * Math.cos((luce ? u * 2 : (u - .5) * 2) * 2 * Math.PI), g = luce ? lerp(.35, 1, k) : 1, vo = luce ? 1 : lerp(.8, 1, k), T = 25 + (1 - vo) * 200;
    const ox = 50, oy = 226, w = 240, h = 170, cv = (g, vo) => Array.from({ length: 61 }, (_, i) => [ox + i / 60 * w, oy - IV(i / 60, g, vo) * h]);
    return ln(ox, oy, ox + w + 20, oy, K.fr, 1.5) + ln(ox, oy, ox, oy - h - 16, K.fr, 1.5) + pl(cv(1, 1), K.fr, 1.5, 'stroke-dasharray="5 5"') + pl(cv(g, vo), K.ac, 3.5) + tx(ox + w / 2, oy + 24, 'tensione →') + tx(ox + 8, 36, 'corrente', 'l')
      + (luce ? sole(395, 62, 10 + 12 * g, t) + tx(395, 130, nf(g * 1000) + ' W/m²', 'b') + tx(395, 170, 'la luce muove') + tx(395, 194, 'la corrente', 'big sun')
        : termo(395, 26, 62, T / 90, K.bad) + tx(395, 134, nf(T) + ' °C', 'b') + tx(395, 170, 'il caldo abbassa') + tx(395, 194, 'la tensione', 'big sun'));
  };
  S.degrado = t => {
    const yr = sm(seg(fr(t, 9), .05, .85)) * 25, P = y => y < 1 ? 100 - y : 99 - .4 * (y - 1), ox = 64, oy = 226, X = y => ox + y / 25 * 360, Y = p => oy - (p - 80) / 20 * 170;
    const c = Array.from({ length: 26 }, (_, i) => [X(i), Y(P(i))]);
    return ln(ox, oy, 440, oy, K.fr, 1.5) + ln(ox, oy, ox, 40, K.fr, 1.5) + tx(ox - 8, Y(100) + 4, '100%', 'r') + tx(ox - 8, Y(90) + 4, '90%', 'r') + tx(ox - 8, oy + 4, '80%', 'r') + ln(ox, Y(90), 430, Y(90), K.ln, 1)
      + pl(c, K.fr, 1.5, 'stroke-dasharray="4 4"') + pl(c.filter((_, i) => i <= yr).concat([[X(yr), Y(P(yr))]]), K.sun, 3.5) + ci(X(yr), Y(P(yr)), 7, K.sun, sk(K.sf, 2))
      + tx(X(0), oy + 22, 'oggi') + tx(X(25), oy + 22, '25 anni') + tx(280, 160, 'anno ' + nf(yr) + ': ' + nf(P(yr), 1) + '%', 'big');
  };

  /* ---------- Modulo 4: stringhe e ombre ---------- */
  S.serieparallelo = t => {
    const k = fr(t, 8) < .5; let s = ln(240, 16, 240, 264, K.ln, 1.5) + tx(120, 32, 'in serie', 'b') + tx(360, 32, 'in parallelo', 'b') + flow([[14, 105], [226, 105]], t, K.ac, 2.5) + flow([[280, 54], [440, 54]], t, K.ac, 2.5);
    [0, 1, 2].forEach(i => {
      s += pan(28 + i * 68, 70, 50, 70, { c: 2, r: 3 }) + tx(53 + i * 68, 162, nf(39.2 * (i + 1)) + ' V', i === 2 ? 'b' : '')
        + flow([[295 + i * 62, 70], [295 + i * 62, 54]], t, K.ac, 2.5) + pan(270 + i * 62, 70, 50, 70, { c: 2, r: 3 }) + tx(295 + i * 62, 162, '14 A');
    });
    return s + tx(120, 214, '118 V · 14 A', 'big' + (k ? ' sun' : '')) + tx(120, 238, 'si sommano i volt') + tx(360, 214, '39 V · 42 A', 'big' + (k ? '' : ' sun')) + tx(360, 238, 'si sommano gli ampere');
  };
  S.cordata = t => {
    const om = fr(t, 9) > .5, p = [[10, 135], [470, 135]]; let s = pl(p, K.fr, 2);
    [0, 1, 2, 3, 4].forEach(i => { s += pan(40 + i * 86, 95, 56, 80, { c: 2, r: 3, f: om && i === 2 ? K.ink : K.cell }); });
    return s + dots(p, t, 9, K.ac, om ? .04 : .2, 5) + (om ? nuvola(240, 56) : sole(240, 46, 14, t))
      + tx(240, 222, om ? 'uno in ombra: 3 A per tutti' : 'tutti al sole: 14 A', 'big' + (om ? ' bad' : ' sun')) + tx(240, 248, 'la stringa va al passo del più lento');
  };
  S.hotspot = t => {
    const k = .5 + .5 * Math.sin(t * 4); let s = rc(50, 40, 220, 200, K.fr, 'rx="4"');
    for (let i = 0; i < 20; i++) { const c = i % 5, r = Math.floor(i / 5), hot = i === 12; s += rc(56 + c * 42.4, 46 + r * 48.4, 39, 45, hot ? K.bad : K.cell, hot ? op(.6 + .4 * k) : ''); }
    s += [0, 1, 2].map(j => { const d = (t * 20 + j * 14) % 42; return ci(160, 165, 24 + d, 'none', `${sk(K.bad, 2)} ${op(1 - d / 42)}`); }).join('');
    return s + termo(370, 46, 100, .6 + .4 * k, K.bad) + tx(370, 200, nf(85 + 15 * k) + ' °C', 'big bad') + tx(370, 224, 'hot-spot', 'b');
  };
  S.bypass = t => {
    const p = [[4, 170], [165, 170], [170, 165], [170, 96], [310, 96], [310, 165], [315, 170], [476, 170]];
    let s = pl(p, K.fr, 2);
    [40, 180, 320].forEach((x, i) => { s += pan(x, 120, 120, 100, { c: 4, r: 3, f: i === 1 ? K.ink : K.cell }) + tx(x + 60, 246, i === 1 ? 'in ombra' : 'produce', i === 1 ? 'b bad' : 'b'); });
    return s + pg([[228, 86], [228, 106], [246, 96]], K.sun) + ln(248, 86, 248, 106, K.sun, 3) + tx(240, 66, 'diodo di bypass', 'b') + dots(p, t, 8, K.sun, .14, 5);
  };
  S.formaombra = t => {
    const u = sm(tri(fr(t, 7)) * 1.5 - .15), on = u > .5;
    const m = (x, sh) => { let s = rc(x, 36, 150, 180, K.fr, 'rx="3"');[0, 1, 2].forEach(i => { s += rc(x + 5 + i * 47.5, 41, 45, 170, sh(i) ? K.mu : K.cell); }); return s; };
    return m(50, i => on && i === 0) + rc(46, 28, 56 * u, 196, K.ink, op(.6)) + tx(125, 246, on ? '1 zona su 3: −33%' : 'ombra verticale', 'b')
      + m(280, () => on) + rc(274, 222 - 52 * u, 162, 52 * u, K.ink, op(.6)) + tx(355, 246, on ? '3 su 3: tutto spento' : 'ombra orizzontale', 'b' + (on ? ' bad' : ''));
  };
  S.ottimizzatori = t => {
    const cx = fr(t, 8) * 640 - 80; let s = tx(240, 24, 'ognuno lavora per conto suo', 'b');
    [0, 1, 2, 3].forEach(i => { const x = 50 + i * 100, l = 1 - .55 * cl(1 - Math.abs(cx - (x + 35)) / 70); s += pan(x, 64, 70, 84, { c: 3, r: 4 }) + rc(x + 22, 152, 26, 14, K.ac, 'rx="3"') + rc(x + 10, 244 - 56 * l, 50, 56 * l, K.sun, 'rx="2"') + tx(x + 35, 266, nf(l * 440) + ' W', 'sm'); });
    return s + nuvola(cx, 50);
  };

  /* ---------- Modulo 5: l'inverter ---------- */
  S.dcac = t => {
    const w = Array.from({ length: 41 }, (_, i) => [290 + i * 3.5, 130 - 34 * Math.sin(i / 40 * 4 * Math.PI - t * 5)]);
    return flow([[100, 130], [180, 130]], t, K.ac, 4, 40) + pan(40, 96, 60, 70, { c: 2, r: 3 }) + box(180, 95, 100, 70, 'inverter', 1) + pl(w, K.sun, 3.5)
      + tx(120, 200, 'continua (DC)', 'b') + tx(120, 222, 'sempre uguale') + tx(360, 200, 'alternata (AC)', 'b') + tx(360, 222, 'come in casa: 230 V');
  };
  S.famiglie = t => {
    const k = Math.floor(fr(t, 9) * 3), N = ['di stringa', 'ibrido', 'microinverter'], D = ['uno solo per tutti i moduli', 'gestisce anche la batteria', 'uno piccolo per ogni modulo']; let s = '';
    [0, 1, 2].forEach(c => {
      const x = 30 + c * 150, h = c === k; s += rc(x, 24, 130, 160, h ? K.st : 'none', `${sk(h ? K.sun : K.ln, 2)} rx="6"`);
      [0, 1, 2].forEach(i => { const px = x + 12 + i * 37; s += pan(px, 38, 30, 44, { c: 2, r: 3 }) + ln(px + 15, 82, px + 15, 104, K.fr, 2) + (c === 2 ? rc(px + 6, 86, 18, 11, K.ac, 'rx="2"') : ''); });
      s += ln(x + 27, 104, x + 101, 104, K.fr, 2);
      if (c < 2) s += ln(x + 64, 104, x + 64, 124, K.fr, 2) + rc(x + 44, 124, 40, 34, K.ac, 'rx="3"');
      if (c === 1) s += ln(x + 84, 141, x + 96, 141, K.fr, 2) + batt(x + 96, 130, 20, 26, .5 + .4 * Math.sin(t * 2), K.sun);
      if (c === 2) s += ln(x + 64, 104, x + 64, 150, K.fr, 2);
    });
    return s + tx(240, 222, N[k], 'big') + tx(240, 248, D[k]);
  };
  S.finestra = t => {
    const V = v => 40 + v / 700 * 400, v = 425 + 90 * Math.sin(t * .9);
    return rc(40, 110, 400, 34, K.sf, sk(K.ln, 1.5)) + rc(V(90), 110, V(550) - V(90), 34, K.ok, op(.28)) + rc(V(600), 110, V(700) - V(600), 34, K.bad, op(.4)) + ln(V(600), 98, V(600), 156, K.bad, 3)
      + tx((V(90) + V(550)) / 2, 180, 'zona di lavoro', 'b ok') + tx(V(650), 180, 'vietato', 'sm bad') + tx(V(90), 200, '90 V', 'sm') + tx(V(600), 200, '600 V', 'sm')
      + pg([[V(v) - 9, 78], [V(v) + 9, 78], [V(v), 96]], K.sun) + rc(V(v) - 2, 110, 4, 34, K.sun) + tx(V(v), 64, nf(v) + ' V', 'big') + tx(240, 246, 'estate: tensione bassa · inverno: alta');
  };
  S.freddo = t => {
    const u = fr(t, 10), T = u < .35 ? lerp(25, -10, sm(u / .35)) : -10, n = u < .35 ? 12 : 12 + Math.min(3, Math.floor((u - .35) / .16)), v = n * 39.2 * (1 + .0025 * (25 - T)), bad = v > 600, V = x => 120 + x / 700 * 320;
    return termo(60, 46, 110, (T + 20) / 60, K.ac) + tx(60, 204, nf(T) + ' °C', 'b') + tx(280, 56, n + ' moduli in fila', 'b')
      + rc(120, 80, 320, 34, K.sf, sk(K.ln, 1.5)) + rc(120, 80, V(v) - 120, 34, bad ? K.bad : K.sun) + ln(V(600), 68, V(600), 126, K.bad, 3) + tx(V(600), 146, 'max 600 V', 'sm')
      + tx(280, 198, nf(v) + ' V', 'big' + (bad ? ' bad' : '')) + tx(280, 224, bad ? 'troppo: l’inverter si rompe' : 'più freddo = più tensione', 'b' + (bad ? ' bad' : ''));
  };
  S.caldo = t => {
    const u = fr(t, 10), T = u < .35 ? lerp(25, 70, sm(u / .35)) : 70, n = u < .35 ? 6 : 6 - Math.min(3, Math.floor((u - .35) / .16)), v = n * 32.9 * (1 - .003 * (T - 25)), bad = v < 90, V = x => 120 + x / 300 * 320;
    return termo(60, 46, 110, T / 90, K.bad) + tx(60, 204, nf(T) + ' °C', 'b') + tx(280, 56, n + ' moduli in fila', 'b')
      + rc(120, 80, 320, 34, K.sf, sk(K.ln, 1.5)) + rc(120, 80, V(v) - 120, 34, bad ? K.bad : K.sun) + ln(V(90), 68, V(90), 126, K.ok, 3) + tx(V(90), 146, 'min 90 V', 'sm')
      + tx(280, 198, nf(v) + ' V', 'big' + (bad ? ' bad' : '')) + tx(280, 224, bad ? 'troppo poco: l’inverter si ferma' : 'più caldo = meno tensione', 'b' + (bad ? ' bad' : ''));
  };
  S.corrente = t => {
    const due = fr(t, 8) > .5; let s = flow([[100, 80], [270, 80], [270, 140], [300, 140]], t, K.ac, 3) + pan(40, 40, 60, 80, { c: 2, r: 3 }) + tx(185, 66, '14 A', 'b');
    if (due) s += flow([[100, 200], [270, 200], [270, 150], [300, 150]], t, K.ac, 3) + pan(40, 160, 60, 80, { c: 2, r: 3 }) + tx(185, 222, '+ 14 A', 'b');
    return s + box(300, 115, 100, 60, 'ingresso', 1) + tx(350, 196, 'limite 16 A', 'sm') + (due ? croce(435, 145) : spunta(435, 145)) + tx(350, 240, due ? '28 A: troppo' : '14 A: va bene', 'big' + (due ? ' bad' : ' ok'));
  };
  S.clipping = t => {
    const u = sm(seg(fr(t, 8), .05, .8)), ox = 40, oy = 226, P = x => Math.pow(Math.sin(Math.PI * x), 1.6) * 1.25, X = x => ox + x * 400, Y = p => oy - p * 150;
    const full = Array.from({ length: 61 }, (_, i) => [X(i / 60), Y(P(i / 60))]), cap = full.map(q => [q[0], Math.max(q[1], Y(1))]).filter(q => q[0] <= X(u) + .1);
    return ln(ox, oy, 440, oy, K.fr, 1.5) + pl(full, K.fr, 1.5, 'stroke-dasharray="4 4"') + (cap.length > 1 ? pg([[ox, oy], ...cap, [cap[cap.length - 1][0], oy]], K.sun, op(.3)) + pl(cap, K.sun, 3.5) : '')
      + ln(ox, Y(1), 440, Y(1), K.bad, 1.5, 'stroke-dasharray="6 4"') + tx(44, Y(1) - 8, 'inverter: 6 kW', 'l b') + tx(240, 24, 'moduli: 7,5 kW', 'b') + tx(ox, oy + 22, 'mattina', 'l') + tx(440, oy + 22, 'sera', 'r');
  };

  /* ---------- Modulo 6: l'accumulo ---------- */
  const PV = (x, k = 120) => x > 6 && x < 19 ? Math.pow(Math.sin(Math.PI * (x - 6) / 13), 1.5) * k : 0;
  S.giornonotte = t => {
    const h = fr(t, 10) * 24, ox = 40, oy = 206, X = x => ox + x / 24 * 400, ld = x => 22 + 38 * Math.exp(-Math.pow((x - 7.5) / 1.2, 2)) + 62 * Math.exp(-Math.pow((x - 20) / 1.8, 2));
    const a = Array.from({ length: 97 }, (_, i) => [X(i / 4), oy - PV(i / 4)]), b = Array.from({ length: 97 }, (_, i) => [X(i / 4), oy - ld(i / 4)]), giorno = h > 6.5 && h < 18.5, sur = PV(h) > ld(h);
    return pg([[ox, oy], ...a, [440, oy]], K.sun, op(.3)) + pl(a, K.sun, 2.5) + pl(b, K.ink, 2.5) + ln(ox, oy, 440, oy, K.fr, 1.5) + ln(X(h), 48, X(h), oy, K.mu, 1.5, 'stroke-dasharray="3 4"')
      + (giorno ? sole(X(h), 30, 8, t) : luna(X(h), 30)) + ci(X(h), oy - ld(h), 5, K.ink) + ci(X(h), oy - PV(h), 5, K.sun)
      + tx(ox, oy + 20, 'notte', 'l sm') + tx(X(12), oy + 20, 'mezzogiorno', 'sm') + tx(440, oy + 20, 'notte', 'r sm')
      + tx(240, 258, sur ? 'produci più di quanto usi' : giorno ? 'il Sole copre una parte' : 'consumi, ma non produci', 'b' + (sur ? ' sun' : ''));
  };
  S.serbatoio = t => {
    const u = fr(t, 8), sc = u < .7, lev = sc ? 1 - u / .7 : (u - .7) / .3;
    return batt(90, 50, 110, 150, lev) + tx(145, 228, '10 kWh', 'big') + tx(145, 250, 'il serbatoio') + (sc ? flow([[200, 130], [330, 130]], t, K.ac, 10, 60) : '') + casa(340, 110, 60, sc)
      + tx(370, 50, '5 kW', 'big sun') + tx(370, 72, 'il rubinetto') + tx(370, 228, sc ? nf(lev * 2, 1) + ' ore' : 'ricarica…', 'big') + tx(370, 250, sc ? 'di autonomia' : '');
  };
  S.cicli = t => {
    const ph = fr(t, 3), n = Math.min(6000, Math.floor(fr(t, 12) * 7000));
    return batt(70, 50, 100, 150, tri(ph), ph < .5 ? K.sun : K.ac) + tx(120, 232, ph < .5 ? 'si carica' : 'si scarica', 'b') + tx(120, 254, ph < .5 ? 'di giorno' : 'la sera')
      + tx(340, 106, nf(n), 'big sun') + tx(340, 130, 'cicli di carica e scarica') + tx(340, 190, 'oltre 6000 cicli', 'b') + tx(340, 212, 'garanzia tipica: 10 anni');
  };
  S.accoppiamento = t => {
    const u = fr(t, 10), g = u < .55;
    let s = tx(240, 28, g ? 'giorno: il di più carica la batteria' : 'sera: la batteria alimenta la casa', 'b') + pan(30, 90, 60, 80, { c: 2, r: 3 }) + box(180, 100, 110, 60, 'inverter', 1) + batt(210, 196, 50, 50, g ? u / .55 : 1 - (u - .55) / .45) + casa(380, 116, 60, 1);
    s += g ? flow([[90, 130], [180, 130]], t, K.sun, 3.5) + flow([[290, 130], [380, 130]], t, K.sun, 3.5) + flow([[235, 160], [235, 190]], t, K.sun, 3.5) : flow([[235, 190], [235, 160]], t, K.ac, 3.5) + flow([[290, 130], [380, 130]], t, K.ac, 3.5);
    return s + (g ? sole(60, 58, 11, t) : luna(60, 58)) + tx(60, 192, 'moduli', 'sm') + tx(235, 268, 'batteria', 'sm') + tx(410, 176, 'casa', 'sm');
  };
  S.backup = t => ln(60, 60, 60, 230, K.fr, 5) + ln(36, 84, 84, 84, K.fr, 4) + ln(42, 108, 78, 108, K.fr, 4) + (fr(t, 1.2) < .6 ? croce(60, 38) : '') + tx(60, 256, 'blackout', 'b bad')
    + casa(170, 82, 70, 0) + tx(360, 96, 'senza backup', 'b') + tx(360, 118, 'tutto spento', 'bad')
    + casa(170, 190, 70, 1) + batt(130, 200, 24, 30, .7) + flow([[154, 216], [170, 216]], t, K.ac, 3) + tx(360, 204, 'con backup', 'b') + tx(360, 226, 'la casa resta accesa', 'ok');
  S.tagliabatt = t => {
    const u = sm(seg(fr(t, 7), .05, .6)); let s = tx(240, 30, 'di giorno avanzano 7 kWh', 'b');
    [[5, 'giusta', 'ok'], [10, 'grande', ''], [20, 'troppa', 'bad']].forEach((b, i) => { const x = 70 + i * 130, h = 40 + b[0] * 6, lev = Math.min(1, 7 / b[0]) * u; s += batt(x, 226 - h, 80, h, lev, i === 2 ? K.bad : K.ac) + tx(x + 40, 248, b[0] + ' kWh', 'b') + tx(x + 40, 268, nf(lev * 100) + '% piena', 'sm ' + b[2]); });
    return s;
  };

  /* ---------- Modulo 7: cavi e sicurezza ---------- */
  S.arco = t => {
    const u = fr(t, 5), gap = 36 * sm(seg(u, .1, .4)), acc = u > .12, acOn = acc && u < .5, v = seg(u, .1, .9);
    const zig = (xc, s) => pl(Array.from({ length: 8 }, (_, i) => [lerp(xc - gap / 2, xc + gap / 2, i / 7), 121 + (i % 7 ? (rnd(i + Math.floor(t * 18) + s) - .5) * 18 : 0)]), K.sun, 3);
    const conn = xc => rc(xc - 90, 110, 90 - gap / 2, 22, K.mu, 'rx="4"') + rc(xc + gap / 2, 110, 90 - gap / 2, 22, K.mu, 'rx="4"');
    return ln(240, 16, 240, 264, K.ln, 1.5) + tx(120, 36, 'continua (DC)', 'b') + conn(120) + (acc ? zig(120, 0) + ci(120, 121, 8 + gap / 3, K.sun, op(.25)) : '') + tx(120, 190, acc ? 'la scintilla resta' : 'apro il contatto', 'b' + (acc ? ' bad' : ''))
      + tx(360, 36, 'alternata (AC)', 'b') + conn(360) + (acOn ? zig(360, 9) : '') + tx(360, 190, u > .5 ? 'si spegne da sola' : acOn ? 'scintilla…' : 'apro il contatto', 'b' + (u > .5 ? ' ok' : ''))
      + pl(Array.from({ length: 41 }, (_, i) => [280 + i * 4, 236 - 16 * Math.sin(i / 40 * 6 * Math.PI)]), K.ac, 2) + ci(280 + 160 * v, 236 - 16 * Math.sin(v * 6 * Math.PI), 4, K.ac) + pl([[40, 236], [200, 236]], K.ac, 2);
  };
  S.mc4 = t => {
    const u = fr(t, 8), mis = u > .5, v = mis ? (u - .5) * 2 : u * 2, d = 60 * (1 - sm(seg(v, .1, .5))), on = v > .5;
    const fumo = [0, 1, 2].map(j => { const k = (t * 30 + j * 9) % 26; return pl([[226 + j * 14, 96 - k], [232 + j * 14, 88 - k], [226 + j * 14, 80 - k]], K.bad, 2.5, op(1 - k / 26)); }).join('');
    return tx(240, 44, mis ? 'marche diverse' : 'stessa marca', 'big') + rc(250 + d, 104, 160, 52, mis ? K.bad : K.ink, 'rx="8"') + rc(250 + d, 118, 46, 24, K.s2) + rc(60 - d, 110, 150, 40, K.ink, 'rx="8"') + rc(206 - d, 121, 84, 18, K.fr)
      + (on ? (mis ? fumo + croce(240, 196) : spunta(240, 196)) : '') + tx(240, 240, on ? (mis ? 'contatto cattivo: scalda' : 'clic: contatto sicuro') : 'si innestano…', 'b' + (on ? (mis ? ' bad' : ' ok') : ''));
  };
  S.caduta = t => {
    const gr = fr(t, 9) > .5, dv = gr ? 2.8 : 4.2, p = [[90, 130], [380, 130]];
    return pl(p, gr ? K.ac : K.sun, gr ? 8 : 3) + dots(p, t, 6, K.sf, .18, gr ? 2.5 : 1.3) + pan(30, 90, 60, 80, { c: 2, r: 3 }) + box(380, 100, 80, 60, 'inverter', 0)
      + tx(140, 112, '395 V', 'b') + tx(330, 112, nf(395 - dv, 1) + ' V', 'b') + tx(240, 166, '30 metri, cavo da ' + (gr ? '6' : '4') + ' mm²') + tx(240, 218, '−' + nf(dv / 3.95, 1) + '%', 'big' + (gr ? ' ok' : ' sun')) + tx(240, 244, gr ? 'cavo più grosso: meno perdite' : 'il cavo si «mangia» tensione');
  };
  S.lista = (t, o) => {
    const n = o.items.length, per = 1.3, tot = n * per + 2.5, k = Math.min(n, Math.floor(fr(t, tot) * tot / per) + 1), two = n > 4, rows = two ? Math.ceil(n / 2) : n, y0 = o.t ? 52 : 26, h = Math.min(48, (H - y0 - 16) / rows);
    let s = o.t ? tx(240, 30, o.t, 'b') : '';
    o.items.forEach((it, i) => {
      const c = two ? Math.floor(i / rows) : 0, r = two ? i % rows : i, x = two ? 22 + c * 220 : 80, y = y0 + r * h + h / 2, on = i < k;
      s += ci(x + 12, y, 11, on ? K.ok : K.sf, sk(on ? K.ok : K.fr, 2)) + (on ? pl([[x + 7, y], [x + 11, y + 4], [x + 18, y - 5]], K.sf, 2.5) : '') + tx(x + 32, y + 5, it, 'l' + (i === k - 1 ? ' b' : ''), on ? '' : op(.4));
    });
    return s;
  };
  S.terra = t => suolo() + pant(120, 160, 150, 25) + ln(140, 156, 140, 240, K.fr, 3) + ln(240, 112, 240, 240, K.fr, 3)
    + pl([[258, 100], [320, 100], [320, 258]], K.ok, 3.5) + dots([[258, 100], [320, 100], [320, 258]], t, 4, K.ok, .3, 5) + ln(304, 258, 336, 258, K.ok, 3.5) + ln(310, 265, 330, 265, K.ok, 3) + ln(316, 272, 324, 272, K.ok, 3)
    + (fr(t, 3) < .14 ? pl([[90, 8], [72, 56], [94, 56], [70, 112]], K.sun, 5) : '') + tx(404, 130, 'una strada sicura') + tx(404, 152, 'verso terra', 'big ok');
  S.quota = t => {
    const P = q => [q, 226 - (q - 60) * .4], p = P(210 + 70 * Math.sin(t * .8)), a = P(90), b = P(380);
    return pl([P(60), P(400)], K.bad, 6) + ln(400, P(400)[1], 400, 244, K.fr, 4) + ln(60, 226, 60, 244, K.fr, 4) + suolo(244)
      + pl([[a[0], a[1] - 70], [b[0], b[1] - 70]], K.ok, 2.5) + ln(a[0], a[1], a[0], a[1] - 70, K.fr, 3) + ln(b[0], b[1], b[0], b[1] - 70, K.fr, 3)
      + ln(p[0], p[1] - 38, p[0], p[1] - 70, K.ok, 2) + ci(p[0], p[1] - 54, 9, K.ink) + ln(p[0], p[1] - 45, p[0], p[1] - 20, K.ink, 5) + ln(p[0], p[1] - 20, p[0] - 9, p[1] - 2, K.ink, 4) + ln(p[0], p[1] - 20, p[0] + 8, p[1] - 5, K.ink, 4)
      + tx(150, 36, 'sempre agganciati', 'big') + tx(150, 60, 'linea vita e imbracatura');
  };

  /* ---------- Modulo 8: progetto ---------- */
  S.cascata = t => {
    const I = [['luce', 100], ['caldo', -7], ['sporco', -2], ['vetro', -3], ['cavi', -3], ['inverter', -3]], k = Math.floor(seg(fr(t, 9), 0, .75) * 6.99), Y = p => 216 - p * 1.7; let s = '', v = 100;
    I.forEach((it, i) => {
      const x = 34 + i * 62, top = v, nv = i ? v + it[1] : 100;
      if (i <= k) s += i ? rc(x, Y(top), 46, Y(nv) - Y(top), K.bad) + rc(x, Y(nv), 46, Y(0) - Y(nv), K.sun, op(.25)) + tx(x + 23, Y(top) - 6, '−' + Math.abs(it[1]) + '%', 'sm bad') : rc(x, Y(100), 46, 170, K.sun);
      s += tx(x + 23, 236, it[0], 'sm' + (i === k ? ' b' : '')); v = nv;
    });
    const fine = k >= 6;
    return s + (fine ? rc(406, Y(82), 46, Y(0) - Y(82), K.ok) + tx(429, Y(82) - 8, '82%', 'b ok') : '') + tx(429, 236, 'esce', 'sm' + (fine ? ' b' : '')) + tx(240, 266, fine ? 'arriva circa l’80–85%' : 'ogni passaggio toglie qualcosa', 'b');
  };
  S.taglia = t => {
    const u = fr(t, 9), a = seg(u, .04, .14), b = seg(u, .2, .3), c = seg(u, .38, .48), n = Math.floor(seg(u, .55, .85) * 8.99);
    let s = tx(110, 46, '4500 kWh', 'big', op(a)) + tx(110, 68, 'consumo di un anno', 'sm', op(a)) + tx(240, 46, '÷', 'big', op(b)) + tx(365, 46, '1400', 'big', op(b)) + tx(365, 68, 'kWh per ogni kW', 'sm', op(b)) + tx(240, 122, '= 3,2 kW', 'big sun', op(c));
    for (let i = 0; i < 8; i++) s += i < n ? pan(58 + i * 46, 156, 40, 60, { c: 2, r: 3 }) : rc(58 + i * 46, 156, 40, 60, 'none', `${sk(K.ln, 1.5)} stroke-dasharray="4 4"`);
    return s + tx(240, 248, n ? n + (n === 1 ? ' modulo' : ' moduli') + ' da 440 W' : '', 'b');
  };
  S.file = t => {
    const d = lerp(80, 150, sm(tri(fr(t, 8)) * 1.4 - .2)), e = 24 * Math.PI / 180, L = 70, b = 30 * Math.PI / 180, hh = L * Math.sin(b), lx = L * Math.cos(b), sh = hh / Math.tan(e), ok = lx + sh <= d + 2; let s = suolo(236);
    [0, 1, 2].forEach(i => { const x = 60 + i * d; if (i < 2) s += ln(x + lx, 236, x + lx + sh, 236, K.ink, 7, op(.4)) + ray(x + lx - 120 * Math.cos(e), 236 - hh - 120 * Math.sin(e), x + lx + sh, 236, t, .7); });
    [0, 1, 2].forEach(i => { const x = 60 + i * d; s += ln(x + lx, 236, x + lx, 236 - hh, K.fr, 3) + pant(x, 236, L, 30); });
    return s + tx(240, 40, ok ? 'distanza giusta' : 'troppo vicine', 'big' + (ok ? ' ok' : ' bad')) + tx(240, 64, ok ? 'niente ombra, anche a dicembre' : 'd’inverno si fanno ombra') + tx(240, 264, 'Sole di dicembre: basso', 'sm');
  };
  S.strutture = t => {
    const k = Math.floor(fr(t, 9) * 3), N = ['tegole', 'lamiera', 'tetto piano'], D = ['staffe sotto la tegola', 'morsetti sulle greche', 'zavorre, senza forare']; let s = '';
    [0, 1, 2].forEach(c => {
      const x = 30 + c * 150, h = c === k; s += rc(x, 30, 130, 150, h ? K.st : 'none', `${sk(h ? K.sun : K.ln, 2)} rx="6"`);
      if (c === 0) s += pl(Array.from({ length: 27 }, (_, i) => [x + 12 + i * 4, 146 + 5 * Math.sin(i * .9)]), K.bad, 4) + ln(x + 40, 146, x + 40, 112, K.fr, 4) + ln(x + 90, 146, x + 90, 112, K.fr, 4);
      if (c === 1) s += pl(Array.from({ length: 14 }, (_, i) => [x + 12 + i * 8.2, i % 2 ? 138 : 152]), K.mu, 3) + ln(x + 44, 138, x + 44, 112, K.fr, 4) + ln(x + 93, 138, x + 93, 112, K.fr, 4);
      if (c === 2) s += ln(x + 10, 156, x + 120, 156, K.mu, 4) + rc(x + 18, 140, 30, 16, K.mu) + rc(x + 82, 140, 30, 16, K.mu) + ln(x + 33, 140, x + 33, 126, K.fr, 3) + ln(x + 97, 140, x + 97, 100, K.fr, 3);
      s += c === 2 ? pant(x + 24, 128, 84, 22) : rc(x + 18, 100, 94, 12, K.cell, sk(K.fr, 1.5));
    });
    return s + tx(240, 222, N[k], 'big') + tx(240, 248, D[k]);
  };
  S.unifilare = t => {
    const N = [['moduli', 'producono corrente continua'], ['quadro DC', 'stacca e protegge i moduli'], ['inverter', 'trasforma in alternata'], ['quadro AC', 'protegge il lato casa'], ['contatore', 'misura cosa entra ed esce'], ['rete', 'riceve quello che avanza']], k = Math.floor(fr(t, 12) * 6);
    let s = flow([[20, 136], [460, 136]], t, K.ac, 3) + ln(200, 162, 200, 190, K.fr, 2.5);
    N.forEach((n, i) => { const x = 8 + i * 78, h = i === k; s += rc(x, 110, 70, 52, h ? K.st : K.sf, `${sk(h ? K.sun : K.fr, 2)} rx="4"`) + tx(x + 35, 141, n[0], 'sm' + (h ? ' b' : '')); });
    return s + batt(180, 196, 40, 34, .6) + tx(200, 254, 'batteria', 'sm') + tx(240, 46, N[k][0], 'big') + tx(240, 72, N[k][1]);
  };

  /* ---------- Modulo 9: cantiere ---------- */
  S.montaggio = t => {
    const k = Math.floor(fr(t, 10) * 5), N = ['1 · ancoraggi', '2 · profili', '3 · moduli', '4 · cavi', '5 · misure e via'], P = x => [x, 236 - (x - 60) * .36];
    let s = pl([P(60), P(420)], K.bad, 6) + suolo(246);
    [100, 200, 300, 390].forEach(x => { const p = P(x); s += ln(p[0], p[1] - 3, p[0] - 5, p[1] - 20, K.fr, 4); });
    if (k >= 1) s += pl([[P(80)[0] - 5, P(80)[1] - 22], [P(410)[0] - 5, P(410)[1] - 22]], K.mu, 4);
    if (k >= 2) [0, 1, 2, 3].forEach(i => { const a = P(90 + i * 80), b = P(162 + i * 80); s += pg([[a[0] - 6, a[1] - 26], [b[0] - 6, b[1] - 26], [b[0] - 9, b[1] - 35], [a[0] - 9, a[1] - 35]], K.cell, sk(K.fr, 1.5)); });
    if (k >= 3) s += flow([[P(100)[0], P(100)[1] - 15], [P(400)[0], P(400)[1] - 15]], t, K.sun, 2.5);
    if (k >= 4) s += spunta(410, 50) + ci(410, 48, 20, 'none', sk(K.ok, 3));
    return s + tx(190, 56, N[k], 'big');
  };
  S.multimetro = t => {
    const R = [['470 V', 'tensione', 'come previsto'], ['13,1 A', 'corrente', 'giusta per questa luce'], ['> 1 MΩ', 'isolamento', 'nessuna dispersione'], ['+ / −', 'polarità', 'non invertita']], k = Math.floor(fr(t, 10) * 4), on = fr(t, 2.5) > .2, a = k * 1.2 - 1.5;
    return rc(60, 26, 170, 228, K.ink, 'rx="14"') + rc(78, 44, 134, 64, K.s2, 'rx="4"') + (on ? tx(145, 86, R[k][0], 'big') : '') + ci(145, 175, 38, K.mu) + ln(145, 175, 145 + 30 * Math.cos(a), 175 + 30 * Math.sin(a), K.sf, 5)
      + tx(350, 96, R[k][1], 'big') + tx(350, 122, R[k][2]) + (on ? spunta(350, 168) + ci(350, 166, 21, 'none', sk(K.ok, 3)) : '') + tx(350, 232, 'prova ' + (k + 1) + ' di 4', 'sm');
  };
  S.monitor = t => {
    const D = [.8, .9, .85, .95, .9, .55, .5], u = sm(seg(fr(t, 7), 0, .45)); let s = rc(150, 14, 180, 254, K.ink, 'rx="16"') + rc(160, 38, 160, 206, K.sf, 'rx="4"') + tx(240, 62, 'produzione', 'sm b');
    D.forEach((d, i) => { s += rc(170 + i * 20.5, 204 - 110 * d * u, 15, 110 * d * u, i > 4 ? K.bad : K.sun, 'rx="2"') + tx(177.5 + i * 20.5, 224, 'LMMGVSD'[i], 'sm'); });
    return s + (u > .95 && fr(t, 1) > .4 ? ci(306, 56, 9, K.bad) : '') + tx(408, 120, '−40%', 'big bad', op(u)) + tx(408, 144, 'da due giorni', '', op(u)) + tx(74, 120, 'l’app', 'big') + tx(74, 144, 'ti avvisa');
  };
  S.termocamera = t => {
    const k = .5 + .5 * Math.sin(t * 4), x = 48 + 3 * 41.5 + 18, y = 38 + 2 * 41.5 + 18; let s = rc(40, 30, 260, 220, K.ink, 'rx="6"');
    for (let i = 0; i < 30; i++) { const c = i % 6, r = Math.floor(i / 6), hot = i === 15; s += rc(48 + c * 41.5, 38 + r * 41.5, 37, 37, hot ? K.sun : K.ac, op(hot ? .7 + .3 * k : .35 + .25 * rnd(i))); }
    return s + ci(x, y, 26, 'none', sk(K.sf, 2)) + ln(x - 36, y, x - 16, y, K.sf, 2) + ln(x + 16, y, x + 36, y, K.sf, 2) + tx(392, 90, '98 °C', 'big bad') + tx(392, 114, 'una cella') + tx(392, 180, '55 °C', 'big') + tx(392, 204, 'tutte le altre');
  };

  /* ---------- Modulo 10: i conti ---------- */
  S.duestrade = t => {
    const a = [[110, 140], [230, 140], [230, 86], [318, 86]], b = [[110, 140], [230, 140], [230, 204], [346, 204]];
    return pl(a, K.fr, 2) + pl(b, K.fr, 2) + pan(40, 100, 70, 80, { c: 3, r: 3 }) + dots(a, t, 3, K.sun, .22, 8) + dots(b, t, 3, K.mu, .22, 5) + casa(326, 70, 50, 1) + ln(350, 170, 350, 236, K.fr, 4) + ln(332, 184, 368, 184, K.fr, 3)
      + tx(434, 92, '0,28 €', 'big sun') + tx(434, 208, '0,09 €', 'b') + tx(290, 44, 'usato in casa', 'b') + tx(290, 256, 'ceduto alla rete', 'b') + tx(75, 204, '1 kWh', 'sm');
  };
  S.rientro = t => {
    const yr = sm(seg(fr(t, 9), .05, .8)) * 25, ox = 50, X = y => ox + y / 25 * 390, Y = e => 170 - e / 20000 * 140, V = y => -9600 + 1300 * y, pos = V(yr) >= 0;
    const p = Array.from({ length: 26 }, (_, i) => [X(i), Y(V(i))]).filter((_, i) => i <= yr).concat([[X(yr), Y(V(yr))]]);
    return rc(ox, Y(0), 390, Y(-10000) - Y(0), K.bad, op(.12)) + rc(ox, Y(23000), 390, Y(0) - Y(23000), K.ok, op(.12)) + ln(ox, Y(0), 440, Y(0), K.ink, 1.5) + pl(p, K.sun, 3.5)
      + ci(X(7.4), Y(0), 6, 'none', sk(K.ink, 2)) + ci(X(yr), Y(V(yr)), 7, pos ? K.ok : K.bad, sk(K.sf, 2)) + tx(ox, 264, 'oggi', 'l sm') + tx(440, 264, '25 anni', 'r sm')
      + tx(150, 44, 'anno ' + nf(yr), 'b') + tx(150, 72, (pos ? '+' : '−') + nf(Math.abs(V(yr)) / 1000, 1) + ' mila €', 'big' + (pos ? ' ok' : ' bad')) + tx(X(7.4) + 10, Y(0) + 22, 'ripagato', 'l b');
  };
  S.sposta = t => {
    const u = sm(tri(fr(t, 8)) * 1.5 - .25), ox = 40, oy = 196, X = h => ox + h / 24 * 400, a = Array.from({ length: 97 }, (_, i) => [X(i / 4), oy - PV(i / 4, 130)]), x = X(lerp(21, 12.5, u)), g = u > .5;
    return pg([[ox, oy], ...a, [440, oy]], K.sun, op(.3)) + pl(a, K.sun, 2.5) + ln(ox, oy, 440, oy, K.fr, 1.5) + rc(x - 20, oy - 52, 40, 50, K.ac, 'rx="5"') + ci(x, oy - 22, 14, K.sf) + ci(x, oy - 22, 9, K.at)
      + tx(ox, oy + 20, 'mattina', 'l sm') + tx(440, oy + 20, 'sera', 'r sm') + tx(240, 244, g ? 'lavatrice di giorno: energia gratis' : 'lavatrice di sera: energia comprata', 'b' + (g ? ' ok' : '')) + tx(240, 266, 'energia propria usata: ' + nf(lerp(30, 42, u)) + '%');
  };

  /* ---------- Copertina e festa ---------- */
  S.casa = t => {
    const lev = .5 + .4 * Math.sin(t * .6);
    return sole(66, 50, 24, t) + ray(92, 62, 226, 126, t) + ray(94, 52, 262, 106, t) + ray(86, 72, 204, 140, t) + suolo()
      + pg([[166, 160], [280, 92], [394, 160]], K.fr) + rc(186, 160, 188, 80, K.sf, sk(K.fr, 2)) + pg([[196, 144], [264, 103], [276, 112], [208, 153]], K.cell, sk(K.sf, 1.5))
      + rc(212, 184, 36, 32, K.sun, op(.55 + .4 * Math.sin(t * 2))) + rc(300, 184, 40, 56, K.ln) + batt(110, 192, 34, 44, lev) + flow([[186, 216], [146, 216]], t, K.ac, 3)
      + ln(440, 140, 440, 240, K.fr, 5) + ln(420, 158, 460, 158, K.fr, 4) + flow([[374, 200], [440, 160]], t, K.sun, 3) + tx(127, 262, 'batteria', 'sm') + tx(280, 262, 'casa', 'sm') + tx(440, 262, 'rete', 'sm');
  };
  S.festa = t => {
    const k = sm(seg(fr(t, 3), 0, .4)); let s = '';
    for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + t * .5, r1 = 72 + 8 * Math.sin(t * 3 + i), r2 = r1 + 26 * k; s += ln(240 + Math.cos(a) * r1, 120 + Math.sin(a) * r1 * .8, 240 + Math.cos(a) * r2, 120 + Math.sin(a) * r2 * .8, K.sun, 4); }
    return s + pan(205, 70, 70, 100, { c: 3, r: 5, s: K.sun }) + tx(240, 250, '+ 440 W accesi', 'big sun');
  };

  /* ---------- Motore ---------- */
  function monta(el, nome, args, titolo) {
    const fn = S[nome]; if (!fn) { el.hidden = true; return; }
    const fermo = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    el.innerHTML = `<svg class="an" viewBox="0 0 ${W} ${H}" role="img" aria-label="${String(titolo || 'Animazione').replace(/"/g, '&quot;')}"></svg><button type="button" class="an-btn">${fermo ? 'Avvia' : 'Pausa'}</button>`;
    const svg = el.firstChild, btn = el.lastChild; let t = fermo ? 2.6 : 0, prev = null, last = 0, pausa = fermo;
    const disegna = () => { svg.innerHTML = fn(t, args || {}); };
    btn.addEventListener('click', () => { pausa = !pausa; prev = null; btn.textContent = pausa ? 'Avvia' : 'Pausa'; });
    disegna();
    (function giro(ts) {
      if (!svg.isConnected) return;
      if (!pausa && !document.hidden) { if (prev != null) t += Math.min(.1, (ts - prev) / 1000); prev = ts; if (ts - last > 30) { last = ts; disegna(); } } else prev = null;
      requestAnimationFrame(giro);
    })(0);
  }
  window.ANIM = { monta, scene: S };
})();
