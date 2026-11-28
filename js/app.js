/* Motore dell'app: navigazione, lezioni, quiz, esame, glossario, tutor. */
(function () {
  'use strict';
  const C = window.CORSO, M = C.moduli, SOGLIA = 4, KEY = 'officina-fv-v1';
  const nf = (x, d = 0) => Number(x).toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const due = n => String(n).padStart(2, '0');

  /* Avanzamento: resta nel browser di chi studia */
  let st = { quiz: {}, esame: null };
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
      <a class="brand" href="#home">${MARK}<span class="brand-name">Officina Fotovoltaica<small>Corso tecnico interattivo</small></span></a>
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
      <section class="hero"><p class="eyebrow">Corso tecnico interattivo · 10 moduli · circa 5 ore</p>
        <h1>Dal fotone alla <em>bolletta</em>.</h1>
        <p class="lead">Impari il fotovoltaico come si impara un mestiere: parti da una situazione reale, capisci il principio, lo provi con le tue mani in un simulatore e poi verifichi di averlo capito. Non servono conoscenze di partenza.</p>
        <div class="cta-row"><a class="btn sun" href="#m-${p.id}">${n === 0 ? 'Inizia dal modulo 1' : n === M.length ? 'Ripassa dal modulo 1' : 'Riprendi dal modulo ' + ip}</a><a class="btn ghost" href="#glossario">Apri il glossario</a></div></section>
      <section class="stringa" aria-label="Avanzamento"><div class="stringa-head"><h2 class="sez-title">La tua stringa</h2><span class="mono" style="color:var(--sun-ink);font-weight:600">${nf(n * 0.44, 2)} kWp accesi su 4,40</span></div>
        <div class="stringa-row">${M.map((m, i) => `<a href="#m-${m.id}" title="${esc(m.titolo)}"><span class="pan big${fatto(m.id) ? ' on' : ''}"></span><span class="num">${due(i + 1)}</span></a>`).join('')}</div>
        <p class="nota">Ogni modulo superato accende un pannello da 440 W. A corso finito avrai collegato una stringa da 4,4 kWp e potrai affrontare l’esame finale.</p></section>
      <section style="display:grid;gap:14px"><h2 class="sez-title">Come funziona ogni modulo</h2>
        <div class="metodo"><div><b>Sul campo</b><span>Una scena di cantiere o una richiesta di un cliente: il problema prima della teoria.</span></div><div><b>Capire</b><span>Pochi concetti alla volta, con analogie, tabelle e conti svolti.</span></div><div><b>Laboratorio</b><span>Un simulatore da manovrare: cambi un valore e vedi subito l’effetto.</span></div><div><b>Verifica</b><span>Cinque domande con spiegazione. Con quattro giuste accendi il pannello.</span></div></div></section>
      <section style="display:grid;gap:14px"><h2 class="sez-title">Il percorso</h2>
        <div class="elenco">${M.map((m, i) => `<a href="#m-${m.id}"><span class="n">${due(i + 1)}</span><span><h3>${esc(m.titolo)}</h3><p>${esc(m.breve)} · ${m.durata}</p></span><span class="stato${fatto(m.id) ? ' ok' : ''}">${fatto(m.id) ? 'Superato' : st.quiz[m.id] != null ? st.quiz[m.id] + '/5' : 'Da fare'}</span></a>`).join('')}
        <a href="#esame"><span class="n">★</span><span><h3>Esame finale</h3><p>20 domande da tutti i moduli · si supera con 16</p></span><span class="stato${st.esame >= 16 ? ' ok' : ''}">${st.esame != null ? st.esame + '/20' : 'Da fare'}</span></a></div></section>`;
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

  /* ---------------- Lezione ---------------- */
  function lezione(m) {
    const i = M.indexOf(m), prec = M[i - 1], succ = M[i + 1];
    view.innerHTML = `
      <header class="lez-head"><p class="eyebrow">Modulo ${i + 1} di ${M.length} · ${m.durata}${fatto(m.id) ? ' · superato' : ''}</p><h1>${esc(m.titolo)}</h1>
        <ul class="obiettivi">${m.obiettivi.map(o => `<li>${esc(o)}</li>`).join('')}</ul></header>
      <section class="scena"><p class="eyebrow">Sul campo</p><p>${esc(m.scena)}</p></section>
      <nav class="tappe" aria-label="Tappe del modulo"><button type="button" data-vai="capire">Capire</button><button type="button" data-vai="lab">Laboratorio</button><button type="button" data-vai="cantiere">In cantiere</button><button type="button" data-vai="verifica">Verifica</button></nav>
      <section class="blocco" id="capire"><h2>Capire</h2>${m.concetti.map(c => `<div class="concetto"><h3>${esc(c.t)}</h3>${c.h}</div>`).join('')}</section>
      <section class="blocco" id="lab"><h2>Laboratorio <span class="eyebrow">${esc(m.lab.titolo)}</span></h2><p style="max-width:68ch">${esc(m.lab.intro)}</p>
        <div class="lab" id="sim"></div>
        <div><h3 style="font-size:1.05rem;margin-bottom:10px">Prova tu</h3><ol class="prove">${m.lab.prove.map(p => `<li><span>${esc(p)}</span></li>`).join('')}</ol></div></section>
      <section class="blocco" id="cantiere"><h2>In cantiere</h2><div class="due">
        <div><h3>Errori da non fare</h3><ul class="lista err">${m.errori.map(e => `<li><span>${esc(e)}</span></li>`).join('')}</ul></div>
        <div><h3>Da ricordare</h3><ul class="lista ric">${m.ricorda.map(e => `<li><span>${esc(e)}</span></li>`).join('')}</ul></div></div></section>
      <section class="blocco" id="verifica"><h2>Verifica <span class="eyebrow">4 giuste su 5 per accendere il pannello</span></h2><div class="quiz" id="quiz"></div></section>
      <footer class="piedi">${prec ? `<a class="btn ghost" href="#m-${prec.id}">← ${esc(prec.titolo)}</a>` : `<a class="btn ghost" href="#home">← Panoramica</a>`}${succ ? `<a class="btn" href="#m-${succ.id}">${esc(succ.titolo)} →</a>` : `<a class="btn" href="#esame">Esame finale →</a>`}</footer>`;
    window.SIMS[m.lab.sim](document.getElementById('sim'));
    view.querySelector('.tappe').addEventListener('click', e => { const b = e.target.closest('[data-vai]'); if (b) document.getElementById(b.dataset.vai).scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    const avvia = () => quiz(nuovoBox('quiz'), m.quiz, {
      salva: g => { st.quiz[m.id] = Math.max(st.quiz[m.id] || 0, g); save(); aggiornaNav(); },
      riprova: avvia,
      fine: g => g >= SOGLIA
        ? `<div class="risultato ok"><span class="big">${g}/5</span><p><b>Modulo superato: pannello acceso.</b> ${succ ? 'Puoi passare al modulo successivo.' : 'Hai completato tutti i moduli: ti aspetta l’esame finale.'}</p><div class="cta-row">${succ ? `<a class="btn" href="#m-${succ.id}">Vai al modulo ${i + 2}</a>` : `<a class="btn" href="#esame">Vai all’esame</a>`}<button type="button" class="btn ghost" data-riprova>Rifai la verifica</button></div></div>`
        : `<div class="risultato bad"><span class="big">${g}/5</span><p><b>Non ancora.</b> Rileggi le spiegazioni delle risposte sbagliate, ripassa la sezione «Da ricordare» e riprova.</p><div class="cta-row"><button type="button" class="btn" data-riprova>Riprova</button></div></div>`
    });
    avvia();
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
