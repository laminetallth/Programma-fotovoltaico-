/* Laboratori interattivi. Modelli fisici semplificati, dichiarati tali nell'interfaccia. */
(function () {
  'use strict';
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const nf = (x, d = 0) => Number(x).toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });

  /* Modulo di riferimento del corso (vedi datasheet nel modulo 3) */
  const MOD = { pmax: 440, voc: 39.2, isc: 14.0, vmpp: 32.9, impp: 13.38, gP: -0.30, bV: -0.25, aI: 0.045, noct: 45, area: 1.953 };

  /* ---------- helper UI ---------- */
  const range = (id, label, min, max, step, val) =>
    `<div class="ctl"><label for="${id}">${label}</label><output for="${id}"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></div>`;
  const select = (id, label, opts, val) =>
    `<div class="ctl"><label for="${id}">${label}</label><span></span><select id="${id}">${opts.map(o => `<option value="${o[0]}"${String(o[0]) === String(val) ? ' selected' : ''}>${o[1]}</option>`).join('')}</select></div>`;
  const letture = items => `<dl class="letture">${items.map(i => `<div><dt>${i[1]}</dt><dd id="${i[0]}"${i[2] ? ' class="sun"' : ''}>–</dd></div>`).join('')}</dl>`;

  function mount(el, html, update) {
    el.innerHTML = html;
    const g = id => el.querySelector('#' + id);
    const api = {
      v: id => parseFloat(g(id).value), s: id => g(id).value, g,
      out: (id, txt) => { const o = el.querySelector(`output[for="${id}"]`); if (o) o.textContent = txt; },
      set: (id, html) => { const n = g(id); if (n) n.innerHTML = html; },
      setv: (id, val) => { g(id).value = val; }
    };
    const run = () => update(api);
    el.addEventListener('input', run);
    el.addEventListener('change', run);
    api.run = run;
    run();
    return api;
  }

  /* ---------- grafico SVG ---------- */
  const larg = () => (window.innerWidth || 1000) < 620 ? 380 : 640; // su telefono un viewBox più stretto tiene leggibili le etichette
  function chart(o) {
    const w = o.w || larg(), h = o.h || 300, L = o.L || 46, R = o.R || (o.y2 ? 50 : 26), T = 16, B = 38;
    const sx = x => L + (x - o.x[0]) / (o.x[1] - o.x[0]) * (w - L - R);
    const sy = (y, r) => { const a = r ? o.y2 : o.y; return h - B - (y - a[0]) / (a[1] - a[0]) * (h - T - B); };
    let s = `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${o.aria || 'Grafico'}">`;
    (o.yt || []).forEach(t => {
      s += `<line x1="${L}" x2="${w - R}" y1="${sy(t)}" y2="${sy(t)}" stroke="var(--line)" stroke-width="1"/>`;
      s += `<text x="${L - 6}" y="${sy(t) + 4}" text-anchor="end">${o.yf ? o.yf(t) : nf(t)}</text>`;
    });
    (o.y2t || []).forEach(t => { s += `<text x="${w - R + 6}" y="${sy(t, 1) + 4}" text-anchor="start">${nf(t)}</text>`; });
    (o.xt || []).forEach(t => {
      s += `<line x1="${sx(t)}" x2="${sx(t)}" y1="${h - B}" y2="${h - B + 4}" stroke="var(--frame)"/>`;
      s += `<text x="${sx(t)}" y="${h - B + 16}" text-anchor="middle">${o.xf ? o.xf(t) : nf(t)}</text>`;
    });
    s += `<line x1="${L}" x2="${w - R}" y1="${h - B}" y2="${h - B}" stroke="var(--frame)"/>`;
    if (o.xl) s += `<text x="${(L + w - R) / 2}" y="${h - 4}" text-anchor="middle">${o.xl}</text>`;
    if (o.yl) s += `<text x="${L}" y="11" text-anchor="start">${o.yl}</text>`;
    if (o.y2l) s += `<text x="${w - R}" y="11" text-anchor="end">${o.y2l}</text>`;
    (o.bands || []).forEach(b => { s += `<rect x="${sx(b.x0)}" y="${T}" width="${Math.max(0, sx(b.x1) - sx(b.x0))}" height="${h - T - B}" fill="${b.c}" opacity="${b.o || .15}"/>`; });
    (o.series || []).forEach(se => {
      if (!se.pts.length) return;
      const d = se.pts.map((p, i) => (i ? 'L' : 'M') + sx(p[0]).toFixed(1) + ' ' + sy(p[1], se.r).toFixed(1)).join(' ');
      if (se.fill) s += `<path d="${d} L${sx(se.pts[se.pts.length - 1][0]).toFixed(1)} ${sy(0, se.r)} L${sx(se.pts[0][0]).toFixed(1)} ${sy(0, se.r)} Z" fill="${se.c}" opacity="${se.fo || .22}" stroke="none"/>`;
      s += `<path d="${d}" fill="none" stroke="${se.c}" stroke-width="${se.sw || 2.2}" stroke-linejoin="round"${se.dash ? ` stroke-dasharray="${se.dash}"` : ''}/>`;
    });
    (o.vlines || []).forEach(v => { s += `<line x1="${sx(v.x)}" x2="${sx(v.x)}" y1="${T}" y2="${h - B}" stroke="${v.c || 'var(--ink)'}" stroke-width="1.2" stroke-dasharray="${v.dash || '3 3'}"/>`; if (v.t) s += `<text class="lbl" x="${sx(v.x) + (v.left ? -5 : 5)}" y="${T + 10}" text-anchor="${v.left ? 'end' : 'start'}">${v.t}</text>`; });
    (o.hlines || []).forEach(v => { s += `<line x1="${L}" x2="${w - R}" y1="${sy(v.y)}" y2="${sy(v.y)}" stroke="${v.c || 'var(--ink)'}" stroke-width="1.2"/>`; });
    (o.marks || []).forEach(m => {
      s += `<circle cx="${sx(m.x)}" cy="${sy(m.y, m.r2)}" r="${m.rr || 5}" fill="${m.c}" stroke="var(--surface)" stroke-width="2"/>`;
      if (m.t) s += `<text class="lbl" x="${sx(m.x) + (m.left ? -9 : 9)}" y="${sy(m.y, m.r2) + (m.dy || -8)}" text-anchor="${m.left ? 'end' : 'start'}">${m.t}</text>`;
    });
    if (o.extra) s += o.extra(sx, sy);
    return s + '</svg>';
  }

  /* ---------- modello solare ---------- */
  function sunPos(lat, doy, hour) {
    const d = rad(23.45) * Math.sin(rad(360 * (284 + doy) / 365));
    const h = rad(15 * (hour - 12)), p = rad(lat);
    const el = Math.asin(Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(h));
    const az = Math.atan2(Math.sin(h), Math.cos(h) * Math.sin(p) - Math.tan(d) * Math.cos(p)); // da Sud, Ovest positivo
    return { el, az };
  }
  /* kb: frazione di radiazione diretta che supera le nuvole; c: quota del resto che torna come diffusa */
  function planeIrr(lat, doy, hour, tilt, paz, kb = 1, c = 0) {
    const s = sunPos(lat, doy, hour);
    if (s.el <= 0.005) return { g: 0, gh: 0, el: deg(s.el), az: deg(s.az), inc: null };
    const sinEl = Math.sin(s.el);
    const am = 1 / (sinEl + 0.50572 * Math.pow(deg(s.el) + 6.07995, -1.6364));
    const dni0 = 1353 * Math.pow(0.7, Math.pow(am, 0.678));
    const dni = kb * dni0, dhi = 0.1 * dni0 + c * (1 - kb) * dni0 * sinEl, ghi = dni * sinEl + dhi;
    const b = rad(tilt);
    const cosInc = sinEl * Math.cos(b) + Math.cos(s.el) * Math.sin(b) * Math.cos(s.az - rad(paz));
    const g = dni * Math.max(0, cosInc) + dhi * (1 + Math.cos(b)) / 2 + ghi * 0.2 * (1 - Math.cos(b)) / 2;
    return { g, gh: ghi, el: deg(s.el), az: deg(s.az), inc: deg(Math.acos(clamp(cosInc, -1, 1))) };
  }
  function dayEnergy(lat, doy, tilt, paz, kb, c) { // kWh/m² sul piano e sull'orizzontale
    let e = 0, eh = 0;
    for (let t = 3; t <= 21; t += 0.25) { const r = planeIrr(lat, doy, t, tilt, paz, kb, c); e += r.g * 0.25; eh += r.gh * 0.25; }
    return { e: e / 1000, eh: eh / 1000 };
  }
  const DOY21 = [21, 52, 80, 111, 141, 172, 202, 233, 264, 294, 325, 355];
  const MESI = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
  const MESI3 = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
  const bussola = a => { const n = ['Sud', 'Sud-Ovest', 'Ovest', 'Nord-Ovest', 'Nord', 'Nord-Est', 'Est', 'Sud-Est']; return n[((Math.round(a / 45) % 8) + 8) % 8]; };
  const ora = t => { const h = Math.floor(t), m = Math.round((t - h) * 60); return h + ':' + String(m).padStart(2, '0'); };

  /* ---------- modello elettrico del modulo ---------- */
  const KA = -0.0005; // correzione termica del fattore di forma, tarata per dare circa -0,30 %/°C su Pmax
  let A0 = 2.0;
  function ivp(G, Tc) {
    const dT = Tc - 25, a = A0 * (1 + KA * dT) * (273.15 + Tc) / 298.15;
    const isc = MOD.isc * G / 1000 * (1 + MOD.aI * dT / 100);
    const voc = Math.max(0, MOD.voc * (1 + MOD.bV * dT / 100) + a * Math.log(Math.max(G, 1) / 1000));
    return { isc, voc, a };
  }
  const ivI = (p, V) => Math.max(0, p.isc * (1 - Math.exp((V - p.voc) / p.a)));
  function mpp(p) { let b = { v: 0, i: 0, p: 0 }; for (let k = 0; k <= 600; k++) { const V = p.voc * k / 600, I = ivI(p, V); if (V * I > b.p) b = { v: V, i: I, p: V * I }; } return b; }
  (function calib() { let lo = 0.8, hi = 4; for (let k = 0; k < 40; k++) { A0 = (lo + hi) / 2; if (mpp(ivp(1000, 25)).p > MOD.pmax) lo = A0; else hi = A0; } })();

  const SIMS = {};

  /* ================= 1. SOLE ================= */
  SIMS.sole = function (el) {
    const citta = [[46.5, 'Bolzano'], [45.5, 'Milano'], [44.5, 'Bologna'], [43.8, 'Firenze'], [41.9, 'Roma'], [40.8, 'Napoli'], [41.1, 'Bari'], [38.1, 'Palermo']];
    mount(el, `<div class="lab-grid"><div class="ctls">
      ${select('so-lat', 'Città', citta, 41.9)}
      ${range('so-mese', 'Mese (giorno 21)', 1, 12, 1, 6)}
      ${range('so-ora', 'Ora solare', 4, 20, 0.25, 12)}
      ${range('so-tilt', 'Inclinazione del modulo', 0, 90, 1, 30)}
      ${range('so-az', 'Orientamento del modulo', -180, 180, 5, 0)}
      </div><div style="display:grid;gap:14px">
      <div id="so-cielo"></div>
      <div class="legenda"><span><i style="background:var(--sun)"></i>Percorso del Sole oggi</span><span><i style="background:var(--frame)"></i>Solstizi ed equinozi</span><span><i style="background:var(--ac)"></i>Dove guarda il modulo</span></div>
      <div id="so-giorno"></div>
      <div class="legenda"><span><i style="background:var(--sun)"></i>Sul modulo</span><span><i style="background:var(--muted)"></i>Su piano orizzontale</span></div>
      </div></div>
      ${letture([['so-el', 'Altezza del Sole'], ['so-azs', 'Azimut del Sole'], ['so-inc', 'Angolo di incidenza'], ['so-g', 'Irraggiamento sul modulo', 1], ['so-e', 'Energia del giorno sul modulo', 1], ['so-eh', 'Energia del giorno in orizzontale']])}
      <p class="nota">Modello di cielo sereno, in ora solare (mezzogiorno = Sole a Sud). Le giornate reali con nuvole raccolgono meno.</p>`,
      a => {
        const lat = a.v('so-lat'), m = a.v('so-mese') - 1, doy = DOY21[m], t = a.v('so-ora'), tilt = a.v('so-tilt'), paz = a.v('so-az');
        a.out('so-mese', MESI[m]); a.out('so-ora', ora(t)); a.out('so-tilt', tilt + '°'); a.out('so-az', bussola(paz) + ' (' + (paz > 0 ? '+' : '') + paz + '°)');
        const now = planeIrr(lat, doy, t, tilt, paz);
        const arc = d => { const p = []; for (let h = 3; h <= 21; h += 0.2) { const s = sunPos(lat, d, h); if (s.el > 0) p.push([deg(s.az), deg(s.el)]); } return p; };
        const series = [{ pts: arc(172), c: 'var(--frame)', sw: 1.2, dash: '4 4' }, { pts: arc(80), c: 'var(--frame)', sw: 1.2, dash: '4 4' }, { pts: arc(355), c: 'var(--frame)', sw: 1.2, dash: '4 4' }, { pts: arc(doy), c: 'var(--sun)', sw: 2.6 }];
        const marks = [];
        if (now.el > 0) marks.push({ x: now.az, y: now.el, c: 'var(--sun)', rr: 9 });
        const pn = 90 - tilt, pazc = clamp(paz, -135, 135);
        a.set('so-cielo', chart({
          h: 290, x: [-135, 135], y: [0, 90], xt: [-90, -45, 0, 45, 90], xf: v => ({ '-90': 'Est', '-45': 'SE', '0': 'Sud', '45': 'SO', '90': 'Ovest' })[v], yt: [0, 30, 60, 90], yf: v => v + '°', yl: 'Altezza sull’orizzonte', series, marks, aria: 'Diagramma solare: percorso del Sole nel cielo',
          extra: (sx, sy) => Math.abs(paz) <= 135 ? `<g stroke="var(--ac)" stroke-width="2.2" fill="none"><circle cx="${sx(pazc)}" cy="${sy(pn)}" r="10"/><path d="M${sx(pazc) - 16} ${sy(pn)}h32M${sx(pazc)} ${sy(pn) - 16}v32"/></g>` : `<text class="lbl" x="${sx(0)}" y="${sy(84)}" text-anchor="middle">Il modulo guarda verso Nord, fuori dal diagramma</text>`
        }));
        const p1 = [], p2 = []; let gmax = 0;
        for (let h = 4; h <= 20; h += 0.25) { const r = planeIrr(lat, doy, h, tilt, paz); p1.push([h, r.g]); p2.push([h, r.gh]); gmax = Math.max(gmax, r.g, r.gh); }
        a.set('so-giorno', chart({ h: 220, x: [4, 20], y: [0, 1200], xt: [4, 8, 12, 16, 20], xf: v => v + ':00', yt: [0, 400, 800, 1200], yl: 'W/m²', series: [{ pts: p2, c: 'var(--muted)', sw: 1.6, dash: '5 4' }, { pts: p1, c: 'var(--sun)', fill: 1 }], vlines: [{ x: t }], aria: 'Irraggiamento nel corso della giornata' }));
        const de = dayEnergy(lat, doy, tilt, paz);
        a.set('so-el', now.el > 0 ? nf(now.el, 1) + '°' : 'Sotto l’orizzonte');
        a.set('so-azs', now.el > 0 ? nf(Math.abs(now.az), 0) + '° ' + (now.az < -2 ? 'Est' : now.az > 2 ? 'Ovest' : '(Sud)') : '–');
        a.set('so-inc', now.inc == null ? '–' : now.inc > 90 ? 'Sole dietro il modulo' : nf(now.inc, 0) + '°');
        a.set('so-g', nf(now.g, 0) + '<small>W/m²</small>');
        a.set('so-e', nf(de.e, 2) + '<small>kWh/m²</small>');
        a.set('so-eh', nf(de.eh, 2) + '<small>kWh/m²</small>');
      });
  };

  /* ================= 2. CELLA ================= */
  SIMS.cella = function (el) {
    const api = mount(el, `<canvas class="scene" id="ce-cv" width="1280" height="640" role="img" aria-label="Animazione: fotoni che liberano elettroni in una cella di silicio"></canvas>
      <div class="lab-grid"><div class="ctls">${range('ce-g', 'Luce', 0, 1000, 50, 800)}</div>
      ${letture([['ce-i', 'Corrente (cella da 182 mm)', 1], ['ce-v', 'Tensione a vuoto'], ['ce-n', 'Elettroni liberati']])}</div>
      <p class="nota">Schema non in scala: nella realtà lo strato n è spesso meno di un millesimo di millimetro e gli elettroni liberati ogni secondo sono miliardi di miliardi.</p>`,
      a => {
        const G = a.v('ce-g'); a.out('ce-g', G + ' W/m²');
        a.set('ce-i', nf(14.0 * G / 1000, 1) + '<small>A</small>');
        a.set('ce-v', G < 1 ? '0<small>V</small>' : nf(0.725 + 0.0257 * Math.log(G / 1000), 2).replace('.', ',') + '<small>V</small>');
      });
    const cv = api.g('ce-cv'), cx = cv.getContext('2d'), W = 1280, H = 640;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let photons = [], carriers = [], loop = [], count = 0, last = 0, acc = 0, col = {};
    const top = 190, junc = 268, bot = 520, x0 = 90, x1 = 900;
    const readCol = () => { const cs = getComputedStyle(document.documentElement); ['--ink', '--muted', '--sun', '--ac', '--bad', '--cell', '--line', '--frame', '--surface', '--surface-2'].forEach(k => col[k] = cs.getPropertyValue(k).trim()); };
    function spawn() { const x = x0 + 30 + Math.random() * (x1 - x0 - 60); photons.push({ x, y: 20, dep: junc - 40 + Math.random() * 150 }); }
    function step(dt, G) {
      acc += dt * G / 1000 * 9; while (acc > 1) { spawn(); acc -= 1; }
      photons.forEach(p => { p.y += 420 * dt; if (p.y >= p.dep) { p.dead = 1; count++; carriers.push({ x: p.x, y: p.dep, k: 'e' }, { x: p.x, y: p.dep, k: 'h' }); } });
      photons = photons.filter(p => !p.dead);
      carriers.forEach(c => { if (c.k === 'e') { c.y -= 150 * dt; if (c.y <= top + 6) { c.dead = 1; loop.push({ s: 0 }); } } else { c.y += 110 * dt; if (c.y >= bot - 6) c.dead = 1; } });
      carriers = carriers.filter(c => !c.dead);
      loop.forEach(l => l.s += dt * 0.55); loop = loop.filter(l => l.s < 1);
    }
    function path(s) { // circuito esterno: dal contatto superiore, a destra, giù, al contatto inferiore
      const pts = [[x1, top - 14], [1130, top - 14], [1130, bot + 22], [x1, bot + 22]], seg = [230, bot + 36 - top, 230], tot = seg[0] + seg[1] + seg[2];
      let d = s * tot, i = 0; while (i < 2 && d > seg[i]) { d -= seg[i]; i++; }
      const a = pts[i], b = pts[i + 1], f = d / seg[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    }
    function draw(G) {
      cx.clearRect(0, 0, W, H); cx.lineWidth = 2; cx.font = '600 22px "IBM Plex Mono", monospace';
      cx.fillStyle = col['--ac']; cx.globalAlpha = .28; cx.fillRect(x0, top, x1 - x0, junc - top); cx.globalAlpha = 1;
      cx.fillStyle = col['--cell']; cx.globalAlpha = .55; cx.fillRect(x0, junc, x1 - x0, bot - junc); cx.globalAlpha = 1;
      cx.setLineDash([10, 8]); cx.strokeStyle = col['--ink']; cx.beginPath(); cx.moveTo(x0, junc); cx.lineTo(x1, junc); cx.stroke(); cx.setLineDash([]);
      cx.fillStyle = col['--frame']; for (let x = x0; x < x1; x += 135) cx.fillRect(x, top - 14, 60, 14); cx.fillRect(x1 - 60, top - 14, 60, 14); cx.fillRect(x0, bot, x1 - x0, 16);
      cx.fillStyle = col['--ink']; cx.fillText('strato n', x0 + 14, top + 32); cx.fillText('strato p', x0 + 14, bot - 20); cx.fillText('giunzione p-n', x0 + 14, junc + 28);
      cx.fillStyle = col['--muted']; cx.fillText('contatti frontali', x0, top - 28); cx.fillText('contatto posteriore', x0, bot + 44); cx.fillText('luce', x0, 40);
      cx.strokeStyle = col['--ink']; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x1, top - 7); cx.lineTo(1130, top - 7); cx.lineTo(1130, bot + 8); cx.lineTo(x1, bot + 8); cx.stroke();
      const lit = G / 1000; cx.beginPath(); cx.arc(1130, (top + bot) / 2, 46, 0, 7); cx.fillStyle = col['--surface']; cx.fill(); cx.stroke();
      cx.globalAlpha = lit; cx.fillStyle = col['--sun']; cx.beginPath(); cx.arc(1130, (top + bot) / 2, 44, 0, 7); cx.fill(); cx.globalAlpha = 1;
      cx.fillStyle = col['--muted']; cx.textAlign = 'right'; cx.fillText('carico', 1070, (top + bot) / 2 + 8); cx.textAlign = 'left';
      cx.strokeStyle = col['--sun']; cx.lineWidth = 3;
      photons.forEach(p => { cx.beginPath(); for (let k = 0; k <= 36; k += 4) { const yy = p.y - k, xx = p.x + Math.sin((p.y - k) / 7) * 5; k ? cx.lineTo(xx, yy) : cx.moveTo(xx, yy); } cx.stroke(); });
      carriers.forEach(c => { cx.beginPath(); cx.arc(c.x, c.y, 8, 0, 7); if (c.k === 'e') { cx.fillStyle = col['--ac']; cx.fill(); } else { cx.strokeStyle = col['--bad']; cx.lineWidth = 3; cx.stroke(); } });
      cx.fillStyle = col['--ac']; loop.forEach(l => { const p = path(l.s); cx.beginPath(); cx.arc(p[0], p[1] + 7, 8, 0, 7); cx.fill(); });
      cx.fillStyle = col['--ac']; cx.beginPath(); cx.arc(960, 36, 8, 0, 7); cx.fill(); cx.fillStyle = col['--muted']; cx.fillText('elettrone', 978, 44);
      cx.strokeStyle = col['--bad']; cx.lineWidth = 3; cx.beginPath(); cx.arc(960, 72, 8, 0, 7); cx.stroke(); cx.fillText('lacuna', 978, 80);
    }
    function frame(ts) {
      if (!cv.isConnected) return;
      const dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts;
      const G = parseFloat(api.g('ce-g').value);
      step(dt, G); readCol(); draw(G); api.set('ce-n', nf(count));
      requestAnimationFrame(frame);
    }
    readCol();
    if (reduce) { for (let k = 0; k < 90; k++) step(0.03, 800); draw(800); api.set('ce-n', nf(count)); el.addEventListener('input', () => { readCol(); draw(parseFloat(api.g('ce-g').value)); }); }
    else requestAnimationFrame(frame);
  };

  /* ================= 3. CURVA I-V ================= */
  SIMS.curvaiv = function (el) {
    const stc = ivp(1000, 25), stcPts = []; for (let k = 0; k <= 120; k++) { const V = stc.voc * k / 120; stcPts.push([V, ivI(stc, V)]); }
    const api = mount(el, `<div class="lab-grid"><div class="ctls">
      ${range('iv-g', 'Irraggiamento', 100, 1200, 50, 1000)}
      ${range('iv-t', 'Temperatura della cella', -10, 85, 1, 25)}
      <div class="chips"><button class="chip" data-p="1000,25">Targa STC</button><button class="chip" data-p="1000,65">Estate, mezzogiorno</button><button class="chip" data-p="600,8">Inverno limpido</button><button class="chip" data-p="150,18">Cielo coperto</button></div>
      <p class="nota" id="iv-aria"></p></div>
      <div style="display:grid;gap:10px"><div id="iv-ch"></div>
      <div class="legenda"><span><i style="background:var(--ac)"></i>Corrente (I-V)</span><span><i style="background:var(--sun)"></i>Potenza (P-V)</span><span><i style="background:var(--frame)"></i>Targa STC</span></div></div></div>
      ${letture([['iv-voc', 'Voc, tensione a vuoto'], ['iv-isc', 'Isc, corto circuito'], ['iv-vm', 'Vmpp'], ['iv-im', 'Impp'], ['iv-p', 'Potenza massima', 1], ['iv-pp', 'Rispetto alla targa']])}`,
      a => {
        const G = a.v('iv-g'), T = a.v('iv-t'); a.out('iv-g', G + ' W/m²'); a.out('iv-t', T + ' °C');
        const p = ivp(G, T), m = mpp(p), pts = [], pw = [];
        for (let k = 0; k <= 160; k++) { const V = p.voc * k / 160, I = ivI(p, V); pts.push([V, I]); pw.push([V, V * I]); }
        a.set('iv-ch', chart({ h: 320, x: [0, 46], y: [0, 18], y2: [0, 540], xt: [0, 10, 20, 30, 40], yt: [0, 6, 12, 18], y2t: [0, 180, 360, 540], xl: 'Tensione (V)', yl: 'Corrente (A)', y2l: 'Potenza (W)',
          series: [{ pts: stcPts, c: 'var(--frame)', sw: 1.4, dash: '5 4' }, { pts: pw, c: 'var(--sun)', r: 1, fill: 1, fo: .14 }, { pts, c: 'var(--ac)' }],
          marks: [{ x: m.v, y: m.i, c: 'var(--ac)' }, { x: m.v, y: m.p, r2: 1, c: 'var(--sun)', t: 'MPP ' + nf(m.p, 0) + ' W', left: m.v > 30 }], aria: 'Curva corrente-tensione e potenza del modulo' }));
        a.set('iv-voc', nf(p.voc, 1) + '<small>V</small>'); a.set('iv-isc', nf(p.isc, 1) + '<small>A</small>');
        a.set('iv-vm', nf(m.v, 1) + '<small>V</small>'); a.set('iv-im', nf(m.i, 1) + '<small>A</small>');
        a.set('iv-p', nf(m.p, 0) + '<small>W</small>'); a.set('iv-pp', nf(m.p / MOD.pmax * 100, 0) + '<small>%</small>');
        a.set('iv-aria', 'A ' + G + ' W/m² la cella arriva a ' + T + ' °C quando l’aria è a circa ' + nf(T - (MOD.noct - 20) / 800 * G, 0) + ' °C.');
      });
    el.addEventListener('click', e => { const b = e.target.closest('.chip[data-p]'); if (!b) return; const [g, t] = b.dataset.p.split(','); api.setv('iv-g', g); api.setv('iv-t', t); api.run(); });
  };

  /* ================= 4. OMBRE ================= */
  function serie(subs, bypass) { // subs: fattori di luce per sottostringa. Ritorna curva [V,P] e massimo
    const p0 = ivp(1000, 25), vS = p0.voc / 3, aS = p0.a / 3, pts = []; let best = { p: 0, v: 0 };
    const imax = bypass ? p0.isc : Math.min(...subs) * p0.isc;
    const Is = []; for (let k = 0; k <= 400; k++) Is.push(imax * k / 400);
    [...new Set(subs)].forEach(g => { const ig = p0.isc * g; if (ig <= imax + 1e-9) for (let k = 1; k <= 60; k++) Is.push(ig * (1 - 0.05 * Math.pow(0.85, k))); }); // più punti dove la tensione crolla
    for (const I of Is) {
      let V = 0;
      for (const g of subs) { const ig = p0.isc * g; let v = I < ig ? vS + aS * Math.log(g) + aS * Math.log(1 - I / ig) : -1e9; V += bypass ? Math.max(-0.5, v) : Math.max(0, v); }
      if (V > 0) { pts.push([V, V * I]); if (V * I > best.p) best = { p: V * I, v: V }; }
    }
    if (bypass) pts.push([0, 0]);
    pts.sort((a, b) => a[0] - b[0]); return { pts, best };
  }
  SIMS.ombre = function (el) {
    const N = 6; let sh = new Array(N * 3).fill(false);
    const pieno = serie(new Array(N * 3).fill(1), true).best.p;
    el.innerHTML = `<div class="chips"><button class="chip" data-o="0">Nessuna ombra</button><button class="chip" data-o="1">Antenna: 1 zona</button><button class="chip" data-o="2">Tre moduli, 1 zona ciascuno</button><button class="chip" data-o="3">Un modulo intero</button><button class="chip" data-o="4">Fascia bassa su 3 moduli</button><button class="chip" data-o="5">Velo di rami su 2 moduli</button></div>
      <div class="campo" id="om-campo">${Array.from({ length: N }, (_, m) => `<div class="modulo">${[0, 1, 2].map(s => `<button type="button" aria-pressed="false" data-i="${m * 3 + s}" aria-label="Modulo ${m + 1}, sottostringa ${s + 1}"></button>`).join('')}</div>`).join('')}</div>
      <div class="ctls" style="max-width:320px">${range('om-s', 'Luce che attraversa l’ombra', 10, 80, 5, 15)}</div>
      <p class="nota">Tocca le zone per ombreggiarle. Un’ombra netta (camino, muro) lascia passare il 10–20% della luce; rami, foschia o sporco ne lasciano passare molta di più.</p>
      <div class="lab-grid"><div class="barre" id="om-barre"></div><div style="display:grid;gap:8px"><div id="om-ch"></div><div class="legenda"><span><i style="background:var(--ac)"></i>Curva P-V della stringa con diodi di bypass</span></div></div></div>
      <div id="om-esito"></div>`;
    const upd = () => {
      el.querySelectorAll('#om-campo button').forEach(b => b.setAttribute('aria-pressed', sh[+b.dataset.i]));
      const S = parseFloat(el.querySelector('#om-s').value) / 100; el.querySelector('output[for="om-s"]').textContent = Math.round(S * 100) + '%';
      const subs = sh.map(x => x ? S : 1);
      const senza = serie(subs, false).best.p, con = serie(subs, true);
      let opt = 0; for (let m = 0; m < N; m++) opt += serie(subs.slice(m * 3, m * 3 + 3), true).best.p; opt *= 0.99;
      const nSh = sh.filter(Boolean).length;
      const row = (c, t, v, n) => `<div class="barra ${c}"><b>${t}</b><span class="v">${nf(v, 0)} W · ${nf(v / pieno * 100, 0)}%</span><div class="t"><span style="width:${clamp(v / pieno * 100, 0, 100)}%"></span></div>${n ? `<span class="nota" style="grid-column:1/-1">${n}</span>` : ''}</div>`;
      el.querySelector('#om-barre').innerHTML = row('b0', 'Senza diodi di bypass', senza, 'La zona più debole frena tutti. È anche la gobba di destra, dove resta un inverter senza scansione.') + row('b2', 'Inverter di stringa con bypass', con.best.p, 'Il caso normale, con inverter capace di scansione.') + row('b3', 'Ottimizzatori o microinverter', opt, 'Ogni modulo lavora al proprio massimo (−1% di elettronica).');
      el.querySelector('#om-ch').innerHTML = chart({ h: 250, x: [0, 240], y: [0, 2800], xt: [0, 60, 120, 180, 240], yt: [0, 700, 1400, 2100, 2800], xl: 'Tensione di stringa (V)', yl: 'Potenza (W)', series: [{ pts: con.pts, c: 'var(--ac)', fill: 1, fo: .12 }], marks: [{ x: con.best.v, y: con.best.p, c: 'var(--sun)', t: 'massimo globale', left: con.best.v > 120 }], aria: 'Curva potenza-tensione della stringa' });
      const d = opt - con.best.p;
      el.querySelector('#om-esito').innerHTML = nSh === 0 ? `<p class="esito ok">Nessuna ombra: le tre architetture si equivalgono. La stringa semplice è la scelta giusta.</p>` : `<p class="esito warn">${nSh === 1 ? '1 zona' : nSh + ' zone'} in ombra su 18 (${nf(nSh / 18 * 100, 0)}% della superficie). La stringa con bypass perde il ${nf((1 - con.best.p / pieno) * 100, 0)}%. ${d > 15 ? `Gli ottimizzatori recupererebbero ${nf(d, 0)} W: qui l’elettronica di modulo ha senso.` : 'Qui gli ottimizzatori non recuperano nulla: i diodi di bypass fanno già lo stesso lavoro.'}</p>`;
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('#om-campo button'); if (b) { sh[+b.dataset.i] = !sh[+b.dataset.i]; upd(); return; }
      const c = e.target.closest('.chip[data-o]'); if (!c) return;
      sh.fill(false); const o = +c.dataset.o; el.querySelector('#om-s').value = o === 5 ? 60 : 15;
      if (o === 1) sh[4] = true; if (o === 2) { sh[1] = sh[7] = sh[13] = true; } if (o === 3) { sh[6] = sh[7] = sh[8] = true; } if (o === 4) for (let i = 0; i < 9; i++) sh[i] = true; if (o === 5) for (let i = 0; i < 6; i++) sh[i] = true;
      upd();
    });
    el.addEventListener('input', upd);
    upd();
  };

  /* ================= 5. STRINGA ================= */
  SIMS.stringa = function (el) {
    const INV = { a: { n: 'Monofase 3 kW', vmax: 600, m0: 80, m1: 550, imax: 16, isc: 20, pac: 3000 }, b: { n: 'Monofase ibrido 6 kW', vmax: 600, m0: 90, m1: 550, imax: 16, isc: 20, pac: 6000 }, c: { n: 'Trifase 10 kW', vmax: 1000, m0: 160, m1: 850, imax: 20, isc: 30, pac: 10000 } };
    mount(el, `<div class="lab-grid"><div class="ctls">
      ${select('st-inv', 'Inverter', Object.keys(INV).map(k => [k, INV[k].n]), 'b')}
      ${range('st-n', 'Moduli in serie', 3, 26, 1, 12)}
      ${range('st-s', 'Stringhe uguali (una per MPPT)', 1, 2, 1, 1)}
      ${range('st-tmin', 'Temperatura minima del sito', -25, 5, 1, -10)}
      ${range('st-tmax', 'Temperatura massima dell’aria', 25, 45, 1, 40)}
      </div><div style="display:grid;gap:14px"><div id="st-bar"></div><ul class="checks" id="st-checks"></ul></div></div>
      ${letture([['st-voc', 'Voc massima (a freddo)'], ['st-vmin', 'Vmpp minima (a caldo)'], ['st-vmax', 'Vmpp massima (a freddo)'], ['st-i', 'Isc a caldo'], ['st-p', 'Potenza moduli', 1], ['st-r', 'Rapporto DC/AC']])}
      <div id="st-esito"></div>
      <p class="nota">Temperatura di cella a caldo = aria + 30 °C. Per Vmpp si usa per prudenza il coefficiente di potenza (−0,30 %/°C). In un progetto reale usa sempre i dati del manuale dell’inverter.</p>`,
      a => {
        const inv = INV[a.s('st-inv')], n = a.v('st-n'), ns = a.v('st-s'), tmin = a.v('st-tmin'), tmax = a.v('st-tmax'), tc = tmax + 30;
        a.out('st-n', n); a.out('st-s', ns); a.out('st-tmin', tmin + ' °C'); a.out('st-tmax', tmax + ' °C');
        const voc = n * MOD.voc * (1 + MOD.bV * (tmin - 25) / 100), vmin = n * MOD.vmpp * (1 + MOD.gP * (tc - 25) / 100), vmax = n * MOD.vmpp * (1 + MOD.gP * (tmin - 25) / 100);
        const isc = MOD.isc * (1 + MOD.aI * (tc - 25) / 100), pdc = n * ns * MOD.pmax, r = pdc / inv.pac;
        const ck = [
          [voc <= inv.vmax, 'A freddo', `Voc massima ${nf(voc, 0)} V ${voc <= inv.vmax ? 'sotto' : 'OLTRE'} il limite di ${inv.vmax} V${voc > inv.vmax ? ': l’inverter si danneggia.' : '.'}`],
          [vmin >= inv.m0, 'A caldo', `Vmpp minima ${nf(vmin, 0)} V ${vmin >= inv.m0 ? 'sopra' : 'SOTTO'} il minimo MPPT di ${inv.m0} V.`],
          [vmax <= inv.m1, 'MPPT', `Vmpp massima ${nf(vmax, 0)} V ${vmax <= inv.m1 ? 'dentro' : 'fuori dal'} campo MPPT (fino a ${inv.m1} V).`],
          [isc <= inv.isc && MOD.impp <= inv.imax, 'Corrente', `Isc ${nf(isc, 1)} A e Impp ${nf(MOD.impp, 1)} A contro i limiti di ${inv.isc} A e ${inv.imax} A.`]
        ];
        const okAll = ck.every(c => c[0]);
        a.set('st-checks', ck.map(c => `<li class="${c[0] ? 'ok' : 'bad'}"><span class="tag">${c[0] ? 'OK' : 'NO'}</span><span><b>${c[1]}.</b> ${c[2]}</span></li>`).join('') +
          `<li class="${r > 1.35 || r < 0.75 ? 'warn' : 'ok'}"><span class="tag">${r > 1.35 || r < 0.75 ? 'NOTA' : 'OK'}</span><span><b>Taglia.</b> ${nf(pdc / 1000, 2)} kWp su ${nf(inv.pac / 1000, 0)} kW: DC/AC ${nf(r, 2)}${r > 1.35 ? ', clipping elevato.' : r < 0.75 ? ', inverter sovradimensionato.' : '.'}</span></li>`);
        const X = inv.vmax * 1.15, w = larg(), h = 120, sx = v => 10 + clamp(v, 0, X) / X * (w - 20);
        a.set('st-bar', `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Tensione di stringa rispetto ai limiti dell'inverter">
          <rect x="10" y="44" width="${w - 20}" height="26" fill="var(--surface-2)" stroke="var(--line)"/>
          <rect x="${sx(inv.m0)}" y="44" width="${sx(inv.m1) - sx(inv.m0)}" height="26" fill="var(--ok)" opacity=".22"/>
          <rect x="${sx(inv.vmax)}" y="44" width="${w - 10 - sx(inv.vmax)}" height="26" fill="var(--bad)" opacity=".3"/>
          <line x1="${sx(inv.vmax)}" x2="${sx(inv.vmax)}" y1="36" y2="78" stroke="var(--bad)" stroke-width="2.5"/>
          <rect x="${sx(vmin)}" y="51" width="${Math.max(3, sx(voc) - sx(vmin))}" height="12" rx="2" fill="${okAll ? 'var(--sun)' : 'var(--bad)'}"/>
          <text x="${sx((inv.m0 + inv.m1) / 2)}" y="30" text-anchor="middle">campo MPPT ${inv.m0}–${inv.m1} V</text>
          <text x="${sx(inv.vmax)}" y="94" text-anchor="middle" class="lbl">max ${inv.vmax} V</text>
          <text x="${clamp((sx(vmin) + sx(voc)) / 2, 132, w - 132)}" y="114" text-anchor="middle" class="lbl">stringa: ${nf(vmin, 0)} V a caldo, ${nf(voc, 0)} V a freddo</text></svg>`);
        a.set('st-voc', nf(voc, 0) + '<small>V</small>'); a.set('st-vmin', nf(vmin, 0) + '<small>V</small>'); a.set('st-vmax', nf(vmax, 0) + '<small>V</small>');
        a.set('st-i', nf(isc, 1) + '<small>A</small>'); a.set('st-p', nf(pdc / 1000, 2) + '<small>kWp</small>'); a.set('st-r', nf(r, 2));
        const nmax = Math.floor(inv.vmax / (MOD.voc * (1 + MOD.bV * (tmin - 25) / 100))), nmin = Math.ceil(inv.m0 / (MOD.vmpp * (1 + MOD.gP * (tc - 25) / 100)));
        a.set('st-esito', `<p class="esito ${okAll ? 'ok' : 'bad'}">${okAll ? 'Stringa compatibile.' : 'Stringa non compatibile.'} Con queste temperature questo inverter accetta da ${nmin} a ${nmax} moduli in serie.</p>`);
      });
  };

  /* ================= 6. ACCUMULO ================= */
  SIMS.accumulo = function (el) {
    const ST = { inv: { n: 'Inverno', a: 7.6, b: 16.6, y: 1.5 }, mez: { n: 'Primavera / autunno', a: 6.2, b: 18.4, y: 3.9 }, est: { n: 'Estate', a: 4.9, b: 19.6, y: 5.8 } };
    const PF = { fuori: [.25, .22, .2, .2, .2, .25, .6, 1, .7, .3, .25, .25, .3, .35, .28, .28, .35, .6, 1, 1.3, 1.35, 1.1, .7, .4], casa: [.25, .22, .2, .2, .2, .25, .5, .8, .8, .7, .7, .8, 1.1, 1, .7, .6, .6, .7, 1, 1.2, 1.2, 1, .7, .4] };
    mount(el, `<div class="lab-grid"><div class="ctls">
      ${range('ac-kwp', 'Potenza dei moduli', 1, 10, 0.5, 4.5)}
      ${range('ac-cons', 'Consumo della giornata', 4, 30, 1, 12)}
      ${range('ac-bat', 'Batteria (capacità utile)', 0, 20, 1, 5)}
      ${select('ac-st', 'Stagione', Object.keys(ST).map(k => [k, ST[k].n]), 'mez')}
      ${select('ac-pf', 'Abitudini', [['fuori', 'Fuori casa di giorno'], ['casa', 'In casa di giorno']], 'fuori')}
      </div><div style="display:grid;gap:10px"><div id="ac-ch"></div>
      <div class="legenda"><span><i style="background:var(--sun)"></i>Produzione FV</span><span><i style="background:var(--ink)"></i>Consumo</span><span><i style="background:var(--ac)"></i>Carica batteria (asse destro)</span></div>
      <div class="barre" id="ac-mix"></div></div></div>
      ${letture([['ac-prod', 'Prodotta'], ['ac-imm', 'Immessa in rete'], ['ac-prel', 'Prelevata dalla rete'], ['ac-auto', 'Autoconsumo', 1], ['ac-suff', 'Autosufficienza', 1]])}
      <p class="nota">Giornata serena tipo per il Centro Italia. Batteria con rendimento di andata e ritorno del 90% e potenza massima di 3–5 kW.</p>`,
      a => {
        const kwp = a.v('ac-kwp'), cons = a.v('ac-cons'), cap = a.v('ac-bat'), st = ST[a.s('ac-st')], pf = PF[a.s('ac-pf')];
        a.out('ac-kwp', nf(kwp, 1) + ' kWp'); a.out('ac-cons', cons + ' kWh'); a.out('ac-bat', cap + ' kWh');
        const dt = 0.25, n = 96, pv = [], ld = [];
        let s = 0; for (let k = 0; k < n; k++) { const t = k * dt + dt / 2; const x = t > st.a && t < st.b ? Math.pow(Math.sin(Math.PI * (t - st.a) / (st.b - st.a)), 1.4) : 0; pv.push(x); s += x * dt; }
        for (let k = 0; k < n; k++) pv[k] *= kwp * st.y / s;
        const sl = pf.reduce((x, y) => x + y, 0); for (let k = 0; k < n; k++) { const t = k * dt, h = Math.floor(t), f = t - h; ld.push((pf[h] * (1 - f) + pf[(h + 1) % 24] * f) * cons / sl); }
        const pmax = cap <= 7 ? 3 : 5, eff = 0.95; let soc = cap * 0.2, res;
        for (let giro = 0; giro < 3; giro++) {
          res = { imm: 0, prel: 0, dir: 0, bat: 0, soc: [] };
          for (let k = 0; k < n; k++) {
            const d = pv[k] - ld[k]; res.dir += Math.min(pv[k], ld[k]) * dt;
            if (d >= 0) { const ch = Math.min(d, pmax, cap > 0 ? (cap - soc) / eff / dt : 0); soc += ch * eff * dt; res.imm += (d - ch) * dt; }
            else { const dis = Math.min(-d, pmax, cap > 0 ? soc * eff / dt : 0); soc -= dis / eff * dt; res.bat += dis * dt; res.prel += (-d - dis) * dt; }
            res.soc.push([k * dt + dt, cap > 0 ? soc / cap * 100 : 0]);
          }
        }
        const prod = pv.reduce((x, y) => x + y, 0) * dt, ctot = ld.reduce((x, y) => x + y, 0) * dt;
        const ymax = Math.max(2, Math.ceil(Math.max(...pv, ...ld) * 1.05 / 2) * 2);
        const yt = [0, ymax / 4, ymax / 2, ymax * 3 / 4, ymax];
        const ser = [{ pts: pv.map((v, k) => [k * dt + dt / 2, v]), c: 'var(--sun)', fill: 1, fo: .25 }, { pts: ld.map((v, k) => [k * dt + dt / 2, v]), c: 'var(--ink)', sw: 2 }];
        if (cap > 0) ser.push({ pts: res.soc, c: 'var(--ac)', r: 1, sw: 1.8, dash: '6 4' });
        a.set('ac-ch', chart({ h: 290, x: [0, 24], y: [0, ymax], y2: [0, 100], xt: [0, 6, 12, 18, 24], xf: v => v + ':00', yt, yf: v => nf(v, Number.isInteger(v) ? 0 : 1), y2t: cap > 0 ? [0, 50, 100] : [], yl: 'kW', y2l: cap > 0 ? 'Batteria %' : '', series: ser, aria: 'Produzione, consumo e carica della batteria nelle 24 ore' }));
        const auto = prod > 0 ? (prod - res.imm) / prod : 0, suff = (ctot - res.prel) / ctot;
        const mix = (c, t, v) => `<div class="barra ${c}"><b>${t}</b><span class="v">${nf(v, 1)} kWh · ${nf(v / ctot * 100, 0)}%</span><div class="t"><span style="width:${clamp(v / ctot * 100, 0, 100)}%"></span></div></div>`;
        a.set('ac-mix', mix('', 'Consumo coperto dal Sole in diretta', res.dir) + mix('b2', 'Coperto dalla batteria', res.bat) + mix('b0', 'Comprato dalla rete', res.prel));
        a.set('ac-prod', nf(prod, 1) + '<small>kWh</small>'); a.set('ac-imm', nf(res.imm, 1) + '<small>kWh</small>'); a.set('ac-prel', nf(res.prel, 1) + '<small>kWh</small>');
        a.set('ac-auto', nf(auto * 100, 0) + '<small>%</small>'); a.set('ac-suff', nf(suff * 100, 0) + '<small>%</small>');
      });
  };

  /* ================= 7. CAVI ================= */
  SIMS.cavi = function (el) {
    const SEZ = [1.5, 2.5, 4, 6, 10, 16, 25], IZ = { 1.5: 15, 2.5: 21, 4: 28, 6: 36, 10: 50, 16: 68, 25: 89 }, RHO = 0.021;
    mount(el, `<div class="lab-grid"><div class="ctls">
      ${select('cv-tipo', 'Tipo di linea', [['dc', 'DC, stringa fotovoltaica'], ['mono', 'AC monofase'], ['tri', 'AC trifase']], 'dc')}
      ${range('cv-i', 'Corrente', 1, 63, 0.1, 13.4)}
      ${range('cv-v', 'Tensione', 100, 1000, 5, 395)}
      ${range('cv-l', 'Lunghezza (sola andata)', 1, 150, 1, 30)}
      ${select('cv-s', 'Sezione del cavo', SEZ.map(s => [s, String(s).replace('.', ',') + ' mm²']), 4)}
      </div><div style="display:grid;gap:14px">
      ${letture([['cv-dv', 'Caduta di tensione'], ['cv-dp', 'Caduta percentuale', 1], ['cv-pw', 'Potenza persa nel cavo'], ['cv-min', 'Sezione minima per restare entro 1,5%']])}
      <div class="formula" id="cv-f"></div><div id="cv-esito"></div></div></div>
      <p class="nota">Resistività del rame a caldo 0,021 Ω·mm²/m. La portata indicata è indicativa (posa in tubo, 30 °C): la scelta finale segue le tabelle CEI-UNEL e le condizioni reali di posa.</p>`,
      a => {
        const tipo = a.s('cv-tipo'), I = a.v('cv-i'), V = a.v('cv-v'), L = a.v('cv-l'), S = a.v('cv-s'), k = tipo === 'tri' ? Math.sqrt(3) : 2;
        a.out('cv-i', nf(I, 1) + ' A'); a.out('cv-v', V + ' V'); a.out('cv-l', L + ' m');
        const dv = k * L * I * RHO / S, dp = dv / V * 100, pw = (tipo === 'tri' ? 3 : 2) * L * RHO / S * I * I;
        const min = SEZ.find(s => k * L * I * RHO / s / V * 100 <= 1.5 && IZ[s] >= I);
        a.set('cv-dv', nf(dv, 1) + '<small>V</small>'); a.set('cv-dp', nf(dp, 2) + '<small>%</small>'); a.set('cv-pw', nf(pw, 0) + '<small>W</small>');
        a.set('cv-min', min ? String(min).replace('.', ',') + '<small>mm²</small>' : 'oltre 25<small>mm²</small>');
        a.set('cv-f', `ΔV = ${tipo === 'tri' ? '1,73' : '2'} × ${L} × ${nf(I, 1)} × 0,021 ÷ ${String(S).replace('.', ',')} = ${nf(dv, 1)} V`);
        const port = IZ[S] < I;
        a.set('cv-esito', port ? `<p class="esito bad">Sezione insufficiente: la portata indicativa di ${IZ[S]} A è inferiore alla corrente di ${nf(I, 1)} A.</p>` : dp <= 1 ? `<p class="esito ok">Ottimo: caduta entro l’1%.</p>` : dp <= 2 ? `<p class="esito warn">Accettabile: fra 1% e 2%. Con una sezione più grande perderesti meno energia ogni giorno.</p>` : `<p class="esito bad">Troppo: oltre il 2%. Aumenta la sezione o accorcia il percorso.</p>`);
      });
  };

  /* ================= 8. PROGETTO ================= */
  const CITTA = { Bolzano: [46.5, 1200, 'n'], Torino: [45.1, 1250, 'n'], Milano: [45.5, 1200, 'n'], Venezia: [45.4, 1200, 'n'], Bologna: [44.5, 1260, 'n'], Genova: [44.4, 1300, 'c'], Firenze: [43.8, 1320, 'c'], Ancona: [43.6, 1320, 'c'], Roma: [41.9, 1450, 'c'], Pescara: [42.5, 1380, 'c'], Napoli: [40.8, 1460, 's'], Bari: [41.1, 1480, 's'], Cagliari: [39.2, 1560, 's'], Palermo: [38.1, 1570, 's'], Catania: [37.5, 1620, 's'] };
  const QUOTE = { n: [3.6, 5.6, 8.6, 9.9, 11.2, 11.8, 12.9, 11.6, 9.4, 6.6, 4.5, 3.6], c: [4.8, 6.1, 8.5, 9.5, 10.6, 11.0, 12.0, 11.3, 9.4, 7.5, 5.2, 4.4], s: [5.4, 6.4, 8.4, 9.2, 10.2, 10.6, 11.4, 10.9, 9.2, 7.9, 6.0, 5.2] };
  const CLIMA = { n: [0.52, 0.62], c: [0.58, 0.62], s: [0.64, 0.62] };
  function fattori(lat, zona, tilt, paz) { // rapporto mensile rispetto a Sud 30°
    const [kb, c] = CLIMA[zona];
    return DOY21.map((_, m) => { const d = DOY21[m] - 6; return dayEnergy(lat, d, tilt, paz, kb, c).e / dayEnergy(lat, d, 30, 0, kb, c).e; });
  }
  function producibilita(nome, tilt, paz) {
    const [lat, y, z] = CITTA[nome], f = fattori(lat, z, tilt, paz), q = QUOTE[z], sq = q.reduce((a, b) => a + b, 0);
    const mesi = q.map((v, m) => y * v / sq * f[m]); return { mesi, anno: mesi.reduce((a, b) => a + b, 0), ottimo: y };
  }
  SIMS.progetto = function (el) {
    mount(el, `<div class="lab-grid"><div class="ctls">
      ${select('pr-c', 'Città', Object.keys(CITTA).map(c => [c, c]), 'Roma')}
      ${range('pr-cons', 'Consumo annuo', 1500, 12000, 100, 4500)}
      ${range('pr-area', 'Superficie utile del tetto', 8, 120, 1, 40)}
      ${range('pr-tilt', 'Inclinazione della falda', 0, 60, 1, 20)}
      ${range('pr-az', 'Orientamento della falda', -180, 180, 5, 45)}
      </div><div style="display:grid;gap:10px"><div id="pr-ch"></div>
      <div class="legenda"><span><i style="background:var(--sun);height:9px"></i>Produzione mensile</span><span><i style="background:var(--ink)"></i>Consumo mensile</span></div></div></div>
      ${letture([['pr-kwp', 'Taglia consigliata', 1], ['pr-n', 'Moduli da 440 W'], ['pr-sup', 'Superficie occupata'], ['pr-y', 'Producibilità specifica'], ['pr-e', 'Produzione annua', 1], ['pr-f', 'Rispetto a Sud 30°']])}
      <div id="pr-esito"></div>
      <p class="nota">Stima didattica: producibilità di riferimento per città e correzione geometrica per inclinazione e orientamento. Per un’offerta reale fai sempre la simulazione con PVGIS e valuta le ombre.</p>`,
      a => {
        const c = a.s('pr-c'), cons = a.v('pr-cons'), area = a.v('pr-area'), tilt = a.v('pr-tilt'), paz = a.v('pr-az');
        a.out('pr-cons', nf(cons) + ' kWh'); a.out('pr-area', area + ' m²'); a.out('pr-tilt', tilt + '°'); a.out('pr-az', bussola(paz) + ' (' + (paz > 0 ? '+' : '') + paz + '°)');
        const p = producibilita(c, tilt, paz), nNeed = Math.ceil(cons / p.anno / 0.44), nRoof = Math.floor(area / 2.2), n = Math.max(0, Math.min(nNeed, nRoof)), kwp = n * 0.44;
        const prod = p.mesi.map(v => v * kwp), cm = [1.12, 1.02, 1.0, 0.92, 0.9, 0.95, 1.05, 1.0, 0.92, 0.95, 1.02, 1.15].map(v => v * cons / 12);
        const ymax = Math.max(200, Math.ceil(Math.max(...prod, ...cm) / 200) * 200);
        a.set('pr-ch', chart({ h: 290, x: [0, 12], y: [0, ymax], xt: [0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6.5, 7.5, 8.5, 9.5, 10.5, 11.5], xf: v => MESI3[Math.floor(v)], yt: [0, ymax / 4, ymax / 2, ymax * 3 / 4, ymax], yl: 'kWh al mese', series: [{ pts: cm.map((v, m) => [m + 0.5, v]), c: 'var(--ink)', sw: 2 }],
          extra: (sx, sy) => prod.map((v, m) => `<rect x="${sx(m + 0.18)}" y="${sy(v)}" width="${sx(0.64) - sx(0)}" height="${Math.max(0, sy(0) - sy(v))}" fill="var(--sun)" opacity=".85"/>`).join('') + `<path d="${cm.map((v, m) => (m ? 'L' : 'M') + sx(m + 0.5) + ' ' + sy(v)).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2.2"/>`, aria: 'Produzione e consumo mese per mese' }));
        const etot = p.anno * kwp;
        a.set('pr-kwp', nf(kwp, 2) + '<small>kWp</small>'); a.set('pr-n', n); a.set('pr-sup', nf(n * 2.2, 0) + '<small>m²</small>');
        a.set('pr-y', nf(p.anno, 0) + '<small>kWh/kWp</small>'); a.set('pr-e', nf(etot, 0) + '<small>kWh</small>'); a.set('pr-f', nf(p.anno / p.ottimo * 100, 0) + '<small>%</small>');
        const lim = nRoof < nNeed, mono = kwp > 6, f = p.anno / p.ottimo;
        let t = lim ? `Il tetto limita l’impianto a ${n} moduli: copri circa il ${nf(etot / cons * 100, 0)}% del consumo annuo.` : `${n} moduli producono in un anno quanto la casa consuma (${nf(etot / cons * 100, 0)}%).`;
        if (mono) t += ' Oltre 6 kW serve la connessione trifase.';
        if (f < 0.7) t += ' Questa falda rende meno del 70% dell’ottimo: valuta un’altra superficie.';
        a.set('pr-esito', `<p class="esito ${f < 0.7 ? 'bad' : lim || mono ? 'warn' : 'ok'}">${t}</p>`);
      });
  };

  /* ================= 9. DIAGNOSI ================= */
  SIMS.diagnosi = function (el) {
    const CASI = [
      { t: 'Impianto di due anni, 12 moduli in un’unica stringa. Da novembre a febbraio la produzione crolla ogni giorno dopo le 15; d’estate è perfetta.', a: ['Inverter difettoso', 'Ombra di un ostacolo con il Sole basso', 'Moduli degradati', 'Cavi sottodimensionati'], ok: 1, p: 'Un problema che dipende dall’ora e dalla stagione è quasi sempre un’ombra. Verifica: sali sul tetto a quell’ora, oppure guarda la curva giornaliera nell’app, che mostra un gradino netto.' },
      { t: 'L’inverter va in errore «isolamento basso» nelle mattine umide o dopo la pioggia. Verso le 11 riparte da solo e lavora bene.', a: ['Guasto di isolamento: cavo o connettore con infiltrazione', 'Rete elettrica instabile', 'Batteria scarica', 'Troppi moduli in serie'], ok: 0, p: 'L’umidità crea una via verso terra che sparisce quando tutto si asciuga. Verifica: misura di isolamento stringa per stringa, poi ispezione di connettori e cavi contro spigoli e lamiere.' },
      { t: 'Estate molto secca, casa vicino a una strada sterrata. La produzione è scesa del 12% in due mesi, in modo uguale su tutte le stringhe. Dopo un temporale è tornata normale.', a: ['PID', 'Diodi di bypass guasti', 'Sporcizia sui moduli', 'Clipping'], ok: 2, p: 'Calo graduale, uniforme e che si risolve con la pioggia: è sporcizia. Verifica: ispezione visiva. Rimedio: pulizia con acqua demineralizzata quando serve.' },
      { t: 'Nelle giornate di sole, fra le 12 e le 14, l’inverter si scollega più volte con errore «tensione di rete alta». Di sera e con il cielo coperto non succede mai.', a: ['Moduli difettosi', 'Tensione di rete già alta, che la potenza immessa fa salire oltre soglia', 'Batteria troppo piccola', 'Ombra a mezzogiorno'], ok: 1, p: 'Immettendo potenza la tensione al punto di consegna sale. Verifica: misura la tensione al quadro con inverter spento e acceso. Rimedi: controllare la sezione della linea AC e segnalare al distributore.' },
      { t: 'Ispezione con termocamera in una giornata limpida: i moduli sono a 55 °C, ma una singola cella di un modulo è a 98 °C.', a: ['È normale', 'Hot-spot: cella danneggiata o parzialmente ombreggiata', 'Inverter in clipping', 'Guasto dell’SPD'], ok: 1, p: 'Una cella molto più calda delle altre sta dissipando invece di produrre. Verifica: cerca sporco localizzato o ombre; se non ce ne sono la cella è danneggiata e il modulo va sostituito.' },
      { t: 'Impianto con due stringhe uguali. La stringa 2 da ieri segna 0 V e 0 A. La stringa 1 lavora normalmente.', a: ['Sporcizia', 'Circuito interrotto: connettore staccato o bruciato, cavo tagliato', 'Rete assente', 'Temperatura troppo alta'], ok: 1, p: 'Tensione zero significa stringa aperta. Verifica: con sezionatore aperto, ispezione di ogni connettore lungo la stringa. Cerca plastica annerita o deformata e non toccare nulla sotto carico.' },
      { t: 'Impianto nuovo: 7,5 kWp di moduli e inverter da 6 kW. Il cliente nota che a giugno, a mezzogiorno, la curva di produzione ha la cima piatta a 6,00 kW esatti.', a: ['Guasto dell’inverter', 'Ombra a mezzogiorno', 'Clipping: comportamento previsto con DC/AC 1,25', 'Moduli surriscaldati'], ok: 2, p: 'L’inverter limita la potenza al proprio valore nominale. È una scelta di progetto che costa l’1–3% dell’energia annua. Va spiegato al cliente prima, non dopo.' }
    ];
    let i = 0; const risp = new Array(CASI.length).fill(null);
    const render = () => {
      const c = CASI[i], r = risp[i], fatti = risp.filter(x => x !== null).length, giusti = risp.filter((x, k) => x === CASI[k].ok).length;
      el.innerHTML = `<div class="caso"><div class="caso-nav"><span class="eyebrow">Chiamata ${i + 1} di ${CASI.length}</span><span class="mono">${giusti} diagnosi corrette su ${fatti}</span></div>
        <p class="caso-testo">${c.t}</p>
        ${c.a.map((o, k) => `<button type="button" class="opz${r !== null ? (k === c.ok ? ' ok' : k === r ? ' bad' : '') : ''}" data-k="${k}"${r !== null ? ' disabled' : ''}><span class="l">${'ABCD'[k]}</span><span>${o}</span></button>`).join('')}
        ${r !== null ? `<p class="perche ${r === c.ok ? 'ok' : 'bad'}"><b>${r === c.ok ? 'Diagnosi corretta' : 'Non è questa'}</b>${c.p}</p>` : ''}
        <div class="caso-nav"><button type="button" class="btn ghost" data-nav="-1"${i === 0 ? ' disabled' : ''}>Precedente</button>
        ${fatti === CASI.length && i === CASI.length - 1 ? `<button type="button" class="btn ghost" data-nav="0">Ricomincia</button>` : `<button type="button" class="btn" data-nav="1"${i === CASI.length - 1 ? ' disabled' : ''}>Prossima chiamata</button>`}</div></div>`;
    };
    el.addEventListener('click', e => {
      const o = e.target.closest('.opz'); if (o && risp[i] === null) { risp[i] = +o.dataset.k; render(); return; }
      const n = e.target.closest('[data-nav]'); if (!n) return; const d = +n.dataset.nav;
      if (d === 0) { risp.fill(null); i = 0; } else i = clamp(i + d, 0, CASI.length - 1); render();
    });
    render();
  };

  /* ================= 10. ECONOMIA ================= */
  SIMS.economia = function (el) {
    mount(el, `<div class="lab-grid"><div class="ctls">
      ${range('ec-kwp', 'Potenza impianto', 1.5, 12, 0.5, 6)}
      ${range('ec-ckwp', 'Costo per kWp', 1100, 2600, 50, 1600)}
      ${range('ec-bat', 'Batteria', 0, 15, 1, 0)}
      ${range('ec-cbat', 'Costo batteria per kWh', 350, 900, 25, 600)}
      ${range('ec-y', 'Producibilità', 1000, 1700, 10, 1400)}
      ${range('ec-auto', 'Autoconsumo', 15, 95, 1, 35)}
      ${range('ec-pe', 'Prezzo energia in bolletta', 0.15, 0.45, 0.01, 0.28)}
      ${range('ec-pi', 'Prezzo energia immessa', 0.03, 0.16, 0.01, 0.09)}
      ${select('ec-det', 'Detrazione fiscale in 10 anni', [[0, 'Nessuna'], [36, '36%'], [50, '50%']], 0)}
      </div><div style="display:grid;gap:10px"><div id="ec-ch"></div>
      <div class="legenda"><span><i style="background:var(--sun)"></i>Flusso di cassa cumulato</span><span><i style="background:var(--ink)"></i>Pareggio</span></div>
      ${letture([['ec-costo', 'Investimento'], ['ec-prod', 'Produzione anno 1'], ['ec-ben', 'Beneficio anno 1', 1], ['ec-pb', 'Tempo di rientro', 1], ['ec-tot', 'Guadagno netto in 25 anni'], ['ec-lcoe', 'Costo dell’energia prodotta']])}</div></div>
      <p class="nota">Ipotesi: degrado dei moduli 0,5% l’anno, manutenzione 1% l’anno, sostituzione dell’inverter al 13° anno, prezzi dell’energia costanti. Aliquote e prezzi vanno verificati al momento dell’offerta.</p>`,
      a => {
        const kwp = a.v('ec-kwp'), ck = a.v('ec-ckwp'), bat = a.v('ec-bat'), cb = a.v('ec-cbat'), y = a.v('ec-y'), au = a.v('ec-auto') / 100, pe = a.v('ec-pe'), pi = a.v('ec-pi'), det = a.v('ec-det') / 100;
        a.out('ec-kwp', nf(kwp, 1) + ' kWp'); a.out('ec-ckwp', nf(ck) + ' €'); a.out('ec-bat', bat + ' kWh'); a.out('ec-cbat', nf(cb) + ' €'); a.out('ec-y', nf(y) + ' kWh/kWp'); a.out('ec-auto', nf(au * 100) + '%'); a.out('ec-pe', nf(pe, 2) + ' €/kWh'); a.out('ec-pi', nf(pi, 2) + ' €/kWh');
        const costo = kwp * ck + bat * cb, inv = 400 + kwp * 150;
        let cum = -costo, pb = null, etot = 0, spese = costo; const pts = [[0, cum]]; let ben1 = 0;
        for (let an = 1; an <= 25; an++) {
          const e = kwp * y * Math.pow(0.995, an - 1); etot += e;
          let b = e * au * pe + e * (1 - au) * pi; if (an <= 10) b += costo * det / 10;
          let s = costo * 0.01; if (an === 13) s += inv; spese += s;
          if (an === 1) ben1 = b;
          const prev = cum; cum += b - s; if (pb === null && cum >= 0) pb = an - 1 + (-prev) / (cum - prev);
          pts.push([an, cum]);
        }
        const lo = Math.floor(-costo / 5000) * 5000, hi = Math.max(5000, Math.ceil(cum / 5000) * 5000), stepY = (hi - lo) / 4;
        a.set('ec-ch', chart({ h: 300, L: 62, x: [0, 25], y: [lo, hi], xt: [0, 5, 10, 15, 20, 25], yt: [lo, lo + stepY, lo + 2 * stepY, lo + 3 * stepY, hi], yf: v => nf(v / 1000, 1) + 'k', xl: 'Anni', yl: 'Euro', series: [{ pts, c: 'var(--sun)', sw: 2.6 }], hlines: [{ y: 0 }], marks: pb ? [{ x: pb, y: 0, c: 'var(--ok)', t: 'rientro ' + nf(pb, 1) + ' anni', dy: -14 }] : [], aria: 'Flusso di cassa cumulato in 25 anni' }));
        a.set('ec-costo', nf(costo) + '<small>€</small>'); a.set('ec-prod', nf(kwp * y) + '<small>kWh</small>'); a.set('ec-ben', nf(ben1) + '<small>€</small>');
        a.set('ec-pb', pb ? nf(pb, 1) + '<small>anni</small>' : 'oltre 25<small>anni</small>'); a.set('ec-tot', nf(cum) + '<small>€</small>'); a.set('ec-lcoe', nf((spese - costo * det) / etot, 3) + '<small>€/kWh</small>');
      });
  };

  window.SIMS = SIMS;
  window.FV = { MOD, ivp, mpp, planeIrr, dayEnergy, producibilita, fattori, serie, sunPos };
})();
