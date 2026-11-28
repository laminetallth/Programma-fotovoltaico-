/* Motore dell'app: navigazione, lezioni, quiz, esame, glossario, tutor. */
(function () {
  'use strict';
  const C = window.CORSO, M = C.moduli, SOGLIA = 4, KEY = 'officina-fv-v1';
  const nf = (x, d = 0) => Number(x).toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const due = n => String(n).padStart(2, '0');

  /* Avanzamento: resta nel browser di chi studia */
  let st = { quiz: {}, esame: null, pos: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && typeof s === 'object') st = Object.assign(st, s); } catch (e) { /* senza memoria si riparte da zero */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignora */ } };
  const fatto = id => (st.quiz[id] || 0) >= SOGLIA;
  const nFatti = () => M.filter(m => fatto(m.id)).length;
  const prossimo = () => M.find(m => !fatto(m.id)) || M[0];

  const MARK = `<svg class="brand-mark" viewBox="0 0 30 30" aria-hidden="true"><circle cx="22" cy="8" r="5.5" fill="var(--sun)"/><path d="M2 27 L9 11 H25 L18 27 Z" fill="var(--cell)" stroke="var(--frame)" stroke-width="1.2"/><path d="M5.5 19h16M13.5 27l7-16M7.7 27l7-16" stroke="var(--cell-line)" stroke-width="1"/></svg>`;

  const app = document.getElementById('app');
  app.innerHTML = `<div class="shell" id="shell">
    <header class="topbar"><button type="button" class="menu-btn" id="menu" aria-expanded="false" aria-controls="side">Moduli</button>
      <a class="brand" href="#home">${MARK}<span class="brand-name">Officina Fotovoltaica</span></a><span class="topbar-kw" id="kw2"></span></header>
    <button type="button" class="scrim" id="scrim" aria-label="Chiudi il menu"></button>
    <aside class="side" id="side">
      <a class="brand" href="#home">${MARK}<span class="brand-name">Officina Fotovoltaica<small>Corso animato</small></span></a>
      <div class="meter"><div class="meter-row"><span class="eyebrow">Il tuo impianto</span><span class="mono" id="mt-n" style="font-size:.78rem;color:var(--muted)"></span></div>
        <div class="meter-val" id="mt-kw"></div><div class="meter-bar"><span id="mt-bar"></span></div></div>
      <nav aria-label="Moduli del corso"><ul class="nav" id="nav"></ul></nav>
    </aside>
    <main class="main" id="main"><div class="wrap" id="view"></div></main></div>`;
  const shell = document.getElementById('shell'), view = document.getElementById('view');
  const chiudi = () => { shell.classList.remove('open'); document.getElementById('menu').setAttribute('aria-expanded', 'false'); };
  document.getElementById('menu').addEventListener('click', () => { const o = shell.classList.toggle('open'); document.getElementById('menu').setAttribute('aria-expanded', o); });
  document.getElementById('scrim').addEventListener('click', chiudi);

  function aggiornaNav() {
    const h = location.hash || '#home', n = nFatti(), kw = n * 0.44;
    document.getElementById('nav').innerHTML = M.map((m, i) => `<li><a href="#m-${m.id}"${h === '#m-' + m.id ? ' aria-current="page"' : ''}><span class="pan${fatto(m.id) ? ' on' : ''}"></span><span><span class="num">${due(i + 1)}</span><br>${esc(m.titolo)}</span><span class="num">${fatto(m.id) ? '✓' : ''}</span></a></li>`).join('') +
      `<li class="nav-sep" role="presentation"></li>
       <li><a class="plain" href="#esame"${h === '#esame' ? ' aria-current="page"' : ''}><span>Esame finale</span><span class="num">${st.esame != null ? st.esame + '/20' : ''}</span></a></li>
       <li><a class="plain" href="#glossario"${h === '#glossario' ? ' aria-current="page"' : ''}><span>Glossario</span><span class="num">${C.glossario.length}</span></a></li>`;
    document.getElementById('mt-kw').innerHTML = nf(kw, 2) + '<small>kWp</small>';
    document.getElementById('mt-n').textContent = n + ' di ' + M.length + ' moduli';
    document.getElementById('mt-bar').style.width = (n / M.length * 100) + '%';
    document.getElementById('kw2').textContent = nf(kw, 2) + ' kWp';
  }

  /* ---------------- Home ---------------- */
  function home() {
    const n = nFatti(), p = prossimo(), ip = M.indexOf(p) + 1;
    view.innerHTML = `
      <section class="hero"><div class="hero-t"><p class="eyebrow">Corso animato · 10 moduli</p>
        <h1>Dal fotone alla <em>bolletta</em>.</h1>
        <p class="lead">Un’idea alla volta: guardi un’animazione, leggi due righe, poi provi con le tue mani. Non servono basi.</p>
        <div class="cta-row"><a class="btn sun" href="#m-${p.id}">${n === 0 ? 'Inizia' : n === M.length ? 'Ripassa dal modulo 1' : 'Riprendi dal modulo ' + ip}</a></div></div>
        <div class="stage" id="hero-an"></div></section>
      <section class="stringa" aria-label="Avanzamento"><div class="stringa-head"><h2 class="sez-title">La tua stringa</h2><span class="mono" style="color:var(--sun-ink);font-weight:600">${nf(n * 0.44, 2)} kWp accesi su 4,40</span></div>
        <div class="stringa-row">${M.map((m, i) => `<a href="#m-${m.id}" title="${esc(m.titolo)}"><span class="pan big${fatto(m.id) ? ' on' : ''}"></span><span class="num">${due(i + 1)}</span></a>`).join('')}</div>
        <p class="nota">Ogni modulo superato accende un pannello. Dieci pannelli: una stringa completa.</p></section>
      <section style="display:grid;gap:14px"><h2 class="sez-title">Il percorso</h2>
        <div class="elenco">${M.map((m, i) => `<a href="#m-${m.id}"><span class="n">${due(i + 1)}</span><span><h3>${esc(m.titolo)}</h3><p>${m.concetti.length} idee animate · 1 laboratorio · 5 domande</p></span><span class="stato${fatto(m.id) ? ' ok' : ''}">${fatto(m.id) ? 'Superato' : st.quiz[m.id] != null ? st.quiz[m.id] + '/5' : 'Da fare'}</span></a>`).join('')}
        <a href="#esame"><span class="n">★</span><span><h3>Esame finale</h3><p>20 domande da tutti i moduli · si supera con 16</p></span><span class="stato${st.esame >= 16 ? ' ok' : ''}">${st.esame != null ? st.esame + '/20' : 'Da fare'}</span></a></div></section>`;
    window.ANIM.monta(document.getElementById('hero-an'), 'casa', null, 'Il Sole alimenta la casa, carica la batteria e cede il resto alla rete');
  }

  /* ---------------- Quiz ---------------- */
  function quiz(box, domande, opt) {
    const risp = new Array(domande.length).fill(null); let consegnato = false;
    const ord = domande.map(d => d.a.map((_, k) => k).sort(() => Math.random() - 0.5)); // risposte in ordine casuale a ogni tentativo
    const subito = !opt.esame;
    const render = () => {
      const fatti = risp.filter(r => r !== null).length, giuste = risp.filter((r, i) => r === domande[i].ok).length, mostra = i => subito ? risp[i] !== null : consegnato;
      box.innerHTML = domande.map((d, i) => `<fieldset class="dom"><legend><span class="mono">${due(i + 1)}</span>${esc(d.q)}</legend>
        ${ord[i].map((k, pos) => `<button type="button" class="opz${mostra(i) ? (k === d.ok ? ' ok' : k === risp[i] ? ' bad' : '') : (risp[i] === k ? ' sel' : '')}" data-q="${i}" data-k="${k}"${mostra(i) ? ' disabled' : ''}><span class="l">${'ABCD'[pos]}</span><span>${esc(d.a[k])}</span></button>`).join('')}
        ${mostra(i) ? `<p class="perche ${risp[i] === d.ok ? 'ok' : 'bad'}"><b>${risp[i] === d.ok ? 'Giusto' : 'Sbagliato'}</b>${esc(d.p)}</p>` : ''}</fieldset>`).join('') +
        (!subito && !consegnato ? `<div><button type="button" class="btn" data-consegna${fatti < domande.length ? ' disabled' : ''}>Consegna l’esame</button> <span class="nota" style="margin-left:8px">${fatti} risposte su ${domande.length}</span></div>` : '') +
        ((subito && fatti === domande.length) || consegnato ? opt.fine(giuste) : '');
    };
    box.addEventListener('click', e => {
      const o = e.target.closest('.opz');
      if (o && !o.disabled) {
        const q = +o.dataset.q; if (subito && risp[q] !== null) return;
        risp[q] = +o.dataset.k;
        if (subito && risp.every(r => r !== null)) opt.salva(risp.filter((r, i) => r === domande[i].ok).length);
        render(); return;
      }
      if (e.target.closest('[data-consegna]')) { consegnato = true; opt.salva(risp.filter((r, i) => r === domande[i].ok).length); render(); box.querySelector('.risultato').scrollIntoView({ block: 'center' }); return; }
      if (e.target.closest('[data-riprova]')) opt.riprova();
    });
    render();
  }

  /* ---------------- Lezione: una schermata alla volta ---------------- */
  let tasti = null;
  document.addEventListener('keydown', e => { if (tasti && !e.altKey && !e.ctrlKey && !e.metaKey && !/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) tasti(e); });

  function lezione(m) {
    const i = M.indexOf(m), succ = M[i + 1];
    const passi = [{ k: 'scena', n: 'Sul campo' }, ...m.concetti.map(c => ({ k: 'c', c, n: c.t })), { k: 'lab', n: 'Laboratorio' }, { k: 'ricorda', n: 'Da ricordare' }, { k: 'quiz', n: 'Verifica' }];
    let p = Math.max(0, Math.min(passi.length - 1, (st.pos && st.pos[m.id]) || 0));
    view.innerHTML = `<div class="lz">
      <header class="lz-top"><div class="lz-riga"><a class="lz-x" href="#home">← Percorso</a><span class="eyebrow">Modulo ${i + 1} · ${esc(m.titolo)}</span><span class="mono lz-cont" id="lz-cont"></span></div>
        <div class="lz-prog" id="lz-prog">${passi.map((s, k) => `<button type="button" data-p="${k}" aria-label="Schermata ${k + 1}: ${esc(s.n)}" title="${esc(s.n)}"></button>`).join('')}</div></header>
      <section class="lz-card" id="lz-card"></section>
      <footer class="lz-nav"><button type="button" class="btn ghost" id="lz-prev">Indietro</button><button type="button" class="btn sun" id="lz-next">Avanti</button></footer></div>`;
    const card = document.getElementById('lz-card'), prev = document.getElementById('lz-prev'), next = document.getElementById('lz-next');
    const mostra = dir => {
      const s = passi[p]; let h = '';
      if (s.k === 'scena') h = `<p class="eyebrow">Sul campo</p><p class="scena-t">${esc(m.scena)}</p><h2 class="lz-h2">In questo modulo impari a</h2><ul class="obiettivi stag">${m.obiettivi.map(o => `<li>${esc(o)}</li>`).join('')}</ul>`;
      if (s.k === 'c') h = `<div class="stage" id="stage"></div><h2 class="lz-h">${esc(s.c.t)}</h2><p class="facile">${s.c.s}</p><details class="appro"><summary>Approfondisci: numeri, formule, tabelle</summary><div class="concetto">${s.c.h}</div></details>`;
      if (s.k === 'lab') h = `<p class="eyebrow">Laboratorio · prova tu</p><h2 class="lz-h">${esc(m.lab.titolo)}</h2><p class="facile">${esc(m.lab.intro)}</p><div class="lab" id="sim"></div><h2 class="lz-h2">Tre prove da fare</h2><ol class="prove">${m.lab.prove.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ol>`;
      if (s.k === 'ricorda') h = `<p class="eyebrow">Prima della verifica</p><h2 class="lz-h">Da ricordare</h2><ul class="lista ric stag grande">${m.ricorda.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ul><h2 class="lz-h2">Errori da non fare</h2><ul class="lista err">${m.errori.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ul>`;
      if (s.k === 'quiz') h = `<p class="eyebrow">Verifica · 4 giuste su 5 accendono il pannello</p><div class="quiz" id="quiz"></div>`;
      card.className = 'lz-card'; card.innerHTML = h; void card.offsetWidth; card.classList.add(dir < 0 ? 'da-sx' : 'da-dx');
      if (s.k === 'c') window.ANIM.monta(document.getElementById('stage'), s.c.v, s.c.va, s.c.t);
      if (s.k === 'lab') window.SIMS[m.lab.sim](document.getElementById('sim'));
      if (s.k === 'quiz') quizUno(document.getElementById('quiz'), m, succ, i);
      prev.disabled = p === 0; next.hidden = s.k === 'quiz';
      next.textContent = p === 0 ? 'Inizia' : passi[p + 1] && passi[p + 1].k === 'quiz' ? 'Vai alla verifica' : 'Avanti';
      document.getElementById('lz-cont').textContent = (p + 1) + ' / ' + passi.length;
      document.querySelectorAll('#lz-prog button').forEach((b, k) => { b.className = k < p ? 'fatto' : k === p ? 'qui' : ''; });
      st.pos = st.pos || {}; st.pos[m.id] = p; save();
      if (dir) window.scrollTo(0, 0);
    };
    const vai = q => { if (q < 0 || q >= passi.length || q === p) return; const dir = q > p ? 1 : -1; p = q; mostra(dir); };
    prev.addEventListener('click', () => vai(p - 1));
    next.addEventListener('click', () => vai(p + 1));
    document.getElementById('lz-prog').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) vai(+b.dataset.p); });
    tasti = e => { if (e.key === 'ArrowRight' && passi[p].k !== 'quiz') vai(p + 1); else if (e.key === 'ArrowLeft') vai(p - 1); };
    mostra(0);
  }

  /* Verifica del modulo: una domanda alla volta */
  function quizUno(box, m, succ, i) {
    const D = m.quiz, ord = D.map(d => d.a.map((_, k) => k).sort(() => Math.random() - 0.5)), risp = []; let q = 0;
    const giuste = () => risp.filter((r, k) => r === D[k].ok).length;
    const domanda = () => {
      const d = D[q], r = risp[q], fatto = r != null;
      box.innerHTML = `<div class="q-prog">${D.map((_, k) => `<i class="${risp[k] != null ? (risp[k] === D[k].ok ? 'ok' : 'bad') : k === q ? 'now' : ''}"></i>`).join('')}<span class="mono">Domanda ${q + 1} di ${D.length}</span></div>
        <fieldset class="dom"><legend class="lz-h">${esc(d.q)}</legend>${ord[q].map((k, pos) => `<button type="button" class="opz${fatto ? (k === d.ok ? ' ok' : k === r ? ' bad' : '') : ''}" data-k="${k}"${fatto ? ' disabled' : ''}><span class="l">${'ABCD'[pos]}</span><span>${esc(d.a[k])}</span></button>`).join('')}</fieldset>
        ${fatto ? `<p class="perche ${r === d.ok ? 'ok' : 'bad'}"><b>${r === d.ok ? 'Giusto' : 'Sbagliato'}</b>${esc(d.p)}</p><div><button type="button" class="btn sun" data-avanti>${q < D.length - 1 ? 'Prossima domanda' : 'Vedi il risultato'}</button></div>` : ''}`;
      if (fatto) box.querySelector('[data-avanti]').focus({ preventScroll: true });
    };
    const fine = () => {
      const g = giuste(); st.quiz[m.id] = Math.max(st.quiz[m.id] || 0, g); save(); aggiornaNav();
      box.innerHTML = g >= SOGLIA
        ? `<div class="stage" id="festa"></div><div class="risultato ok"><span class="big">${g}/5</span><p><b>Modulo superato: pannello acceso.</b> ${succ ? 'Si passa al prossimo.' : 'Hai acceso tutta la stringa: ti aspetta l’esame finale.'}</p><div class="cta-row">${succ ? `<a class="btn sun" href="#m-${succ.id}">Modulo ${i + 2}: ${esc(succ.titolo)}</a>` : `<a class="btn sun" href="#esame">Vai all’esame</a>`}<button type="button" class="btn ghost" data-rifai>Rifai la verifica</button></div></div>`
        : `<div class="risultato bad"><span class="big">${g}/5</span><p><b>Non ancora.</b> Servono 4 risposte giuste. Riguarda la schermata «Da ricordare» e riprova: le domande restano le stesse.</p><div class="cta-row"><button type="button" class="btn sun" data-rifai>Riprova</button></div></div>`;
      if (g >= SOGLIA) { st.pos[m.id] = 0; save(); window.ANIM.monta(document.getElementById('festa'), 'festa', null, 'Pannello acceso'); }
    };
    box.onclick = e => {
      const o = e.target.closest('.opz');
      if (o && !o.disabled && risp[q] == null) { risp[q] = +o.dataset.k; domanda(); return; }
      if (e.target.closest('[data-avanti]')) { if (q < D.length - 1) { q++; domanda(); } else fine(); return; }
      if (e.target.closest('[data-rifai]')) quizUno(box, m, succ, i);
    };
    domanda();
  }
  function nuovoBox(id) { const v = document.getElementById(id), n = v.cloneNode(false); v.replaceWith(n); return n; }

  /* ---------------- Esame ---------------- */
  function esame() {
    const n = nFatti();
    view.innerHTML = `<header class="lez-head"><p class="eyebrow">Prova conclusiva</p><h1>Esame finale</h1>
      <p class="lead">Venti domande, due per ogni modulo, estratte a caso. Rispondi a tutte e consegna: le correzioni arrivano alla fine. Si supera con 16 risposte giuste.</p>
      ${n < M.length ? `<p class="esito warn">Hai superato ${n} moduli su ${M.length}. Puoi tentare l’esame in qualsiasi momento, ma conviene prima completare il percorso.</p>` : ''}
      ${st.esame != null ? `<p class="nota">Miglior risultato finora: ${st.esame}/20.</p>` : ''}</header>
      <div class="quiz" id="esame-box"></div>`;
    const avvia = () => {
      const dom = []; M.forEach(m => { const idx = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5).slice(0, 2); idx.forEach(k => dom.push(m.quiz[k])); });
      quiz(nuovoBox('esame-box'), dom, {
        esame: true, riprova: () => { avvia(); window.scrollTo(0, 0); },
        salva: g => { st.esame = Math.max(st.esame || 0, g); save(); aggiornaNav(); },
        fine: g => g >= 16
          ? `<div class="risultato ok"><span class="big">${g}/20</span><p><b>Esame superato.</b> Conosci la catena completa: Sole, cella, modulo, stringa, inverter, accumulo, protezioni, progetto, collaudo e conti. Il passo successivo è la pratica: affianca un installatore, fai una simulazione PVGIS di casa tua, leggi il manuale di un inverter vero.</p><div class="cta-row"><a class="btn ghost" href="#home">Torna alla panoramica</a><button type="button" class="btn ghost" data-riprova>Nuovo esame</button></div></div>`
          : `<div class="risultato bad"><span class="big">${g}/20</span><p><b>Non superato.</b> Qui sopra trovi le correzioni: individua i moduli in cui hai sbagliato, ripassali e riprova con nuove domande.</p><div class="cta-row"><button type="button" class="btn" data-riprova>Nuovo esame</button></div></div>`
      });
    };
    avvia();
  }

  /* ---------------- Glossario ---------------- */
  function glossario() {
    view.innerHTML = `<header class="lez-head"><p class="eyebrow">${C.glossario.length} termini</p><h1>Glossario</h1><p class="lead">Le parole del mestiere. Cerca un termine oppure allenati con le schede.</p></header>
      <section class="blocco"><h2>Allenamento</h2><div class="flash" id="flash"></div></section>
      <section class="blocco"><h2>Tutti i termini</h2><input class="cerca" id="cerca" type="search" placeholder="Cerca: MPPT, Voc, clipping…" aria-label="Cerca nel glossario"><dl class="gloss" id="gloss"></dl></section>`;
    const lista = q => { const f = q.trim().toLowerCase(), r = C.glossario.filter(g => !f || (g[0] + ' ' + g[1]).toLowerCase().includes(f)); document.getElementById('gloss').innerHTML = r.length ? r.map(g => `<div><dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd></div>`).join('') : `<div><dt>Nessun termine</dt><dd>Prova con un’altra parola.</dd></div>`; };
    document.getElementById('cerca').addEventListener('input', e => lista(e.target.value)); lista('');
    let ord = C.glossario.map((_, i) => i).sort(() => Math.random() - 0.5), k = 0, aperta = false;
    const fl = document.getElementById('flash');
    const carta = () => { const g = C.glossario[ord[k]]; fl.innerHTML = `<span class="eyebrow">Scheda ${k + 1} di ${ord.length}</span><h3>${esc(g[0])}</h3>${aperta ? `<p>${esc(g[1])}</p>` : `<p class="nota">Prova a spiegarlo a voce alta, poi controlla.</p>`}<div class="cta-row">${aperta ? `<button type="button" class="btn" data-f="next">Prossima scheda</button>` : `<button type="button" class="btn" data-f="open">Mostra la definizione</button>`}</div>`; };
    fl.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; if (b.dataset.f === 'open') aperta = true; else { k = (k + 1) % ord.length; aperta = false; } carta(); });
    carta();
  }

  /* ---------------- Router ---------------- */
  function route() {
    const h = (location.hash || '#home').slice(1), m = h.startsWith('m-') ? M.find(x => x.id === h.slice(2)) : null;
    tasti = null;
    if (m) lezione(m); else if (h === 'esame') esame(); else if (h === 'glossario') glossario(); else home();
    aggiornaNav(); chiudi(); window.scrollTo(0, 0);
    document.title = (m ? m.titolo + ' · ' : '') + 'Officina Fotovoltaica';
  }
  window.addEventListener('hashchange', route);
  route();

  /* ---------------- Tutor (solo dove Claude è disponibile) ---------------- */
  (async function tutor() {
    let sample = null;
    try { sample = window.claude && window.claude.use ? await window.claude.use('sample') : null; } catch (e) { sample = null; }
    if (!sample) return;
    const fab = document.createElement('button'); fab.type = 'button'; fab.className = 'btn sun tutor-fab'; fab.textContent = 'Chiedi al tutor'; document.body.appendChild(fab);
    const pan = document.createElement('section'); pan.className = 'tutor'; pan.hidden = true; pan.setAttribute('aria-label', 'Tutor');
    pan.innerHTML = `<div class="tutor-head"><b>Tutor</b><span><button type="button" id="tu-stop" hidden>Ferma</button><button type="button" id="tu-x">Chiudi</button></span></div><div class="tutor-log" id="tu-log" aria-live="polite"></div>
      <form class="tutor-form" id="tu-form"><textarea id="tu-in" placeholder="Fai una domanda sul modulo…" aria-label="Domanda per il tutor"></textarea><button class="btn" id="tu-go">Invia</button></form>`;
    document.body.appendChild(pan);
    const log = pan.querySelector('#tu-log'), inp = pan.querySelector('#tu-in'), go = pan.querySelector('#tu-go'), stop = pan.querySelector('#tu-stop');
    const msg = (cls, txt) => { const d = document.createElement('div'); d.className = 'msg ' + cls; d.textContent = txt; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; };
    msg('sys', 'Chiedi un chiarimento, un esempio numerico o un esercizio in più. Le risposte usano il tuo account Claude: alla prima domanda ti verrà chiesto il permesso.');
    const turni = []; let ctl = null;
    const regole = () => {
      const h = (location.hash || '').slice(1), m = h.startsWith('m-') ? M.find(x => x.id === h.slice(2)) : null;
      return 'Sei il tutor di «Officina Fotovoltaica», un corso tecnico italiano sul fotovoltaico per principianti. Rispondi in italiano, con parole semplici e frasi brevi, come un formatore esperto di cantiere. Usa esempi numerici quando aiutano e mostra i passaggi dei calcoli. Resta sotto le 150 parole, salvo richiesta di approfondire. Scrivi testo semplice, senza markdown, asterischi o tabelle. Il modulo di riferimento del corso è da 440 Wp: Voc 39,2 V, Isc 14,0 A, Vmpp 32,9 V, Impp 13,38 A, coefficienti −0,30 %/°C (Pmax), −0,25 %/°C (Voc). Per norme, incentivi e aliquote ricorda sempre di verificare le regole in vigore su fonti ufficiali (GSE, ARERA, Agenzia delle Entrate, norme CEI). Per i lavori elettrici e in quota ricorda che servono personale abilitato e le protezioni previste. Se la domanda non riguarda il fotovoltaico o l’energia, riportala gentilmente al corso.' +
        (m ? ' Lo studente sta studiando il modulo «' + m.titolo + '», che tratta: ' + m.concetti.map(c => c.t).join('; ') + '.' : '');
    };
    fab.addEventListener('click', () => { pan.hidden = false; fab.hidden = true; inp.focus(); });
    pan.querySelector('#tu-x').addEventListener('click', () => { pan.hidden = true; fab.hidden = false; });
    stop.addEventListener('click', () => ctl && ctl.abort());
    inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); pan.querySelector('#tu-form').requestSubmit(); } });
    pan.querySelector('#tu-form').addEventListener('submit', async e => {
      e.preventDefault(); const q = inp.value.trim(); if (!q || go.disabled) return;
      inp.value = ''; msg('u', q); turni.push({ role: 'user', content: q }); while (turni.length > 12) turni.shift();
      if (turni[0].role !== 'user') turni.shift();
      const b = msg('a', 'Sto pensando…'); go.disabled = true; stop.hidden = false; ctl = new AbortController();
      try {
        const r = await sample([{ role: 'user', content: regole() }, ...turni], { cache: false, signal: ctl.signal, onText: ({ text }) => { b.textContent = text; log.scrollTop = log.scrollHeight; } });
        b.textContent = r.text; turni.push({ role: 'assistant', content: r.text });
      } catch (err) {
        const code = err && err.code; turni.pop();
        if (code === 'cancelled') { b.textContent = (err.text || '') + (err.text ? '\n' : '') + '(risposta interrotta)'; }
        else if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(code)) { b.remove(); msg('sys', 'Il tutor non è disponibile in questa vista. Il corso funziona comunque per intero.'); go.disabled = true; inp.disabled = true; stop.hidden = true; return; }
        else if (code === 'rate_limited') b.textContent = 'Troppe richieste in poco tempo: riprova fra qualche minuto.';
        else if (code === 'session_expired') b.textContent = 'La sessione è scaduta: accedi di nuovo a Claude e riprova.';
        else if (code === 'refused') b.textContent = 'Non posso rispondere a questa richiesta. Prova a riformularla.';
        else b.textContent = (err && err.text ? err.text + '\n' : '') + 'Si è interrotta la connessione con il tutor. Riprova.';
      }
      go.disabled = false; stop.hidden = true; inp.focus();
    });
  })();
})();
