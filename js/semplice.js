/* Versione semplice di ogni concetto: [animazione, parametri, testo in parole povere].
   L'ordine segue quello dei concetti in data.js; il testo completo resta sotto «Approfondisci». */
(function () {
  const X = {
    sole: [
      ['rubinetto', null, 'La <b>potenza</b> (kW) dice quanto forte scorre l’energia in questo momento. L’<b>energia</b> (kWh) dice quanta se n’è accumulata. 3 kW per 2 ore fanno 6 kWh. L’impianto si compra in kW, la bolletta si paga in kWh.'],
      ['metroquadro', null, 'Con il cielo limpido, su ogni metro quadro arrivano circa <b>1000 watt</b> di luce. È il numero di riferimento di tutto il fotovoltaico.'],
      ['trestrade', null, 'La luce arriva al modulo per tre strade: dritta dal Sole, sparsa dal cielo, rimbalzata da terra. Con le nuvole resta solo quella sparsa: l’impianto produce poco, ma produce.'],
      ['orepicco', null, 'Schiaccia tutta la luce di una giornata in un blocco a piena potenza: ottieni le <b>ore di pieno sole</b>. Se sono 5, ogni kW di moduli produce circa 5 kWh quel giorno.'],
      ['archi', null, 'D’estate il Sole passa alto, d’inverno basso. Per questo d’inverno le ombre sono lunghissime: un camino di 1 metro ne fa più di 2 di ombra. <b>Le ombre si controllano pensando a dicembre.</b>'],
      ['inclina', null, 'Il modulo raccoglie di più quando la luce lo colpisce dritta. In Italia la posa migliore è <b>verso Sud, inclinata di 30–35°</b>. Verso Est o Ovest si perde solo il 15% circa.']
    ],
    cella: [
      ['giunzione', null, 'Una cella è fatta di due strati di silicio: uno con elettroni in più, uno con posti liberi. Dove si toccano nasce una spinta che manda gli elettroni sempre dalla stessa parte, come uno scivolo.'],
      ['fotone', null, 'La luce colpisce la cella e stacca un elettrone. Lo scivolo lo spinge nel filo. L’elettrone attraversa il carico, lo fa funzionare e rientra. <b>Più luce, più elettroni, più corrente.</b>'],
      ['trefotoni', null, 'Non tutta la luce diventa elettricità. Una parte è troppo debole e passa oltre. Una parte è troppo forte e il di più diventa calore. I moduli di oggi trasformano in elettricità il <b>21–24%</b> della luce.'],
      ['barre', { items: [['PERC', 21], ['TOPCon', 22.5], ['HJT', 23], ['Back contact', 24]], max: 26, u: '%', d: 1, t: 'quanta luce diventa elettricità' }, 'Le celle non sono tutte uguali. Oggi lo standard si chiama <b>TOPCon</b>: rende il 22–23% e soffre poco il caldo. Le vecchie PERC stanno uscendo dal mercato.'],
      ['bifacciale', null, 'Un modulo bifacciale cattura luce anche da dietro. Funziona se è sollevato sopra una superficie chiara. Su un tetto a falda, attaccato alle tegole, il retro resta al buio: nessun vantaggio.']
    ],
    modulo: [
      ['serie54', null, 'Una cella da sola dà appena 0,7 volt. Mettendone 54 in fila le tensioni si sommano: ecco un modulo da circa 39 volt. Davanti c’è un vetro temperato, intorno una cornice di alluminio.'],
      ['mezzecelle', null, 'Nei moduli moderni ogni cella è tagliata a metà. Con metà corrente per cella si perde molta meno energia nei contatti, e il modulo sopporta meglio le ombre parziali.'],
      ['stc', null, 'La potenza scritta sul modulo (440 W) è misurata in laboratorio, con la cella a 25 °C. Sul tetto, d’estate, la cella arriva a 60–70 °C e rende meno: <b>ogni 10 °C in più, circa 3% in meno</b>.'],
      ['targa', null, 'L’etichetta è la carta d’identità del modulo. Cinque numeri contano: la potenza, la tensione massima, la corrente massima, e la tensione e la corrente a cui lavora davvero.'],
      ['curvaiv', null, 'Un modulo può lavorare in tanti punti: tanta corrente e poca tensione, o il contrario. La potenza è tensione × corrente. C’è un solo punto in cui è massima: si chiama <b>MPP</b>.'],
      ['spostacurva', null, 'Due regole da sapere a memoria. <b>La luce cambia la corrente</b>: metà luce, metà corrente. <b>La temperatura cambia la tensione</b>: più caldo, meno tensione; più freddo, più tensione.'],
      ['degrado', null, 'Un modulo invecchia piano: perde circa l’1% il primo anno e lo 0,4% ogni anno dopo. Dopo 25 anni produce ancora quasi il 90%. Per questo le garanzie durano 25–30 anni.']
    ],
    ombre: [
      ['serieparallelo', null, 'Moduli collegati uno dopo l’altro, in <b>serie</b>, sommano i volt: è una «stringa». Moduli collegati fianco a fianco, in <b>parallelo</b>, sommano gli ampere.'],
      ['cordata', null, 'In una stringa la corrente è la stessa per tutti. Se un modulo ne dà meno, frena anche gli altri, come il più lento di una cordata. Regola: <b>nella stessa stringa solo moduli uguali, esposti allo stesso modo</b>.'],
      ['hotspot', null, 'Una cella in ombra smette di produrre e comincia a consumare: si scalda, anche oltre i 100 °C. Si chiama hot-spot e può rovinare il modulo.'],
      ['bypass', null, 'Per questo ogni modulo ha tre <b>diodi di bypass</b>. Quando una zona è in ombra, il diodo fa passare la corrente da un’altra strada. Si perde un terzo di quel modulo, non tutta la stringa.'],
      ['formaombra', null, 'Conta anche la forma dell’ombra. Una striscia verticale tocca una zona sola. Una fascia orizzontale in basso le tocca tutte e tre e spegne il modulo intero.'],
      ['ottimizzatori', null, 'Ottimizzatori e microinverter sono piccole elettroniche dietro ogni modulo: ognuno dà il suo massimo senza frenare gli altri. Servono con ombre o falde diverse. Su un tetto libero non servono.']
    ],
    inverter: [
      ['dcac', null, 'I moduli producono corrente continua. Casa e rete usano corrente alternata. L’<b>inverter</b> fa la conversione e tiene i moduli sempre nel punto di massima potenza. Se manca la rete si spegne, per sicurezza.'],
      ['famiglie', null, 'Tre famiglie: l’inverter di stringa, l’ibrido (che gestisce anche la batteria) e i microinverter. Fino a 6 kW basta la normale corrente di casa (monofase), oltre serve la trifase.'],
      ['finestra', null, 'Ogni inverter accetta la tensione dei moduli solo dentro una finestra. Sopra il massimo si rompe. Sotto il minimo non lavora. Progettare vuol dire tenere la stringa sempre dentro la finestra.'],
      ['freddo', null, 'Con il freddo la tensione dei moduli sale. Quindi il conto si fa per la mattina più gelida dell’anno: la tensione della stringa deve restare sotto il massimo dell’inverter. <b>Questo decide quanti moduli al massimo.</b>'],
      ['caldo', null, 'Con il caldo la tensione scende. D’estate la stringa deve restare sopra il minimo dell’inverter. <b>Questo decide quanti moduli al minimo.</b>'],
      ['corrente', null, 'Anche la corrente ha un limite. Una stringa di moduli moderni dà circa 14 ampere: l’ingresso dell’inverter deve sopportarli. Due stringhe sullo stesso ingresso raddoppiano la corrente.'],
      ['clipping', null, 'È normale montare un po’ più moduli di quanto l’inverter può erogare. Nelle ore migliori l’inverter taglia la punta: si chiama clipping. Costa l’1–3% l’anno e non è un guasto.']
    ],
    accumulo: [
      ['giornonotte', null, 'Il Sole produce a mezzogiorno, la famiglia consuma mattina e sera. Senza batteria si usa solo il 25–40% di quello che si produce: il resto esce in rete, pagato poco.'],
      ['serbatoio', null, 'Una batteria ha due numeri. I <b>kWh</b> dicono quanta energia contiene: il serbatoio. I <b>kW</b> dicono quanto in fretta la dà: il rubinetto. 10 kWh a 5 kW durano 2 ore.'],
      ['cicli', null, 'Le batterie di casa sono al litio-ferro-fosfato (<b>LFP</b>): sicure e longeve. Reggono più di 6000 cariche e scariche.'],
      ['accoppiamento', null, 'Di giorno il Sole alimenta la casa e il di più carica la batteria. La sera la batteria restituisce l’energia. Negli impianti nuovi fa tutto un solo inverter, detto ibrido.'],
      ['backup', null, 'Attenzione: avere la batteria non basta per avere luce durante un blackout. Serve un inverter con la funzione di <b>backup</b>, da chiedere e progettare prima.'],
      ['tagliabatt', null, 'Quanto grande? Circa <b>1–1,5 kWh per ogni kW di moduli</b>, o quanto consumi fra sera e mattina. Una batteria troppo grande non si riempie mai: sono soldi fermi.']
    ],
    cavi: [
      ['arco', null, 'I cavi dei moduli sono <b>sempre in tensione</b> finché c’è luce: il Sole non ha un interruttore. E in corrente continua una scintilla non si spegne da sola. Mai staccare un connettore con l’impianto acceso.'],
      ['mc4', null, 'I moduli si collegano con connettori a innesto e cavi «solari», fatti per stare al sole e alla pioggia. Regola d’oro: i due connettori devono essere <b>della stessa marca</b>. Marche diverse fanno un cattivo contatto, che scalda.'],
      ['caduta', null, 'Ogni cavo si «mangia» un po’ di tensione. Più è lungo e sottile, più ne perde. Si sceglie lo spessore in modo da perdere meno dell’1–2%.'],
      ['lista', { t: 'nel quadro lato moduli', items: ['Sezionatore: stacca le stringhe', 'Scaricatori: deviano i fulmini', 'Fusibili: solo con 3 o più stringhe'] }, 'Fra moduli e inverter c’è un quadro con un <b>sezionatore</b> per staccare le stringhe e gli <b>scaricatori</b> contro i fulmini. I <b>fusibili</b> servono solo con tre o più stringhe in parallelo.'],
      ['lista', { t: 'nel quadro lato casa', items: ['Magnetotermico: troppa corrente', 'Differenziale: dispersioni', 'Scaricatori: fulmini', 'Protezione di interfaccia: rete'] }, 'Fra inverter e casa ci sono i normali interruttori di protezione. In più c’è la <b>protezione di interfaccia</b>: stacca l’impianto se la rete ha problemi. Nei piccoli impianti è già dentro l’inverter.'],
      ['terra', null, 'Cornici e strutture di metallo si collegano a terra con un cavo giallo-verde. Se qualcosa va storto, la corrente trova una strada sicura verso il terreno invece di passare da una persona.'],
      ['quota', null, 'Sui tetti il pericolo più grande è cadere. Si lavora con ponteggi e parapetti, oppure agganciati a una linea vita. Attenzione ai lucernari: non reggono il peso di una persona.']
    ],
    progetto: [
      ['lista', { t: 'che cosa si guarda', items: ['Bolletta: kWh in un anno', 'Abitudini di consumo', 'Tetto: verso e pendenza', 'Ombre (a dicembre)', 'Percorso dei cavi', 'Vincoli e permessi'] }, 'Tutto parte da una visita. Si guarda la bolletta (quanti kWh in un anno), il tetto (da che parte guarda, quanto è inclinato, quanto spazio c’è), le ombre e dove passeranno i cavi.'],
      ['barre', { items: [['Nord', 1200], ['Centro', 1400], ['Sud', 1550]], max: 1700, u: ' kWh', t: 'prodotti in un anno da 1 kW di moduli' }, 'Ogni kW di moduli produce in un anno circa <b>1200 kWh al Nord, 1400 al Centro, 1550 al Sud</b>. Per un calcolo preciso si usa PVGIS, uno strumento gratuito della Commissione Europea.'],
      ['cascata', null, 'Fra la luce che arriva e l’energia che esce si perde circa il 20%: il caldo, la polvere, i cavi, l’inverter. Un impianto fatto bene consegna l’<b>80–85%</b> del massimo teorico.'],
      ['taglia', null, 'Per scegliere la taglia si divide il consumo di un anno per quanto produce 1 kW nella zona. A Roma: 4500 ÷ 1400 = circa 3,2 kW, cioè 8 moduli. Se arriveranno pompa di calore o auto elettrica conviene abbondare.'],
      ['file', null, 'Sul tetto servono circa <b>5 m² per ogni kW</b>. Sui tetti piani i moduli si mettono in file inclinate, abbastanza distanti da non farsi ombra a dicembre.'],
      ['strutture', null, 'I moduli si fissano in modo diverso su ogni tetto: staffe sotto le tegole, morsetti sulla lamiera, zavorre sul tetto piano. Il tetto deve reggere il peso e restare impermeabile.'],
      ['unifilare', null, 'Ecco l’impianto completo, in fila: moduli, quadro, inverter con la batteria, quadro di casa, contatore, rete. Questo disegno si chiama <b>schema unifilare</b>: se lo sai leggere, sai come è fatto un impianto.']
    ],
    cantiere: [
      ['lista', { t: 'dal progetto all’accensione', items: ['Sopralluogo e progetto', 'Permessi, se servono', 'Domanda al distributore', 'Installazione', 'Certificato di conformità', 'Nuovo contatore', 'Contratto per l’energia'] }, 'Un impianto non è solo montaggio. Si chiede la connessione al distributore, si installa, si certifica che è fatto a regola d’arte e il distributore mette un contatore che conta in due direzioni. Per le case c’è una procedura semplificata.'],
      ['montaggio', null, 'Si monta sempre nello stesso ordine: ancoraggi alla struttura del tetto, profili, moduli, cavi. Per ultime le misure di controllo e l’accensione.'],
      ['multimetro', null, 'Prima di accendere si misura. Per ogni stringa: tensione giusta, corrente giusta, nessuna dispersione verso terra, più e meno non invertiti. Dieci minuti che evitano di tornare sul tetto.'],
      ['monitor', null, 'Un impianto chiede poca manutenzione. Il primo controllo lo fa l’app: se la produzione cala, lo vedi subito. Una volta l’anno un’ispezione. La pulizia solo quando serve, con acqua e spazzola morbida.'],
      ['termocamera', null, 'I guasti più comuni: una cella che scalda, un connettore bruciato, un cavo che disperde con l’umidità. Con una termocamera i punti caldi si vedono subito.'],
      ['lista', { t: 'gli attrezzi del mestiere', items: ['Multimetro', 'Pinza amperometrica', 'Misuratore di isolamento', 'Solarimetro', 'Termocamera'] }, 'Gli strumenti di chi fa questo lavoro: multimetro e pinza per tensioni e correnti, misuratore di isolamento, solarimetro per sapere quanta luce c’è, termocamera per i punti caldi.']
    ],
    conti: [
      ['barre', { items: [['6 kW di moduli', 9600], ['Batteria 5 kWh', 3000]], max: 11000, u: ' €', t: 'ordine di grandezza per una casa' }, 'Un impianto per una casa costa all’incirca <b>1300–2200 € per ogni kW</b>, tutto compreso. La batteria costa 400–800 € per ogni kWh. Sono ordini di grandezza: servono sempre preventivi veri.'],
      ['duestrade', null, 'Ogni kWh prodotto prende una di due strade. Se lo usi in casa, risparmi il prezzo pieno della bolletta. Se va in rete, te lo pagano molto meno. <b>Usare la propria energia vale 2–4 volte più che cederla.</b>'],
      ['lista', { t: 'aiuti e regole', items: ['Detrazione fiscale in 10 anni', 'IVA ridotta al 10%', 'Energia in rete pagata dal GSE', 'Comunità energetiche'] }, 'Lo Stato aiuta: una parte della spesa torna indietro come detrazione fiscale in 10 anni e l’IVA è ridotta. L’energia ceduta alla rete viene pagata. Le percentuali cambiano spesso: vanno sempre verificate.'],
      ['rientro', null, 'In quanto tempo si ripaga? Si divide il costo per il risparmio di un anno. Di solito escono <b>5–9 anni</b>. Poi l’impianto continua a produrre per altri 15–20.'],
      ['sposta', null, 'Il modo più semplice per guadagnare di più non costa nulla: usare lavatrice, lavastoviglie e boiler quando c’è il Sole.'],
      ['barre', { items: [['Dal tuo tetto', 0.06], ['Dalla rete', 0.28, 'var(--bad)']], max: 0.36, u: ' €', d: 2, t: 'quanto costa 1 kWh' }, 'Dividendo il costo dell’impianto per tutta l’energia che produrrà in 25 anni, ogni kWh costa circa 6 centesimi. Dalla rete ne costa 25–30.']
    ]
  };
  window.CORSO.moduli.forEach(m => (X[m.id] || []).forEach((x, i) => { const c = m.concetti[i]; if (c) { c.v = x[0]; c.va = x[1]; c.s = x[2]; } }));
})();
