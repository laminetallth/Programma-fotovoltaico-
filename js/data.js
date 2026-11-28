/* Contenuti del corso. Ogni modulo: scena → concetti → laboratorio → cantiere → quiz. */
window.CORSO = {
  moduli: [
    /* ------------------------------------------------------------------ 1 */
    {
      id: 'sole', titolo: 'Il Sole è il tuo combustibile', breve: 'Irraggiamento, percorso solare, inclinazione e orientamento',
      durata: '25 min',
      scena: 'Mezzogiorno di una giornata limpida di giugno, su un tetto a Roma. Il solarimetro che hai in mano segna circa 1000 W/m²: su ogni metro quadro sta arrivando la potenza di un asciugacapelli. Tutto il tuo mestiere consiste nel catturarne il più possibile, per più ore possibile.',
      obiettivi: ['Distinguere potenza (kW) ed energia (kWh) senza più sbagliare', 'Capire come si muove il Sole e perché l’ombra d’inverno è più lunga', 'Scegliere inclinazione e orientamento sapendo quanto costa ogni compromesso'],
      concetti: [
        { t: 'Potenza ed energia: il primo scoglio', h: `
          <p>La <b>potenza</b> è quanto forte spingi in un istante e si misura in watt (W) o kilowatt (kW). L’<b>energia</b> è quanta strada hai fatto spingendo per un certo tempo e si misura in kilowattora (kWh).</p>
          <div class="formula">energia [kWh] = potenza [kW] × tempo [h]</div>
          <div class="analogia"><b>Analogia</b>La potenza è il tachimetro, l’energia è il contachilometri. Andare a 100 km/h per 2 ore fa 200 km; produrre 3 kW per 2 ore fa 6 kWh.</div>
          <p>Per la luce vale lo stesso. L’<b>irraggiamento</b> è la potenza che arriva su un metro quadro (W/m²). L’<b>irradiazione</b> è l’energia accumulata nel tempo (kWh/m²). La bolletta si paga in kWh, l’impianto si compra in kW.</p>` },
        { t: 'Quanta luce arriva davvero', h: `
          <p>Fuori dall’atmosfera arrivano 1361 W/m² (costante solare). Attraversando l’aria una parte si perde: al suolo, con cielo limpido e Sole alto, si arriva a circa <b>1000 W/m²</b>. È il valore usato come riferimento per provare tutti i moduli.</p>
          <p>In un anno, su un metro quadro orizzontale, in Italia si raccolgono all’incirca:</p>
          <div class="tabwrap"><table class="tab"><thead><tr><th>Zona</th><th>Irradiazione annua orizzontale</th><th>Esempio</th></tr></thead><tbody>
          <tr><td>Nord</td><td class="num">1250–1450 kWh/m²</td><td>Milano, Torino, Venezia</td></tr>
          <tr><td>Centro</td><td class="num">1450–1650 kWh/m²</td><td>Firenze, Roma</td></tr>
          <tr><td>Sud e isole</td><td class="num">1600–1850 kWh/m²</td><td>Bari, Palermo, Cagliari</td></tr></tbody></table></div>` },
        { t: 'Diretta, diffusa, riflessa', h: `
          <p>La luce arriva al modulo per tre strade. La <b>diretta</b> viaggia in linea retta dal disco solare: è quella che fa le ombre nette. La <b>diffusa</b> è stata sparpagliata da aria e nuvole e arriva da tutto il cielo. La <b>riflessa</b> (albedo) rimbalza da terreno, neve, tetti chiari.</p>
          <p>Con cielo coperto resta quasi solo la diffusa: 100–300 W/m². L’impianto non si ferma, lavora al 10–30%.</p>` },
        { t: 'Ore di sole equivalenti', h: `
          <p>Se in un giorno arrivano 5 kWh/m², è come se il Sole avesse brillato a 1000 W/m² per <b>5 ore</b>. Si chiamano ore equivalenti (o ore di picco) e sono comodissime: un impianto da 1 kWp, in quel giorno, produce circa 5 kWh meno le perdite.</p>
          <div class="formula">ore equivalenti = kWh/m² ricevuti ÷ 1 kW/m²</div>` },
        { t: 'Come si muove il Sole', h: `
          <p>La posizione del Sole si descrive con due angoli: l’<b>altezza</b> (o elevazione) sopra l’orizzonte e l’<b>azimut</b>, cioè la direzione sulla bussola. In estate il Sole sorge a nord-est, sale molto e tramonta a nord-ovest. In inverno fa un arco basso e corto da sud-est a sud-ovest.</p>
          <div class="formula">altezza a mezzogiorno = 90° − latitudine ± 23,45°</div>
          <p>A Roma (latitudine 42°) il Sole a mezzogiorno è a 71,5° il 21 giugno e a soli 24,5° il 21 dicembre. Conseguenza pratica: a dicembre un camino alto 1 m proietta un’ombra lunga più di 2 m. <b>Le ombre si valutano sempre d’inverno.</b></p>` },
        { t: 'Inclinazione e orientamento', h: `
          <p>Il modulo rende di più quando la luce lo colpisce perpendicolare. Poiché il Sole si muove, si cerca il miglior compromesso sull’anno. In Italia è circa <b>30–35° di inclinazione (tilt), rivolto a Sud</b>.</p>
          <div class="tabwrap"><table class="tab"><thead><tr><th>Posa</th><th>Produzione annua rispetto all’ottimo</th></tr></thead><tbody>
          <tr><td>Sud, 30°</td><td class="num">100%</td></tr>
          <tr><td>Sud-Est o Sud-Ovest, 30°</td><td class="num">95–97%</td></tr>
          <tr><td>Piano orizzontale</td><td class="num">87–90%</td></tr>
          <tr><td>Est o Ovest, 30°</td><td class="num">83–88%</td></tr>
          <tr><td>Sud, verticale (facciata)</td><td class="num">65–70%</td></tr>
          <tr><td>Nord, 30°</td><td class="num">60–65%</td></tr></tbody></table></div>
          <p>Due cose da notare. Primo: un tetto a Est o a Ovest perde solo il 12–17%, quindi è quasi sempre un buon tetto. Secondo: un tilt più alto sposta produzione verso l’inverno, uno più basso verso l’estate.</p>` }
      ],
      lab: { sim: 'sole', titolo: 'Diagramma solare', intro: 'Muovi il Sole nel cielo e orienta il modulo. Il punto ambra è il Sole, il mirino è la direzione in cui guarda il modulo: più sono vicini, più energia raccogli.',
        prove: ['Imposta dicembre e poi giugno alle 12: di quanto cambia l’altezza del Sole?', 'A giugno prova tilt 0°, 30° e 60°: quale raccoglie più energia nel giorno? Ripeti a dicembre.', 'Gira il modulo a Est (−90°): a che ora arriva ora il picco? Quanta energia giornaliera perdi rispetto a Sud?'] },
      errori: ['Dire «un impianto da 6 kWh»: l’impianto è da 6 kW (potenza), i kWh sono ciò che produce.', 'Pensare che serva il caldo. Serve la luce: il caldo anzi riduce il rendimento.', 'Valutare le ombre a giugno. Con il Sole basso di dicembre le ombre sono 2–3 volte più lunghe.'],
      ricorda: ['1000 W/m² è il riferimento di cielo limpido.', 'kWh/m² al giorno = ore equivalenti di pieno sole.', 'Ottimo italiano: Sud, 30–35°. Est e Ovest perdono poco.', 'Altezza del Sole a mezzogiorno = 90° − latitudine ± 23,45°.'],
      quiz: [
        { q: 'Un impianto eroga 4 kW costanti per 3 ore. Quanta energia ha prodotto?', a: ['4 kWh', '7 kWh', '12 kWh', '1,33 kWh'], ok: 2, p: 'Energia = potenza × tempo: 4 kW × 3 h = 12 kWh.' },
        { q: 'Che cosa indica il valore 1000 W/m²?', a: ['L’energia che arriva in un anno', 'L’irraggiamento tipico al suolo con cielo limpido, usato come riferimento', 'La potenza di un modulo', 'La costante solare fuori dall’atmosfera'], ok: 1, p: 'È l’irraggiamento di riferimento al suolo. Fuori dall’atmosfera il valore è 1361 W/m².' },
        { q: 'Con cielo completamente coperto un impianto fotovoltaico…', a: ['si spegne', 'produce come sempre', 'produce poco, grazie alla radiazione diffusa', 'produce solo se fa caldo'], ok: 2, p: 'Resta la componente diffusa (100–300 W/m²): l’impianto lavora al 10–30%.' },
        { q: 'A Milano (latitudine 45,5°) quanto è alto il Sole a mezzogiorno del 21 dicembre?', a: ['Circa 21°', 'Circa 45°', 'Circa 68°', 'Circa 5°'], ok: 0, p: '90 − 45,5 − 23,45 = 21°. Per questo le ombre invernali sono lunghissime.' },
        { q: 'Un cliente ha solo una falda a Ovest con 25° di pendenza. Che cosa gli dici?', a: ['Non conviene installare', 'Perderà circa metà della produzione', 'Perderà intorno al 15% rispetto al Sud: resta un buon tetto', 'Bisogna inclinare i moduli a 60°'], ok: 2, p: 'Est e Ovest con tilt moderato perdono il 12–17%: l’impianto resta conveniente.' }
      ]
    },
    /* ------------------------------------------------------------------ 2 */
    {
      id: 'cella', titolo: 'Dalla luce alla corrente: la cella', breve: 'Effetto fotovoltaico, silicio, tecnologie di cella',
      durata: '25 min',
      scena: 'Hai in mano una cella di silicio: un quadrato blu scuro spesso meno di due decimi di millimetro, fragile come un wafer. Non ha parti in movimento, non fa rumore, non consuma nulla. Eppure, appena la giri verso la finestra, il multimetro segna 0,6 volt.',
      obiettivi: ['Spiegare a un cliente, in trenta secondi, come nasce la corrente', 'Sapere perché il rendimento non può essere il 100%', 'Riconoscere le tecnologie in commercio: PERC, TOPCon, HJT, back contact'],
      concetti: [
        { t: 'Il silicio e il drogaggio', h: `
          <p>Il silicio è un <b>semiconduttore</b>: di suo conduce poco. Lo si rende utile aggiungendo quantità minuscole di altri elementi (drogaggio). Con il <b>fosforo</b> si ottiene silicio di <b>tipo n</b>, che ha elettroni liberi in più. Con il <b>boro</b> si ottiene silicio di <b>tipo p</b>, che ha «lacune», cioè posti liberi dove un elettrone può andare.</p>
          <p>Una cella è un sandwich di questi due strati. Dove si toccano nasce la <b>giunzione p-n</b>, e con lei un campo elettrico permanente.</p>
          <div class="analogia"><b>Analogia</b>La giunzione è uno scivolo a senso unico. Finché gli elettroni stanno fermi non succede niente. Appena uno viene liberato, lo scivolo lo spinge sempre dalla stessa parte.</div>` },
        { t: 'L’effetto fotovoltaico', h: `
          <p>La luce è fatta di pacchetti di energia, i <b>fotoni</b>. Quando un fotone con energia sufficiente colpisce il silicio, stacca un elettrone dal suo atomo. Il campo della giunzione lo spinge verso lo strato n, da cui esce attraverso i contatti metallici. Collegando un carico, l’elettrone attraversa il circuito, fa il suo lavoro e rientra dal lato p.</p>
          <ol><li>Il fotone entra nella cella.</li><li>Libera una coppia elettrone-lacuna.</li><li>Il campo della giunzione separa le cariche.</li><li>I contatti le raccolgono: nasce una corrente continua (DC).</li></ol>
          <p>Due regole che ritroverai ovunque: <b>più luce = più corrente</b>, in proporzione quasi perfetta. La <b>tensione</b> invece dipende dal materiale e cambia poco: una cella di silicio dà 0,6–0,7 V, qualunque sia la sua dimensione.</p>` },
        { t: 'Perché non il 100%', h: `
          <p>Per liberare un elettrone nel silicio servono almeno 1,12 eV (il «band gap»).</p>
          <ul><li>I fotoni <b>troppo deboli</b> (infrarosso lontano) attraversano la cella senza fare nulla.</li><li>I fotoni <b>troppo energetici</b> (blu, ultravioletto) liberano un elettrone e sprecano il resto in calore.</li><li>Poi ci sono riflessione, ombra dei contatti, ricombinazione e resistenze interne.</li></ul>
          <p>Il limite teorico per una cella di solo silicio è intorno al 29%. I moduli commerciali oggi stanno fra il <b>21% e il 24%</b>.</p>` },
        { t: 'Le tecnologie che troverai', h: `
          <div class="tabwrap"><table class="tab"><thead><tr><th>Tecnologia</th><th>Rendimento modulo</th><th>Coeff. temperatura</th><th>Note</th></tr></thead><tbody>
          <tr><td>Mono PERC (tipo p)</td><td class="num">20,5–21,5%</td><td class="num">−0,34 %/°C</td><td>Lo standard fino al 2023, in uscita</td></tr>
          <tr><td>TOPCon (tipo n)</td><td class="num">22–23%</td><td class="num">−0,29 %/°C</td><td>Lo standard attuale</td></tr>
          <tr><td>HJT, eterogiunzione</td><td class="num">22–23,5%</td><td class="num">−0,25 %/°C</td><td>Ottima al caldo, molto bifacciale</td></tr>
          <tr><td>Back contact (IBC, ABC)</td><td class="num">23–24,5%</td><td class="num">−0,26 %/°C</td><td>Contatti tutti sul retro, fronte pulito</td></tr>
          <tr><td>Film sottile (CdTe)</td><td class="num">18–19%</td><td class="num">−0,28 %/°C</td><td>Grandi impianti a terra</td></tr></tbody></table></div>
          <p>Il <b>policristallino</b> (celle azzurre a scaglie) non si produce praticamente più. Il silicio di <b>tipo n</b> ha sostituito il tipo p perché degrada meno e rende di più. Le celle <b>tandem silicio-perovskite</b>, che superano il limite del silicio, sono in fase di industrializzazione.</p>` },
        { t: 'Bifacciale', h: `
          <p>Una cella bifacciale raccoglie luce anche dal retro. Montata su strutture rialzate, sopra superfici chiare, guadagna il <b>5–15%</b>. Su un tetto a falda, con il modulo a pochi centimetri dalle tegole, il guadagno è quasi nullo: non venderlo come vantaggio.</p>` }
      ],
      lab: { sim: 'cella', titolo: 'Dentro la cella', intro: 'Una sezione di cella vista al microscopio. I fotoni arrivano dall’alto, liberano elettroni e la giunzione li spinge verso il contatto superiore. Da lì passano nel circuito esterno.',
        prove: ['Porta la luce a 1000 W/m² e poi a 200: guarda come cambia la corrente e quanto poco cambia la tensione.', 'Osserva il verso: gli elettroni liberati salgono sempre verso lo strato n. È il lavoro della giunzione.', 'Spegni la luce: la cella non accumula nulla, senza fotoni la corrente è zero.'] },
      errori: ['Dire che il modulo «accumula» energia: non accumula nulla, converte all’istante.', 'Confrontare i moduli solo per i watt: a parità di potenza contano rendimento (spazio), coefficiente di temperatura e garanzie.', 'Promettere il guadagno bifacciale su un tetto a falda complanare.'],
      ricorda: ['Fotone → elettrone libero → la giunzione p-n lo spinge → corrente continua.', 'Corrente proporzionale alla luce; tensione quasi fissa (0,6–0,7 V per cella).', 'Oggi lo standard è il silicio monocristallino tipo n (TOPCon), 22–23%.'],
      quiz: [
        { q: 'Che cosa fa la giunzione p-n?', a: ['Accumula energia per la notte', 'Crea un campo elettrico che spinge le cariche liberate sempre nello stesso verso', 'Trasforma la corrente continua in alternata', 'Riflette la luce in eccesso'], ok: 1, p: 'È lo «scivolo a senso unico» che separa elettroni e lacune e genera la corrente.' },
        { q: 'Se l’irraggiamento raddoppia, che cosa succede a una cella?', a: ['Raddoppia la tensione', 'Raddoppia circa la corrente, la tensione cambia poco', 'Non cambia nulla', 'Raddoppiano entrambe'], ok: 1, p: 'La corrente è proporzionale alla luce; la tensione dipende dal materiale e sale solo leggermente.' },
        { q: 'Quanto vale all’incirca la tensione di una singola cella di silicio?', a: ['12 V', '5 V', '0,6–0,7 V', '230 V'], ok: 2, p: 'Circa 0,6–0,7 V: per questo le celle si collegano in serie nel modulo.' },
        { q: 'Quale tecnologia è oggi lo standard di mercato per i moduli residenziali?', a: ['Policristallino', 'Film sottile amorfo', 'TOPCon su silicio tipo n', 'Perovskite pura'], ok: 2, p: 'TOPCon tipo n ha sostituito PERC tipo p come standard, con rendimenti del 22–23%.' },
        { q: 'Un cliente con tetto a falda chiede moduli bifacciali «perché producono il 15% in più». Che cosa rispondi?', a: ['È vero sempre', 'Sul tetto complanare il retro non riceve quasi luce: il guadagno è trascurabile', 'I bifacciali non funzionano sui tetti', 'Producono il 30% in più'], ok: 1, p: 'Il guadagno bifacciale richiede luce riflessa sul retro: strutture rialzate e superfici chiare.' }
      ]
    },
    /* ------------------------------------------------------------------ 3 */
    {
      id: 'modulo', titolo: 'Il modulo e la sua carta d’identità', breve: 'Costruzione, datasheet, curva I-V, effetto della temperatura',
      durata: '30 min',
      scena: 'Il fornitore ti consegna un bancale di moduli da 440 W. Sul retro di ognuno c’è un’etichetta con una decina di sigle: Voc, Isc, Vmpp, Impp, STC. Chi sa leggerle sa già come si comporterà l’impianto a gennaio e a ferragosto.',
      obiettivi: ['Leggere un datasheet riga per riga', 'Disegnare a mente la curva I-V e trovare il punto di massima potenza', 'Calcolare quanto perde un modulo quando scalda'],
      concetti: [
        { t: 'Da cella a modulo', h: `
          <p>Una cella dà 0,6–0,7 V: troppo poco. Collegandone molte <b>in serie</b> le tensioni si sommano. Un modulo residenziale tipico ha 54 celle (tagliate in 108 mezze celle) e arriva a circa 39 V a vuoto.</p>
          <p>Dall’alto verso il basso un modulo è fatto così: <b>vetro temperato</b> da 3,2 mm, incapsulante (EVA o POE), <b>celle</b>, ancora incapsulante, <b>backsheet</b> plastico oppure un secondo vetro (moduli vetro-vetro, più longevi), <b>cornice</b> in alluminio. Sul retro c’è la <b>scatola di giunzione</b> con tre diodi di bypass e due cavi con connettori MC4.</p>` },
        { t: 'Mezze celle (half-cut)', h: `
          <p>Tagliando la cella a metà, ogni metà porta metà corrente. Le perdite nei collegamenti dipendono dal quadrato della corrente, quindi scendono a un quarto. Inoltre il modulo viene diviso in una metà superiore e una inferiore collegate in parallelo: se l’ombra copre solo la parte bassa, la parte alta continua a lavorare.</p>` },
        { t: 'STC: le condizioni di targa', h: `
          <p>Tutti i moduli del mondo si misurano nelle stesse condizioni, dette <b>STC</b>: irraggiamento 1000 W/m², temperatura di cella 25 °C, spettro AM 1,5. La potenza in STC è la potenza di picco, in <b>Wp</b>.</p>
          <p>Attenzione: 25 °C di <i>cella</i>, non di aria. Al sole una cella sta 25–35 °C sopra l’aria. Per questo esiste un secondo dato, <b>NOCT</b> (o NMOT): con 800 W/m², aria a 20 °C e vento leggero la cella si stabilizza intorno a 42–45 °C.</p>
          <div class="formula">T cella ≈ T aria + (NOCT − 20) ÷ 800 × irraggiamento</div>
          <p>Esempio: aria a 30 °C, 1000 W/m², NOCT 45 °C → cella a circa 61 °C.</p>` },
        { t: 'Leggere il datasheet', h: `
          <p>Ecco il modulo che useremo in tutto il corso:</p>
          <div class="tabwrap"><table class="tab"><thead><tr><th>Dato</th><th>Valore</th><th>Che cosa significa</th></tr></thead><tbody>
          <tr><td>Pmax</td><td class="num">440 Wp</td><td>Potenza massima in STC</td></tr>
          <tr><td>Voc</td><td class="num">39,2 V</td><td>Tensione a vuoto: nessun carico collegato, corrente zero</td></tr>
          <tr><td>Isc</td><td class="num">14,0 A</td><td>Corrente di corto circuito: tensione zero</td></tr>
          <tr><td>Vmpp</td><td class="num">32,9 V</td><td>Tensione nel punto di massima potenza</td></tr>
          <tr><td>Impp</td><td class="num">13,38 A</td><td>Corrente nel punto di massima potenza</td></tr>
          <tr><td>Rendimento</td><td class="num">22,5%</td><td>440 W ÷ (1,953 m² × 1000 W/m²)</td></tr>
          <tr><td>Coeff. temp. Pmax</td><td class="num">−0,30 %/°C</td><td>Potenza persa per ogni grado sopra i 25 °C</td></tr>
          <tr><td>Coeff. temp. Voc</td><td class="num">−0,25 %/°C</td><td>Tensione persa (o guadagnata al freddo) per grado</td></tr>
          <tr><td>Coeff. temp. Isc</td><td class="num">+0,045 %/°C</td><td>La corrente sale appena con il caldo</td></tr>
          <tr><td>Tensione max di sistema</td><td class="num">1500 V DC</td><td>Limite di isolamento della stringa</td></tr>
          <tr><td>Fusibile max in serie</td><td class="num">25 A</td><td>Massima corrente inversa tollerata</td></tr>
          <tr><td>Dimensioni e peso</td><td class="num">1722 × 1134 × 30 mm, 21 kg</td><td>Circa 1,95 m²</td></tr></tbody></table></div>` },
        { t: 'La curva I-V', h: `
          <p>Un modulo non ha «una» tensione e «una» corrente: ha una curva. A sinistra c’è il corto circuito (Isc, tensione zero), a destra il circuito aperto (Voc, corrente zero). In entrambi gli estremi la potenza è zero, perché <b>P = V × I</b>.</p>
          <p>In mezzo, sul «ginocchio» della curva, c’è il <b>punto di massima potenza (MPP)</b>. Tenere il modulo su quel punto è il lavoro dell’inverter.</p>
          <div class="analogia"><b>Analogia</b>Pensa alle marce di una bici. Troppo dura e non giri i pedali (tanta forza, zero giri). Troppo agile e giri a vuoto (tanti giri, zero forza). La potenza massima sta in mezzo.</div>` },
        { t: 'Luce e temperatura spostano la curva', h: `
          <p><b>La luce muove la corrente</b>: metà irraggiamento, metà Isc. <b>La temperatura muove la tensione</b>: più caldo, meno Voc.</p>
          <p>In un giorno d’estate, con la cella a 65 °C, siamo 40 °C sopra STC:</p>
          <div class="formula">perdita = 40 °C × 0,30 %/°C = 12%  →  440 W × 0,88 = 387 W</div>
          <p>Al contrario, in una mattina limpida a −5 °C la tensione <i>sale</i> oltre il valore di targa. Questo dettaglio decide quanti moduli puoi mettere in serie (modulo 5).</p>` },
        { t: 'Degrado e garanzie', h: `
          <p>Un modulo tipo n perde circa l’1% il primo anno e lo 0,4% in ognuno dei successivi. Le garanzie sono due: di <b>prodotto</b> (difetti, 15–25 anni) e di <b>prestazione</b> (di solito 87–89% della potenza dopo 25–30 anni). Controlla sempre le certificazioni IEC 61215 e IEC 61730.</p>` }
      ],
      lab: { sim: 'curvaiv', titolo: 'Banco prova modulo', intro: 'Il modulo da 440 W del corso sul banco di prova. La linea blu è la corrente (curva I-V), quella ambra la potenza. Il punto è l’MPP. La curva tratteggiata è la targa STC, per confronto.',
        prove: ['Dimezza l’irraggiamento: che cosa succede a Isc? E a Voc?', 'Riporta 1000 W/m² e scalda la cella da 25 a 70 °C: quanti watt perdi? Verifica con il coefficiente −0,30 %/°C.', 'Simula un’alba limpida di gennaio: 200 W/m² e cella a −5 °C. La tensione a vuoto supera il valore di targa?'] },
      errori: ['Aspettarsi 440 W da un modulo da 440 Wp a ferragosto: al caldo ne dà 380–400.', 'Misurare la Voc di una stringa e trovarla più bassa della targa in estate: è normale, è la temperatura.', 'Ignorare il coefficiente di temperatura nei climi caldi: fra −0,25 e −0,35 %/°C c’è un 3–4% di energia annua.'],
      ricorda: ['STC = 1000 W/m², cella a 25 °C. La realtà è quasi sempre più calda.', 'Voc e Isc sono gli estremi; la potenza sta nel ginocchio (MPP).', 'Luce → corrente. Temperatura → tensione.', 'Ogni 10 °C in più: circa −3% di potenza.'],
      quiz: [
        { q: 'In quali condizioni un modulo eroga la sua corrente di corto circuito Isc?', a: ['Con i morsetti aperti', 'Con i morsetti collegati fra loro: tensione zero', 'Nel punto di massima potenza', 'Di notte'], ok: 1, p: 'Isc si misura con tensione zero. La potenza erogata in quel punto è nulla.' },
        { q: 'Un modulo da 440 Wp con coefficiente −0,30 %/°C lavora con la cella a 75 °C e 1000 W/m². Quanto eroga circa?', a: ['440 W', '418 W', '374 W', '308 W'], ok: 2, p: 'ΔT = 50 °C → −15% → 440 × 0,85 = 374 W.' },
        { q: 'Che cosa significa STC?', a: ['1000 W/m², cella a 25 °C, spettro AM 1,5', '800 W/m², aria a 20 °C', '1000 W/m², aria a 25 °C', 'Mezzogiorno del 21 giugno'], ok: 0, p: 'Sono le condizioni standard di prova. Nota: 25 °C di cella, non di aria.' },
        { q: 'Aria a 35 °C, irraggiamento 1000 W/m², NOCT 45 °C. A che temperatura lavora circa la cella?', a: ['35 °C', '45 °C', '66 °C', '90 °C'], ok: 2, p: '35 + (45 − 20) ÷ 800 × 1000 = 35 + 31 = 66 °C.' },
        { q: 'In una mattina limpida a −10 °C la tensione a vuoto del modulo, rispetto alla targa, è…', a: ['più bassa', 'uguale', 'più alta', 'zero'], ok: 2, p: 'Il freddo alza la tensione: +0,25% per ogni grado sotto i 25 °C, quindi circa +9%.' }
      ]
    },
    /* ------------------------------------------------------------------ 4 */
    {
      id: 'ombre', titolo: 'Stringhe, ombre e mismatch', breve: 'Serie e parallelo, diodi di bypass, ottimizzatori e microinverter',
      durata: '30 min',
      scena: 'Un cliente ti chiama: «L’impianto ha due anni, ma d’inverno dopo le tre del pomeriggio la produzione crolla». Sali sul tetto. C’è un comignolo che a quell’ora allunga la sua ombra su mezzo modulo. Mezzo modulo su dodici: eppure la stringa perde molto più di un ventiquattresimo.',
      obiettivi: ['Sapere che cosa si somma in serie e che cosa in parallelo', 'Capire perché una piccola ombra fa un grande danno e come lavorano i diodi di bypass', 'Decidere quando servono ottimizzatori o microinverter e quando no'],
      concetti: [
        { t: 'Serie e parallelo', h: `
          <p>Più moduli collegati uno dopo l’altro formano una <b>stringa</b>.</p>
          <div class="tabwrap"><table class="tab"><thead><tr><th>Collegamento</th><th>Tensione</th><th>Corrente</th><th>10 moduli da 39,2 V / 14 A</th></tr></thead><tbody>
          <tr><td>Serie</td><td>si somma</td><td>resta quella di un modulo</td><td class="num">392 V, 14 A</td></tr>
          <tr><td>Parallelo</td><td>resta quella di un modulo</td><td>si somma</td><td class="num">39,2 V, 140 A</td></tr></tbody></table></div>
          <p>Si lavora in serie perché tensioni alte e correnti basse significano cavi sottili e poche perdite. Più stringhe uguali possono poi andare in parallelo sullo stesso ingresso dell’inverter.</p>` },
        { t: 'La stringa va al passo del più lento', h: `
          <p>In serie la corrente è la stessa per tutti. Se un modulo ne può dare meno (perché è in ombra, sporco, diverso o orientato altrove) frena tutti gli altri. Si chiama <b>mismatch</b>.</p>
          <div class="analogia"><b>Analogia</b>Una fila di persone legate in cordata cammina alla velocità del più lento. Una strozzatura in un tubo limita la portata di tutto il tubo.</div>
          <p>Da qui la regola d’oro: <b>nella stessa stringa solo moduli identici, con la stessa inclinazione e lo stesso orientamento</b>. Falde diverse vanno su ingressi MPPT diversi.</p>` },
        { t: 'Che cosa fa un’ombra', h: `
          <p>Una cella in ombra genera poca corrente. Le altre celle della stringa cercano di spingere la loro corrente attraverso di lei: la cella ombreggiata smette di produrre e diventa un <b>carico</b>, dissipa potenza e si scalda. È l’<b>hot-spot</b>: può superare i 100 °C e danneggiare il modulo.</p>` },
        { t: 'Il diodo di bypass', h: `
          <p>Per evitarlo ogni modulo è diviso in <b>tre sottostringhe</b>, ognuna protetta da un diodo di bypass. Quando una sottostringa è in ombra, il diodo le apre una scorciatoia: la corrente della stringa passa di lì e salta le celle in difficoltà.</p>
          <p>Risultato: si perde un terzo di quel modulo, non tutta la stringa. Il prezzo è che la curva di potenza della stringa ora ha <b>più gobbe</b>. L’inverter deve saper trovare la più alta (funzione di scansione o «gestione ombre»), altrimenti si ferma su un massimo sbagliato.</p>` },
        { t: 'Conta anche la forma dell’ombra', h: `
          <p>Le tre sottostringhe corrono lungo il lato lungo del modulo. Con i moduli montati in verticale, un’ombra stretta e verticale (un palo, un’antenna) ne tocca una sola. Un’ombra bassa e orizzontale (un parapetto, la fila davanti, la neve) le tocca tutte e tre e spegne l’intero modulo. In quei casi conviene montare i moduli in orizzontale.</p>` },
        { t: 'Ottimizzatori e microinverter', h: `
          <p>Sono elettroniche montate dietro ogni modulo che cercano il punto di massima potenza <b>modulo per modulo</b>. L’<b>ottimizzatore</b> resta in corrente continua e lavora con un inverter centrale. Il <b>microinverter</b> converte subito in alternata.</p>
          <div class="tabwrap"><table class="tab"><thead><tr><th>Convengono quando…</th><th>Non servono quando…</th></tr></thead><tbody>
          <tr><td>ci sono ombre parziali ricorrenti che non puoi evitare</td><td>il tetto è libero da ombre</td></tr>
          <tr><td>le falde sono tante e piccole, con orientamenti diversi</td><td>hai una o due falde regolari</td></tr>
          <tr><td>serve il monitoraggio di ogni singolo modulo</td><td>basta il dato di stringa</td></tr>
          <tr><td>è richiesto lo spegnimento rapido a livello di modulo</td><td>vuoi il minimo di elettronica sul tetto</td></tr></tbody></table></div>
          <p>Un’avvertenza onesta: con ombre nette su poche zone, i diodi di bypass e un inverter con scansione recuperano già quasi tutto. L’elettronica di modulo guadagna davvero quando <b>interi moduli ricevono luce diversa</b>: rami, velature, sporco irregolare, orientamenti differenti.</p>
          <p>E prima di aggiungere elettronica chiediti sempre: posso spostare i moduli fuori dall’ombra?</p>` }
      ],
      lab: { sim: 'ombre', titolo: 'Campo prova ombre', intro: 'Una stringa di 6 moduli da 440 W. Ogni modulo ha tre sottostringhe: tocca una zona per metterla in ombra. Confronta le tre architetture.',
        prove: ['Ombreggia una sola zona: quanto perde la stringa con i diodi di bypass? E senza? Conta le gobbe della curva.', 'Premi «Tre moduli, 1 zona ciascuno» e poi «Un modulo intero»: tre zone in ombra in entrambi i casi. Gli ottimizzatori recuperano qualcosa?', 'Premi «Velo di rami su 2 moduli»: ora l’elettronica di modulo fa la differenza. Poi abbassa la luce al 15%: quanto si riduce il vantaggio?'] },
      errori: ['Mettere nella stessa stringa moduli di due falde diverse.', 'Sostituire un modulo rotto con uno di potenza o corrente diversa senza verificare la compatibilità.', 'Vendere ottimizzatori su un tetto senza ombre: costo e punti di guasto in più, guadagno quasi nullo.'],
      ricorda: ['Serie: si sommano le tensioni. Parallelo: si sommano le correnti.', 'In serie comanda il modulo più debole.', 'Tre diodi di bypass per modulo: un’ombra costa a multipli di un terzo di modulo.', 'Prima si evita l’ombra, poi si ragiona di elettronica.'],
      quiz: [
        { q: '8 moduli da 39,2 V e 14 A collegati in serie danno, a vuoto e in corto…', a: ['39,2 V e 112 A', '313,6 V e 14 A', '313,6 V e 112 A', '39,2 V e 14 A'], ok: 1, p: 'In serie le tensioni si sommano (8 × 39,2 = 313,6 V), la corrente resta 14 A.' },
        { q: 'A che cosa serve il diodo di bypass?', a: ['Ad aumentare la tensione', 'A far saltare alla corrente una sottostringa in ombra, proteggendola dall’hot-spot', 'A convertire in corrente alternata', 'A impedire la scarica notturna della batteria'], ok: 1, p: 'Offre una via alternativa alla corrente: si perde la sottostringa, non tutta la stringa.' },
        { q: 'Hai una falda a Est e una a Ovest, 8 moduli ciascuna. Come le colleghi?', a: ['Tutte e 16 in un’unica stringa', 'Due stringhe da 8 in parallelo sullo stesso MPPT', 'Due stringhe da 8 su due MPPT separati', 'Non si può fare'], ok: 2, p: 'Orientamenti diversi lavorano in punti diversi: servono inseguitori MPPT indipendenti.' },
        { q: 'Moduli montati in verticale: quale ombra è più dannosa?', a: ['Una striscia verticale stretta su un lato', 'Una fascia orizzontale lungo il bordo inferiore', 'Sono identiche', 'Nessuna, ci sono i diodi'], ok: 1, p: 'La fascia orizzontale tocca tutte e tre le sottostringhe e manda in bypass l’intero modulo.' },
        { q: 'Su un tetto a falda unica a Sud, senza alcuna ombra, gli ottimizzatori…', a: ['raddoppiano la produzione', 'sono obbligatori per legge', 'aggiungono costo e componenti con un guadagno quasi nullo', 'sostituiscono l’inverter'], ok: 2, p: 'Senza mismatch non c’è niente da recuperare. Hanno senso per ombre, falde multiple, monitoraggio.' }
      ]
    },
    /* ------------------------------------------------------------------ 5 */
    {
      id: 'inverter', titolo: 'L’inverter e il dimensionamento delle stringhe', breve: 'MPPT, dati di targa, verifiche a freddo e a caldo',
      durata: '35 min',
      scena: 'Gennaio, pianura padana, −8 °C, cielo terso. Alle 9 del mattino il Sole colpisce i moduli gelati e la tensione di stringa sale ben oltre il valore di targa. Se chi ha progettato ha messo un modulo di troppo, in questo preciso momento l’inverter si rompe. E non è in garanzia.',
      obiettivi: ['Sapere che cosa fa un inverter e leggerne i dati di targa', 'Eseguire le tre verifiche di accoppiamento stringa-inverter', 'Capire rapporto DC/AC e clipping'],
      concetti: [
        { t: 'Che cosa fa l’inverter', h: `
          <p>I moduli producono <b>corrente continua (DC)</b>. Casa e rete usano <b>corrente alternata (AC)</b> a 230 V e 50 Hz. L’inverter fa quattro lavori:</p>
          <ol><li><b>Converte</b> DC in AC, sincronizzandosi con la rete.</li><li><b>Insegue l’MPP</b>: regola di continuo la tensione di stringa per restare sul punto di massima potenza.</li><li><b>Protegge</b>: controlla isolamento, correnti di dispersione, tensione e frequenza di rete.</li><li><b>Comunica</b>: registra la produzione e la mostra nell’app.</li></ol>
          <p>Importante: se la rete manca l’inverter <b>si spegne</b> entro frazioni di secondo (protezione anti-isola). Serve a non mandare tensione su una linea dove un tecnico sta lavorando. Senza una funzione di backup dedicata, un impianto fotovoltaico non alimenta la casa durante un blackout.</p>` },
        { t: 'Le famiglie', h: `
          <div class="tabwrap"><table class="tab"><thead><tr><th>Tipo</th><th>Dove</th><th>Caratteristica</th></tr></thead><tbody>
          <tr><td>Di stringa</td><td>Residenziale e commerciale</td><td>1–2 o più ingressi MPPT, semplice ed efficiente</td></tr>
          <tr><td>Ibrido</td><td>Impianti con accumulo</td><td>Gestisce anche la batteria, spesso con uscita di backup</td></tr>
          <tr><td>Microinverter</td><td>Tetti complessi</td><td>Uno per modulo (o ogni 2–4), tutto in AC</td></tr>
          <tr><td>Centralizzato</td><td>Grandi impianti a terra</td><td>Centinaia di kW o MW per macchina</td></tr></tbody></table></div>
          <p>In Italia la connessione <b>monofase è ammessa fino a 6 kW</b>; oltre, l’impianto deve essere trifase (norma CEI 0-21).</p>` },
        { t: 'I dati di targa che contano', h: `
          <div class="tabwrap"><table class="tab"><thead><tr><th>Dato</th><th>Esempio (6 kW ibrido)</th><th>A che cosa serve</th></tr></thead><tbody>
          <tr><td>Tensione DC massima</td><td class="num">600 V</td><td>Limite assoluto: mai superarlo, nemmeno per un secondo</td></tr>
          <tr><td>Campo MPPT</td><td class="num">90–550 V</td><td>Intervallo in cui l’inverter insegue il punto di massima potenza</td></tr>
          <tr><td>Tensione di avvio</td><td class="num">100 V</td><td>Sotto questa soglia non parte</td></tr>
          <tr><td>Corrente max per ingresso</td><td class="num">16 A (Isc 20 A)</td><td>Deve coprire la corrente della stringa</td></tr>
          <tr><td>Numero di MPPT</td><td class="num">2</td><td>Quante falde o gruppi indipendenti puoi gestire</td></tr>
          <tr><td>Potenza AC nominale</td><td class="num">6000 W</td><td>Massimo che può cedere a casa e rete</td></tr>
          <tr><td>Rendimento europeo</td><td class="num">97,5%</td><td>Rendimento medio pesato sui carichi reali</td></tr></tbody></table></div>` },
        { t: 'Verifica 1 — a freddo: la tensione massima', h: `
          <p>È la verifica che non perdona. Si prende la temperatura minima storica del sito e si calcola la tensione a vuoto della stringa:</p>
          <div class="formula">Voc max = N × Voc × [1 + β × (T min − 25)]   deve restare sotto la tensione DC massima</div>
          <p>Con 12 moduli (Voc 39,2 V, β = −0,25 %/°C) a −10 °C:</p>
          <div class="formula">12 × 39,2 × [1 + (−0,0025) × (−35)] = 470,4 × 1,0875 = 511,6 V  &lt; 600 V  ✓</div>
          <p>Quanti moduli al massimo? 600 ÷ (39,2 × 1,0875) = 14,07 → <b>14 moduli</b>. Il quindicesimo rompe l’inverter.</p>` },
        { t: 'Verifica 2 — a caldo: la tensione minima', h: `
          <p>D’estate la tensione scende. Se scende sotto il campo MPPT l’inverter non riesce più a lavorare sul punto giusto. Si calcola con la cella alla massima temperatura (aria + 30 °C circa):</p>
          <div class="formula">Vmpp min = N × Vmpp × [1 + γ × (T cella max − 25)]   deve restare sopra il minimo MPPT</div>
          <p>Con 12 moduli (Vmpp 32,9 V), cella a 70 °C e γ = −0,30 %/°C:</p>
          <div class="formula">12 × 32,9 × (1 − 0,003 × 45) = 394,8 × 0,865 = 341,5 V  &gt; 90 V  ✓</div>
          <p>Questa verifica fissa il numero <i>minimo</i> di moduli per stringa. Conviene restare comodamente sopra il minimo, non a filo.</p>` },
        { t: 'Verifica 3 — la corrente', h: `
          <p>La corrente della stringa (Impp e Isc, leggermente aumentate a caldo) deve stare sotto i limiti dell’ingresso. I moduli moderni arrivano a 14–18 A: un inverter di qualche anno fa, limitato a 11–13 A, non è adatto. Se metti due stringhe in parallelo sullo stesso ingresso, le correnti si sommano.</p>` },
        { t: 'Rapporto DC/AC e clipping', h: `
          <p>I moduli lavorano quasi sempre sotto la potenza di targa. Per questo è normale installare più kWp di moduli rispetto ai kW dell’inverter: un <b>rapporto DC/AC fra 1,1 e 1,3</b> è buona progettazione.</p>
          <p>Nelle poche ore in cui i moduli potrebbero dare di più, l’inverter taglia la potenza al proprio massimo: è il <b>clipping</b>. Sul grafico giornaliero si vede come una curva con la cima piatta. Si perde l’1–3% dell’energia annua, in cambio di un inverter più piccolo e più efficiente a carico parziale.</p>` }
      ],
      lab: { sim: 'stringa', titolo: 'Configuratore di stringa', intro: 'Scegli un inverter, il numero di moduli da 440 W in serie e le temperature del sito. La barra mostra dove cade la tensione della stringa rispetto ai limiti dell’inverter.',
        prove: ['Con l’inverter da 6 kW e −10 °C trova il numero massimo di moduli in serie. Coincide con il calcolo della lezione?', 'Porta la temperatura minima a −20 °C (località di montagna): quanti moduli devi togliere?', 'Passa al trifase da 10 kW: perché accetta stringhe molto più lunghe?'] },
      errori: ['Calcolare la Voc a 25 °C invece che alla temperatura minima: l’errore più costoso del mestiere.', 'Stringhe troppo corte che d’estate escono dal campo MPPT.', 'Scambiare il clipping per un guasto: con DC/AC maggiore di 1 la cima piatta è prevista.'],
      ricorda: ['Freddo → Voc sale → fissa il massimo numero di moduli.', 'Caldo → Vmpp scende → fissa il minimo numero di moduli.', 'La corrente di stringa deve stare sotto il limite dell’ingresso MPPT.', 'DC/AC 1,1–1,3 è normale; monofase fino a 6 kW.'],
      quiz: [
        { q: 'Per verificare che la stringa non superi la tensione massima dell’inverter si usa…', a: ['Vmpp a 25 °C', 'Voc alla temperatura minima del sito', 'Voc alla temperatura massima', 'Isc a 25 °C'], ok: 1, p: 'La tensione è massima a vuoto e al freddo: Voc corretta alla temperatura minima.' },
        { q: 'Modulo con Voc 39,2 V e β −0,25 %/°C, T min −10 °C, inverter da 600 V. Quanti moduli al massimo in serie?', a: ['12', '14', '15', '16'], ok: 1, p: '39,2 × 1,0875 = 42,6 V per modulo a −10 °C; 600 ÷ 42,6 = 14,07 → 14.' },
        { q: 'Che cosa succede quando manca la tensione di rete?', a: ['L’inverter continua ad alimentare la casa', 'L’inverter si spegne (anti-isola), salvo funzione di backup dedicata', 'I moduli smettono di generare tensione', 'L’inverter immette più potenza'], ok: 1, p: 'La protezione anti-isola stacca l’inverter. I moduli però restano in tensione finché c’è luce.' },
        { q: 'Un impianto ha 7,5 kWp di moduli e un inverter da 6 kW. Il rapporto DC/AC è 1,25. È…', a: ['un errore grave', 'vietato', 'una scelta normale, con un piccolo clipping nelle ore migliori', 'pericoloso per i moduli'], ok: 2, p: 'Fra 1,1 e 1,3 è buona pratica: si perde l’1–3% e si sfrutta meglio l’inverter.' },
        { q: 'Un cliente vuole 8 kW su contatore monofase. Che cosa gli dici?', a: ['Nessun problema', 'Oltre 6 kW la connessione deve essere trifase', 'Basta usare due inverter monofase sulla stessa fase', 'Serve la media tensione'], ok: 1, p: 'La CEI 0-21 limita a 6 kW lo squilibrio fra le fasi: oltre serve la fornitura trifase.' }
      ]
    },
    /* ------------------------------------------------------------------ 6 */
    {
      id: 'accumulo', titolo: 'L’accumulo', breve: 'Batterie LFP, kW e kWh, autoconsumo, backup',
      durata: '25 min',
      scena: 'Ore 13 di un martedì di maggio. L’impianto del signor Bianchi produce 4 kW, ma in casa non c’è nessuno: il frigorifero ne assorbe 0,2 e tutto il resto esce in rete, pagato pochi centesimi. Alle 20 la famiglia rientra, accende forno e lavatrice e ricompra energia a prezzo pieno.',
      obiettivi: ['Distinguere capacità (kWh) e potenza (kW) di una batteria', 'Capire autoconsumo e autosufficienza e come li sposta l’accumulo', 'Dimensionare una batteria senza esagerare'],
      concetti: [
        { t: 'Il problema che risolve', h: `
          <p>Il fotovoltaico produce di giorno, le famiglie consumano soprattutto mattina e sera. Due numeri misurano quanto bene produzione e consumi si incontrano:</p>
          <div class="formula">autoconsumo = energia FV usata in casa ÷ energia FV prodotta</div>
          <div class="formula">autosufficienza = energia FV usata in casa ÷ consumo totale della casa</div>
          <p>Senza batteria l’autoconsumo tipico di una casa è del <b>25–40%</b>. Con una batteria ben dimensionata sale al <b>60–80%</b>.</p>` },
        { t: 'kWh e kW: serbatoio e rubinetto', h: `
          <p>La <b>capacità</b> (kWh) dice quanta energia ci sta. La <b>potenza</b> (kW) dice quanto in fretta puoi caricarla o scaricarla.</p>
          <div class="analogia"><b>Analogia</b>La capacità è la grandezza del serbatoio, la potenza è il diametro del rubinetto. Una batteria da 10 kWh con 3 kW di potenza non può alimentare da sola un forno e un piano a induzione insieme: il resto arriva dalla rete.</div>
          <p>Controlla sempre la capacità <b>utilizzabile</b>, che può essere inferiore alla nominale.</p>` },
        { t: 'La chimica: LFP', h: `
          <p>Lo standard residenziale è il <b>litio-ferro-fosfato (LFP)</b>: stabile termicamente, oltre 6000 cicli, profondità di scarica del 90–100%, rendimento di andata e ritorno intorno al 90–95%. Le garanzie tipiche sono di 10 anni.</p>
          <p>Ogni batteria ha un <b>BMS</b> (Battery Management System) che sorveglia tensione, corrente e temperatura di ogni cella. Nota pratica: le LFP non si ricaricano bene sotto 0 °C, quindi il locale di installazione conta.</p>` },
        { t: 'Come si collega', h: `
          <div class="tabwrap"><table class="tab"><thead><tr><th>Accoppiamento</th><th>Come funziona</th><th>Quando</th></tr></thead><tbody>
          <tr><td>Lato DC</td><td>Batteria collegata a un inverter ibrido insieme ai moduli</td><td>Impianti nuovi: meno conversioni, più efficienza</td></tr>
          <tr><td>Lato AC</td><td>Batteria con un proprio inverter, collegata al quadro di casa</td><td>Aggiunta a un impianto esistente (retrofit)</td></tr></tbody></table></div>
          <p>Le batterie ad <b>alta tensione</b> (100–500 V) sono più efficienti e oggi sono le più diffuse; quelle a 48 V restano nei sistemi piccoli o isolati.</p>` },
        { t: 'Backup: non è automatico', h: `
          <p>Avere una batteria non significa avere corrente durante un blackout. Serve un inverter con <b>uscita di backup (EPS)</b> e un sistema di commutazione che isoli la casa dalla rete. Va deciso in progetto: quali carichi alimentare, con quale potenza, con quale tempo di commutazione.</p>` },
        { t: 'Quanto grande', h: `
          <p>Due regole pratiche, da usare insieme:</p>
          <ul><li>circa <b>1–1,5 kWh di batteria per ogni kWp</b> di moduli;</li><li>capacità vicina al <b>consumo fra il tramonto e l’alba</b> (spesso 4–8 kWh per una famiglia).</li></ul>
          <p>Una batteria troppo grande d’inverno non si riempie e d’estate non si svuota: sono kWh pagati e mai usati.</p>` }
      ],
      lab: { sim: 'accumulo', titolo: 'Una giornata in casa', intro: 'Ventiquattro ore di una casa con fotovoltaico. L’area ambra è la produzione, la linea scura il consumo, la linea azzurra la carica della batteria.',
        prove: ['Parti senza batteria (0 kWh) in primavera: quanto vale l’autoconsumo? Poi aggiungi 5 e 10 kWh.', 'Tieni 10 kWh e passa a inverno: la batteria riesce a riempirsi?', 'D’estate porta la batteria a 20 kWh: l’autosufficienza migliora ancora, o la batteria resta mezza piena?'] },
      errori: ['Confondere kW e kWh della batteria nel preventivo.', 'Promettere il funzionamento in blackout senza aver previsto backup e commutazione.', 'Sovradimensionare la batteria rispetto ai moduli: d’inverno resta vuota.'],
      ricorda: ['Autoconsumo: quanta della mia produzione uso. Autosufficienza: quanto del mio consumo copro.', 'LFP: sicura, oltre 6000 cicli, 10 anni di garanzia.', '1–1,5 kWh per kWp, oppure il consumo serale e notturno.', 'Il backup va chiesto e progettato a parte.'],
      quiz: [
        { q: 'Una batteria «10 kWh / 5 kW» può…', a: ['erogare 10 kW per 5 ore', 'erogare al massimo 5 kW, per circa 2 ore', 'erogare 50 kW', 'erogare 5 kWh in totale'], ok: 1, p: '10 kWh è il serbatoio, 5 kW il rubinetto: 10 ÷ 5 = 2 ore a piena potenza.' },
        { q: 'Un impianto produce 6000 kWh l’anno e ne immette in rete 3600. L’autoconsumo è…', a: ['60%', '40%', '36%', '100%'], ok: 1, p: 'Usati in casa: 6000 − 3600 = 2400 kWh. 2400 ÷ 6000 = 40%.' },
        { q: 'Perché nelle case si usa la chimica LFP?', a: ['È la più leggera', 'È stabile, sicura e dura migliaia di cicli', 'Non ha bisogno di BMS', 'Funziona meglio sotto zero'], ok: 1, p: 'Stabilità termica e lunga vita ciclica; in compenso pesa di più e soffre la ricarica sotto 0 °C.' },
        { q: 'Impianto con batteria ma senza funzione di backup. Durante un blackout…', a: ['la casa resta alimentata dalla batteria', 'l’impianto si spegne come uno senza batteria', 'i moduli alimentano la casa direttamente', 'la batteria si scarica in rete'], ok: 1, p: 'Senza uscita di backup e commutazione, la protezione anti-isola spegne tutto.' },
        { q: 'Impianto da 4 kWp, famiglia con 5 kWh di consumo serale e notturno. Quale batteria proponi?', a: ['2 kWh', '5 kWh', '20 kWh', '40 kWh'], ok: 1, p: 'Coerente con entrambe le regole: circa 1–1,5 kWh per kWp e vicino al consumo notturno.' }
      ]
    },
    /* ------------------------------------------------------------------ 7 */
    {
      id: 'cavi', titolo: 'Cavi, protezioni e sicurezza', breve: 'Lato DC, caduta di tensione, quadri, messa a terra, lavoro in quota',
      durata: '35 min',
      scena: 'Sei sul tetto e devi scollegare una stringa. L’interruttore generale di casa è aperto, l’inverter è spento. Eppure fra quei due connettori ci sono 450 volt in corrente continua, e ci resteranno finché c’è luce. Se li stacchi sotto carico, l’arco che si forma non si spegne da solo.',
      obiettivi: ['Capire perché il lato DC va trattato con più rispetto del lato AC', 'Scegliere la sezione dei cavi con il calcolo della caduta di tensione', 'Sapere che cosa c’è nei quadri DC e AC e perché'],
      concetti: [
        { t: 'Il lato DC è diverso', h: `
          <ul><li><b>Non si spegne.</b> Finché c’è luce i moduli generano tensione. Aprire l’interruttore di casa non toglie tensione ai cavi di stringa.</li><li><b>L’arco non si estingue.</b> La corrente alternata passa per lo zero cento volte al secondo e l’arco tende a spegnersi; in continua no. Un contatto lasco può bruciare per minuti.</li><li><b>Le tensioni sono alte.</b> Fino a 600 V nel residenziale, 1000–1500 V nei grandi impianti.</li></ul>
          <p>Regola di vita: <b>mai scollegare un connettore DC sotto carico</b>. Prima si spegne l’inverter e si apre il sezionatore DC, poi si verifica con la pinza amperometrica che la corrente sia zero, infine si scollega.</p>` },
        { t: 'Cavi solari e connettori', h: `
          <p>Sul lato DC si usa cavo solare <b>H1Z2Z2-K</b>: doppio isolamento, resistente a UV e intemperie, adatto fino a 1500 V DC. Le sezioni tipiche sono <b>4 e 6 mm²</b>.</p>
          <p>I connettori sono di tipo <b>MC4</b>. Tre regole:</p>
          <ol><li>Maschio e femmina <b>della stessa marca e dello stesso modello</b>. Gli accoppiamenti misti sono fra le prime cause di incendio negli impianti.</li><li>Crimpatura con la <b>pinza dedicata</b>, mai con pinze generiche.</li><li>Serraggio con la chiave apposita e connettori mai lasciati nell’acqua o appoggiati sul tetto.</li></ol>
          <p>Nella posa, andata e ritorno della stringa viaggiano <b>vicine</b>: un anello ampio fa da antenna per le sovratensioni dei fulmini.</p>` },
        { t: 'La caduta di tensione', h: `
          <p>Ogni cavo ha una resistenza e si «mangia» un po’ di tensione, cioè di energia. Si calcola così (corrente continua o monofase):</p>
          <div class="formula">ΔV = 2 × L × I × ρ ÷ S</div>
          <p>L è la lunghezza di sola andata in metri, I la corrente, S la sezione in mm², ρ la resistività del rame (circa 0,021 Ω·mm²/m a caldo). In trifase al posto di 2 si usa 1,73.</p>
          <p>Esempio: stringa a 395 V e 13,4 A, 30 m di tratta, cavo da 4 mm²:</p>
          <div class="formula">ΔV = 2 × 30 × 13,4 × 0,021 ÷ 4 = 4,2 V  →  4,2 ÷ 395 = 1,1%</div>
          <p>Obiettivo di buona pratica: <b>restare entro l’1–2%</b> su ciascun lato. Se sei sopra, aumenta la sezione.</p>` },
        { t: 'Che cosa c’è nel quadro DC', h: `
          <ul><li><b>Sezionatore DC</b>: permette di isolare le stringhe dall’inverter. Spesso è integrato nell’inverter.</li><li><b>Scaricatori di sovratensione (SPD)</b> di tipo 2: deviano a terra le sovratensioni da fulmine. Hanno una finestrella che diventa rossa a fine vita.</li><li><b>Fusibili di stringa</b>: servono solo con <b>tre o più stringhe in parallelo</b>, quando la corrente inversa potrebbe superare il limite del modulo (il «fusibile max in serie» del datasheet). Con una o due stringhe non servono.</li></ul>` },
        { t: 'Che cosa c’è nel quadro AC', h: `
          <ul><li><b>Interruttore magnetotermico</b> dedicato all’inverter, dimensionato sulla sua corrente massima.</li><li><b>Interruttore differenziale</b>: di tipo A o di tipo B secondo quanto dichiara il costruttore dell’inverter. Va sempre verificato sul manuale.</li><li><b>SPD lato AC</b>.</li><li><b>Protezione di interfaccia (SPI)</b>: stacca l’impianto se tensione o frequenza di rete escono dalle soglie. Fino a 11,08 kW è integrata nell’inverter; oltre deve essere un dispositivo esterno (CEI 0-21).</li></ul>` },
        { t: 'Messa a terra', h: `
          <p>Cornici dei moduli e strutture metalliche si collegano all’impianto di terra secondo progetto, con conduttore giallo-verde. Se l’edificio ha un impianto parafulmine (LPS), i moduli vanno tenuti alla distanza di sicurezza dalle calate oppure servono SPD di tipo 1: è un tema da progettista.</p>` },
        { t: 'Sicurezza di chi lavora', h: `
          <p>Le cadute dall’alto fanno più vittime dell’elettricità. Il D.Lgs. 81/08 impone protezioni collettive (ponteggi, parapetti) o, dove non possibile, linea vita e imbracatura. Attenzione a lucernari e coperture fragili: non reggono il peso di una persona.</p>
          <p>Sul fronte elettrico: guanti isolanti e attrezzi isolati, strumenti con categoria adeguata (CAT III 1000 V o superiore), moduli mai collegati fra loro prima che il cablaggio sia pronto.</p>` }
      ],
      lab: { sim: 'cavi', titolo: 'Calcolo della linea', intro: 'Imposta tipo di linea, corrente, tensione e lunghezza. Il calcolatore dà caduta di tensione, potenza persa e la sezione minima consigliata.',
        prove: ['Rifai l’esempio della lezione: DC, 395 V, 13,4 A, 30 m, 4 mm². Torna l’1,1%?', 'Allunga la tratta a 70 m: serve passare a 6 mm²?', 'Lato AC monofase: 6 kW a 230 V sono 26 A. Con 25 m di linea, quale sezione serve?'] },
      errori: ['Scollegare un MC4 sotto carico «tanto è un attimo».', 'Accoppiare connettori di marche diverse perché «si incastrano lo stesso».', 'Lasciare i cavi di stringa in un grande anello sul tetto.'],
      ricorda: ['Il lato DC è in tensione finché c’è luce.', 'ΔV = 2 × L × I × ρ ÷ S, obiettivo 1–2%.', 'Fusibili di stringa solo da tre stringhe in parallelo in su.', 'SPI integrata fino a 11,08 kW, esterna oltre.'],
      quiz: [
        { q: 'Hai aperto l’interruttore generale di casa. I cavi di stringa sul tetto, di giorno, sono…', a: ['senza tensione', 'ancora in tensione', 'in tensione solo se l’inverter è acceso', 'a 12 V'], ok: 1, p: 'I moduli generano tensione finché c’è luce, qualunque cosa succeda a valle.' },
        { q: 'Qual è la sequenza corretta per scollegare una stringa?', a: ['Staccare subito i connettori', 'Spegnere l’inverter, aprire il sezionatore DC, verificare corrente zero, scollegare', 'Coprire un modulo e staccare', 'Staccare prima il positivo'], ok: 1, p: 'Si elimina la corrente prima di aprire il contatto, per non innescare un arco.' },
        { q: 'Stringa da 14 A, 400 V, 40 m di tratta, cavo da 4 mm² (ρ = 0,021). La caduta di tensione è circa…', a: ['0,3%', '1,5%', '5%', '12%'], ok: 1, p: '2 × 40 × 14 × 0,021 ÷ 4 = 5,9 V; 5,9 ÷ 400 = 1,5%.' },
        { q: 'Quando servono i fusibili di stringa?', a: ['Sempre', 'Mai', 'Con tre o più stringhe in parallelo', 'Solo con le batterie'], ok: 2, p: 'Solo allora la corrente inversa delle altre stringhe può superare il limite del modulo.' },
        { q: 'Perché non si accoppiano connettori MC4 di marche diverse?', a: ['Per motivi estetici', 'Tolleranze e materiali diversi creano contatti che scaldano e possono bruciare', 'Perché hanno tensioni diverse', 'Si possono accoppiare senza problemi'], ok: 1, p: 'L’accoppiamento non certificato aumenta la resistenza di contatto: è una causa tipica di incendio.' }
      ]
    },
    /* ------------------------------------------------------------------ 8 */
    {
      id: 'progetto', titolo: 'Progettare l’impianto', breve: 'Sopralluogo, taglia, producibilità, perdite, layout',
      durata: '35 min',
      scena: 'La famiglia Rossi ti apre la porta con la bolletta in mano: 4500 kWh l’anno, contatore da 4,5 kW, villetta con una falda a Sud-Ovest. «Quanti pannelli ci servono?» È la domanda che ti faranno più spesso. Fra un’ora dovrai avere una risposta con dei numeri.',
      obiettivi: ['Condurre un sopralluogo senza dimenticare nulla', 'Passare dai consumi alla taglia in kWp e alla produzione attesa', 'Conoscere le perdite e il Performance Ratio'],
      concetti: [
        { t: 'Il sopralluogo', h: `
          <div class="tabwrap"><table class="tab"><thead><tr><th>Che cosa guardi</th><th>Che cosa ti serve sapere</th></tr></thead><tbody>
          <tr><td>Bolletta</td><td>Consumo annuo in kWh, ripartizione nelle fasce, potenza impegnata, monofase o trifase</td></tr>
          <tr><td>Abitudini</td><td>Chi è in casa di giorno; pompa di calore, auto elettrica, induzione presenti o previsti</td></tr>
          <tr><td>Tetto</td><td>Orientamento (bussola), inclinazione, superficie libera, tipo di copertura e suo stato</td></tr>
          <tr><td>Ombre</td><td>Camini, antenne, abbaini, alberi, edifici vicini: sempre pensando a dicembre</td></tr>
          <tr><td>Percorsi</td><td>Dove scendono i cavi, dove stanno inverter, batteria e quadri, distanza dal contatore</td></tr>
          <tr><td>Vincoli</td><td>Centro storico, vincolo paesaggistico, regolamento condominiale</td></tr></tbody></table></div>` },
        { t: 'Quanto produce 1 kWp', h: `
          <p>La <b>producibilità specifica</b> dice quanti kWh produce in un anno ogni kWp installato, già al netto delle perdite. Per moduli ben orientati:</p>
          <div class="tabwrap"><table class="tab"><thead><tr><th>Zona</th><th>kWh per kWp all’anno</th></tr></thead><tbody>
          <tr><td>Nord</td><td class="num">1100–1300</td></tr><tr><td>Centro</td><td class="num">1300–1450</td></tr><tr><td>Sud e isole</td><td class="num">1450–1650</td></tr></tbody></table></div>
          <p>Per un progetto reale si usa <b>PVGIS</b>, lo strumento gratuito della Commissione Europea: inserisci posizione, tilt e azimut e ottieni la produzione mese per mese.</p>` },
        { t: 'Perdite e Performance Ratio', h: `
          <p>Fra l’energia che arriva sui moduli e quella che esce dall’inverter si perde il 15–25%:</p>
          <div class="tabwrap"><table class="tab"><thead><tr><th>Voce</th><th>Perdita tipica</th></tr></thead><tbody>
          <tr><td>Temperatura</td><td class="num">5–10%</td></tr><tr><td>Sporcizia</td><td class="num">1–3%</td></tr><tr><td>Riflessione e basso irraggiamento</td><td class="num">2–4%</td></tr><tr><td>Mismatch</td><td class="num">1–2%</td></tr><tr><td>Cavi</td><td class="num">1–2%</td></tr><tr><td>Inverter</td><td class="num">2–3%</td></tr></tbody></table></div>
          <p>Il rapporto fra energia reale e teorica è il <b>Performance Ratio (PR)</b>. Un buon impianto sta fra 0,78 e 0,86.</p>
          <div class="formula">energia annua [kWh] = potenza [kWp] × irradiazione sul piano [kWh/m²] × PR</div>
          <p>Esempio: 6 kWp × 1700 kWh/m² × 0,80 = 8160 kWh l’anno.</p>` },
        { t: 'Scegliere la taglia', h: `
          <p>Si parte dai consumi:</p>
          <div class="formula">taglia [kWp] ≈ consumo annuo [kWh] ÷ producibilità specifica [kWh/kWp]</div>
          <p>Famiglia Rossi, Roma: 4500 ÷ 1400 = 3,2 kWp. Poi si ragiona:</p>
          <ul><li><b>Consumi futuri.</b> Pompa di calore, auto elettrica e induzione possono raddoppiare il fabbisogno: meglio prevederli ora.</li><li><b>Tetto.</b> Su falda servono circa <b>5 m² per kWp</b>. Su tetto piano con file inclinate 8–10 m² per kWp, per non farsi ombra a vicenda.</li><li><b>Connessione.</b> Monofase fino a 6 kW.</li><li><b>Costo marginale.</b> Con ponteggio, pratiche e inverter già pagati, i kWp in più costano poco.</li></ul>` },
        { t: 'Disporre i moduli', h: `
          <p>Sul disegno del tetto: lascia un margine dai bordi (vento, manutenzione, eventuali prescrizioni), evita le zone d’ombra di camini e abbaini, raggruppa i moduli in stringhe di uguale orientamento.</p>
          <p>Su tetto piano la distanza fra le file si calcola con il Sole del 21 dicembre a mezzogiorno:</p>
          <div class="formula">distanza = altezza della fila ÷ tan(altezza del Sole)</div>
          <p>Un’alternativa diffusa è la posa <b>Est-Ovest a bassa inclinazione</b> (10–15°): produce un po’ meno per modulo, ma ne fa stare molti di più sullo stesso tetto e distribuisce meglio la produzione nel giorno.</p>` },
        { t: 'Le strutture', h: `
          <ul><li><b>Tegole o coppi</b>: staffe fissate ai travetti sotto la tegola, profili in alluminio, morsetti. L’impermeabilità del tetto va preservata.</li><li><b>Lamiera grecata</b>: morsetti o mini-profili fissati sulle greche.</li><li><b>Tetto piano</b>: strutture zavorrate, senza forare la guaina. Serve la verifica dei carichi (peso proprio, zavorre, neve) e del vento.</li></ul>
          <p>Un impianto pesa 12–15 kg/m² su falda. La verifica statica spetta a un tecnico abilitato.</p>` },
        { t: 'Lo schema unifilare', h: `
          <p>È il disegno che riassume tutto l’impianto elettrico con una linea sola:</p>
          <div class="formula">moduli → stringhe → quadro DC → inverter (↔ batteria) → quadro AC → contatore → rete</div>
          <p>Accanto a ogni componente si indicano sigle, sezioni dei cavi e tarature delle protezioni. Se sai leggere e disegnare questo schema, sai come è fatto un impianto.</p>` }
      ],
      lab: { sim: 'progetto', titolo: 'Preventivatore tecnico', intro: 'Inserisci città, consumi e caratteristiche del tetto. Ottieni taglia consigliata, numero di moduli e produzione mese per mese, confrontata con i consumi.',
        prove: ['Caso Rossi: Roma, 4500 kWh, 40 m², tilt 20°, Sud-Ovest (+45°). Quale taglia esce?', 'Stessa casa a Milano e a Palermo: quanti kWp servono per la stessa energia?', 'Ruota il tetto a Est e poi a Nord: quando l’impianto smette di avere senso?'] },
      errori: ['Dimensionare solo sui consumi di oggi, ignorando pompa di calore e auto elettrica in arrivo.', 'Riempire il tetto senza guardare le ombre invernali.', 'Fidarsi della producibilità «a occhio» invece di fare una simulazione PVGIS.'],
      ricorda: ['kWp ≈ consumo annuo ÷ producibilità specifica.', 'Nord 1100–1300, Centro 1300–1450, Sud 1450–1650 kWh/kWp.', 'Circa 5 m² per kWp su falda.', 'PR di un buon impianto: 0,78–0,86.'],
      quiz: [
        { q: 'Famiglia a Bari (1480 kWh/kWp) con 5000 kWh di consumo annuo. Quale taglia copre il fabbisogno?', a: ['1,5 kWp', '3,4 kWp', '7 kWp', '10 kWp'], ok: 1, p: '5000 ÷ 1480 = 3,4 kWp. Poi si valutano tetto e consumi futuri.' },
        { q: 'Che cos’è il Performance Ratio?', a: ['Il rendimento del modulo', 'Il rapporto fra energia realmente prodotta ed energia teorica', 'Il rapporto DC/AC', 'La quota di autoconsumo'], ok: 1, p: 'Riassume tutte le perdite di sistema. Tipicamente 0,78–0,86.' },
        { q: 'Falda con 30 m² liberi da ombre. Quanti kWp ci stanno all’incirca?', a: ['2 kWp', '6 kWp', '12 kWp', '15 kWp'], ok: 1, p: 'Circa 5 m² per kWp: 30 ÷ 5 = 6 kWp.' },
        { q: 'Su un tetto piano le file di moduli inclinati vanno distanziate per…', a: ['motivi estetici', 'evitare che una fila ombreggi la successiva con il Sole basso d’inverno', 'far passare i cavi', 'ridurre il peso'], ok: 1, p: 'Si calcola con l’altezza del Sole al 21 dicembre: distanza = altezza fila ÷ tan(altezza Sole).' },
        { q: 'Quale strumento gratuito si usa per stimare la produzione di un sito?', a: ['PVGIS', 'GAUDÌ', 'Il catasto', 'Il multimetro'], ok: 0, p: 'PVGIS, del Centro Comune di Ricerca della Commissione Europea, dà la produzione mensile per ogni località.' }
      ]
    },
    /* ------------------------------------------------------------------ 9 */
    {
      id: 'cantiere', titolo: 'Installazione, collaudo e guasti', breve: 'Iter di connessione, montaggio, verifiche, manutenzione, diagnosi',
      durata: '35 min',
      scena: 'L’impianto è montato, i cavi sono posati, il cliente vuole vedere girare il contatore. Prima di chiudere il sezionatore ci sono dieci minuti di misure che separano un installatore serio da uno che tornerà sul tetto tre volte. E fra due anni, quando l’app segnalerà un calo, toccherà a te capire perché.',
      obiettivi: ['Conoscere i passi dell’iter, dal progetto all’attivazione', 'Eseguire le verifiche di collaudo e interpretarle', 'Riconoscere i guasti tipici dai sintomi'],
      concetti: [
        { t: 'L’iter in breve', h: `
          <ol><li><b>Sopralluogo e progetto.</b></li><li><b>Titoli edilizi.</b> Sui tetti degli edifici l’installazione è in genere attività libera, salvo vincoli paesaggistici o storici: va verificato caso per caso.</li><li><b>Domanda di connessione</b> al distributore di zona. Per gli impianti su edifici fino a 200 kW esiste la procedura semplificata del <b>Modello Unico</b>.</li><li><b>Installazione.</b></li><li><b>Dichiarazione di conformità</b> (DM 37/08) e documentazione di fine lavori.</li><li><b>Attivazione</b>: il distributore adegua il contatore, che diventa bidirezionale.</li><li><b>Registrazioni</b>: anagrafica dell’impianto su GAUDÌ (Terna) e contratto per l’energia immessa (per esempio Ritiro Dedicato del GSE). Con il Modello Unico gran parte dei passaggi avviene in automatico.</li></ol>
          <p class="nota">Procedure e soglie cambiano: prima di ogni pratica controlla le regole aggiornate sui siti del distributore, del GSE e di ARERA.</p>` },
        { t: 'La sequenza di montaggio', h: `
          <ol><li>Sicurezza del cantiere: accessi, protezioni anticaduta, area a terra delimitata.</li><li>Tracciamento sul tetto e individuazione dei travetti.</li><li>Ancoraggi e ripristino dell’impermeabilità.</li><li>Profili, messi in bolla e allineati.</li><li>Posa dei moduli con i morsetti nelle <b>zone di serraggio</b> indicate dal costruttore e con la <b>coppia di serraggio</b> prescritta.</li><li>Cablaggio delle stringhe: cavi fissati, mai penzolanti né a contatto con il tetto.</li><li>Discese, inverter, quadri, collegamenti AC e terra.</li><li>Verifiche, messa in servizio, configurazione del monitoraggio.</li></ol>` },
        { t: 'Il collaudo', h: `
          <p>La norma di riferimento è la CEI EN 62446-1. In pratica:</p>
          <div class="tabwrap"><table class="tab"><thead><tr><th>Prova</th><th>Che cosa cerchi</th></tr></thead><tbody>
          <tr><td>Esame a vista</td><td>Danni, cavi schiacciati, connettori chiusi, etichette e cartelli</td></tr>
          <tr><td>Continuità di terra</td><td>Cornici e strutture davvero collegate</td></tr>
          <tr><td>Polarità</td><td>Positivo e negativo non invertiti</td></tr>
          <tr><td>Voc di ogni stringa</td><td>Valore vicino a N × Voc corretta per la temperatura; stringhe uguali entro il 5% fra loro</td></tr>
          <tr><td>Corrente di stringa</td><td>Coerente con l’irraggiamento del momento</td></tr>
          <tr><td>Resistenza di isolamento</td><td>Maggiore di 1 MΩ fra conduttori attivi e terra</td></tr>
          <tr><td>Prova funzionale</td><td>L’inverter parte, eroga e si stacca se togli la rete</td></tr></tbody></table></div>
          <p>Un trucco utile: se la Voc di una stringa è più bassa del previsto di circa un terzo di modulo (13 V), c’è un diodo di bypass in corto. Se manca un modulo intero (39 V), hai contato male o un modulo è guasto.</p>` },
        { t: 'Manutenzione', h: `
          <ul><li><b>Monitoraggio</b>: è il primo strumento. Confronta la produzione con quella attesa e fra le stringhe.</li><li><b>Ispezione annuale</b>: moduli, fissaggi, cavi, connettori, quadri, finestrelle degli SPD, griglie e ventole dell’inverter.</li><li><b>Pulizia</b>: solo quando serve (polvere, pollini, guano). Acqua demineralizzata e spazzola morbida, mai idropulitrice ad alta pressione, mai acqua fredda su moduli roventi.</li></ul>` },
        { t: 'I guasti che incontrerai', h: `
          <div class="tabwrap"><table class="tab"><thead><tr><th>Guasto</th><th>Come si presenta</th></tr></thead><tbody>
          <tr><td>Hot-spot</td><td>Una cella molto più calda delle altre in termografia; a volte una bruciatura sul retro</td></tr>
          <tr><td>Diodo di bypass guasto</td><td>Un terzo del modulo non produce; Voc ridotta di circa 13 V</td></tr>
          <tr><td>Microcricche</td><td>Invisibili a occhio; calo di potenza, zone scure in elettroluminescenza</td></tr>
          <tr><td>Bave di lumaca</td><td>Strisce scure sulle celle, spesso lungo microcricche</td></tr>
          <tr><td>Delaminazione</td><td>Bolle o zone lattiginose sotto il vetro, ingresso di umidità</td></tr>
          <tr><td>PID</td><td>Perdita di potenza progressiva sui moduli a un’estremità della stringa</td></tr>
          <tr><td>Connettore surriscaldato</td><td>Plastica deformata o annerita; stringa a zero o intermittente</td></tr>
          <tr><td>Guasto di isolamento</td><td>Inverter in errore, tipicamente al mattino con umidità o dopo la pioggia</td></tr></tbody></table></div>` },
        { t: 'Gli strumenti', h: `
          <p>Multimetro e pinza amperometrica per corrente continua con categoria adeguata, misuratore di isolamento, solarimetro (senza sapere quanta luce c’è, una corrente non dice nulla), <b>termocamera</b> per trovare hot-spot e connettori caldi, tracciatore di curve I-V per le diagnosi approfondite.</p>` }
      ],
      lab: { sim: 'diagnosi', titolo: 'Pronto intervento', intro: 'Sette chiamate di clienti. Leggi i sintomi, scegli la causa più probabile e scopri come si verifica sul campo.',
        prove: ['Prima di rispondere chiediti: il problema riguarda tutto l’impianto o una sola stringa? È costante o legato all’ora e alla stagione?', 'Per ogni caso pensa a quale strumento porteresti sul tetto.', 'Rifai i casi sbagliati: l’obiettivo è 7 su 7.'] },
      errori: ['Chiudere il cantiere senza misurare Voc e isolamento di ogni stringa.', 'Serrare i morsetti fuori dalle zone indicate dal costruttore: fa decadere la garanzia e può rompere il vetro.', 'Lavare i moduli con l’idropulitrice.'],
      ricorda: ['Modello Unico per gli impianti su edifici fino a 200 kW.', 'Collaudo: vista, continuità, polarità, Voc, corrente, isolamento, prova funzionale.', 'Il monitoraggio è il primo strumento di manutenzione.', 'Voc più bassa di un terzo di modulo: sospetta un diodo di bypass.'],
      quiz: [
        { q: 'Stringa di 10 moduli (Voc 39,2 V) misurata a circa 25 °C di cella: leggi 379 V invece di 392. Che cosa sospetti?', a: ['Un modulo mancante', 'Un diodo di bypass in corto: manca un terzo di modulo', 'È normale', 'Inverter guasto'], ok: 1, p: 'Mancano 13 V, cioè una sottostringa (39,2 ÷ 3). Un modulo intero farebbe mancare 39 V.' },
        { q: 'Quale valore minimo deve avere la resistenza di isolamento verso terra?', a: ['1 Ω', '1 kΩ', '1 MΩ', 'Non si misura'], ok: 2, p: 'Almeno 1 MΩ. Valori inferiori indicano cavi o connettori danneggiati o umidi.' },
        { q: 'Come si puliscono i moduli?', a: ['Idropulitrice ad alta pressione', 'Detersivo abrasivo', 'Acqua demineralizzata e spazzola morbida, a moduli freschi', 'Non si puliscono mai'], ok: 2, p: 'Alta pressione, abrasivi e sbalzi termici possono danneggiare vetro e guarnizioni.' },
        { q: 'Qual è il primo strumento di manutenzione di un impianto?', a: ['La termocamera', 'Il sistema di monitoraggio', 'Il tracciatore I-V', 'Il megaohmmetro'], ok: 1, p: 'Il monitoraggio segnala cali e differenze fra stringhe prima di ogni ispezione.' },
        { q: 'A che cosa serve la dichiarazione di conformità (DM 37/08)?', a: ['A ottenere il mutuo', 'Ad attestare che l’impianto è realizzato a regola d’arte', 'A registrare i moduli al catasto', 'A scegliere il fornitore di energia'], ok: 1, p: 'La rilascia l’impresa installatrice abilitata ed è indispensabile per l’attivazione.' }
      ]
    },
    /* ----------------------------------------------------------------- 10 */
    {
      id: 'conti', titolo: 'I conti: costi, incentivi, rientro', breve: 'Autoconsumo, valore dell’energia, tempo di rientro',
      durata: '25 min',
      scena: 'Hai dimensionato l’impianto dei Rossi: 6 kWp e una batteria da 5 kWh. Ora arriva la domanda vera: «In quanti anni ce lo ripaghiamo?» Se sai rispondere con un calcolo onesto, e sai spiegare da che cosa dipende, hai chiuso il cerchio del mestiere.',
      obiettivi: ['Capire da dove viene il risparmio e perché l’autoconsumo vale più dell’immissione', 'Calcolare un tempo di rientro senza illusioni', 'Sapere quali leve lo accorciano'],
      concetti: [
        { t: 'Quanto costa', h: `
          <p>Ordini di grandezza per il residenziale, chiavi in mano e IVA inclusa:</p>
          <div class="tabwrap"><table class="tab"><thead><tr><th>Voce</th><th>Costo indicativo</th></tr></thead><tbody>
          <tr><td>Impianto senza accumulo</td><td class="num">1300–2200 € per kWp</td></tr>
          <tr><td>Accumulo</td><td class="num">400–800 € per kWh</td></tr>
          <tr><td>Sostituzione inverter (dopo 12–15 anni)</td><td class="num">800–2000 €</td></tr>
          <tr><td>Manutenzione</td><td class="num">circa 1% del costo l’anno</td></tr></tbody></table></div>
          <p class="nota">Sono valori indicativi che cambiano con il mercato e con la complessità del tetto. Più l’impianto è piccolo, più costa per kWp.</p>` },
        { t: 'Da dove viene il guadagno', h: `
          <p>Ogni kWh prodotto prende una di due strade:</p>
          <div class="tabwrap"><table class="tab"><thead><tr><th>Strada</th><th>Quanto vale</th></tr></thead><tbody>
          <tr><td><b>Autoconsumato</b>: lo usi in casa</td><td>Il prezzo pieno che avresti pagato in bolletta, tipicamente 0,22–0,35 €/kWh</td></tr>
          <tr><td><b>Immesso</b> in rete</td><td>Il prezzo di mercato all’ingrosso, tipicamente 0,06–0,12 €/kWh</td></tr></tbody></table></div>
          <p>Un kWh autoconsumato vale <b>da due a quattro volte</b> uno immesso. Per questo il progetto economico ruota tutto intorno all’autoconsumo.</p>` },
        { t: 'Incentivi e valorizzazione', h: `
          <ul><li><b>Detrazione fiscale</b> per gli interventi sugli edifici residenziali, recuperata in 10 rate annuali. L’aliquota è fissata di anno in anno dalla legge di bilancio (negli ultimi anni 50% per l’abitazione principale e 36% negli altri casi): verifica sempre quella in vigore.</li><li><b>IVA agevolata al 10%</b> per gli impianti residenziali.</li><li><b>Ritiro Dedicato</b>: il GSE ritira e paga l’energia immessa. In alternativa la si vende a un operatore di mercato.</li><li><b>Comunità energetiche rinnovabili (CER)</b> e autoconsumo diffuso: una tariffa premia l’energia condivisa fra i membri nella stessa zona.</li><li>Lo <b>Scambio sul Posto</b> non è più attivabile per i nuovi impianti.</li></ul>
          <p class="nota">Le regole cambiano spesso. Prima di fare promesse a un cliente controlla le fonti ufficiali: GSE, Agenzia delle Entrate, ARERA.</p>` },
        { t: 'Il tempo di rientro', h: `
          <div class="formula">beneficio annuo = kWh autoconsumati × prezzo bolletta + kWh immessi × prezzo immissione (+ rata detrazione)</div>
          <div class="formula">tempo di rientro ≈ costo dell’impianto ÷ beneficio annuo</div>
          <p>Esempio: 6 kWp a Roma, 9600 €, produzione 8400 kWh, autoconsumo 35%.</p>
          <div class="formula">2940 kWh × 0,28 € + 5460 kWh × 0,09 € = 823 + 491 = 1314 € l’anno</div>
          <p>Senza detrazione: 9600 ÷ 1314 = 7,3 anni. Con la detrazione al 50% (480 € l’anno per 10 anni) si scende a circa 5,4 anni. L’impianto ne dura 25–30.</p>
          <p>È il conto rapido da fare a voce. Un piano serio toglie anche la manutenzione e il degrado dei moduli e mette a budget un inverter nuovo: il rientro si allunga di qualche mese.</p>` },
        { t: 'Le leve per accorciarlo', h: `
          <ul><li><b>Spostare i consumi di giorno</b>: lavatrice, lavastoviglie, boiler con timer. Costa zero.</li><li><b>Elettrificare</b>: pompa di calore e auto elettrica aumentano l’autoconsumo e sostituiscono gas e benzina.</li><li><b>Accumulo</b>: alza l’autoconsumo, ma va pesato sul suo costo.</li><li><b>Gestione intelligente</b>: carichi che partono da soli quando c’è surplus.</li></ul>` },
        { t: 'Il costo dell’energia prodotta', h: `
          <p>Dividendo tutti i costi per tutta l’energia prodotta nella vita dell’impianto si ottiene il costo livellato (LCOE):</p>
          <div class="formula">(9600 € + 2000 € di manutenzione e inverter) ÷ (8400 kWh × 25 anni × 0,94) ≈ 0,06 €/kWh</div>
          <p>Circa sei centesimi contro i 25–30 della bolletta: è l’argomento più solido che hai.</p>` }
      ],
      lab: { sim: 'economia', titolo: 'Piano economico', intro: 'Costruisci il piano economico di un impianto. Il grafico mostra il flusso di cassa cumulato in 25 anni: dove la linea incrocia lo zero, l’impianto si è ripagato.',
        prove: ['Riproduci l’esempio della lezione: il simulatore dà circa 8 anni invece di 7,3. Leggi le ipotesi sotto il grafico: da che cosa dipende la differenza?', 'Aggiungi 5 kWh di batteria e alza l’autoconsumo dal 35 al 65%: il rientro migliora o peggiora?', 'Prova un prezzo dell’energia di 0,20 e di 0,40 €/kWh: quanto è sensibile il risultato?'] },
      errori: ['Calcolare il risparmio come se tutta la produzione fosse autoconsumata.', 'Promettere un’aliquota di detrazione senza averla verificata per l’anno e per il tipo di immobile.', 'Dimenticare nel piano la sostituzione dell’inverter e il degrado dei moduli.'],
      ricorda: ['Un kWh autoconsumato vale 2–4 volte uno immesso.', 'Rientro tipico: 5–9 anni su 25–30 di vita.', 'Prima leva: spostare i consumi nelle ore di sole.', 'Regole e aliquote si verificano sempre sulle fonti ufficiali.'],
      quiz: [
        { q: 'Perché l’autoconsumo conviene più dell’immissione?', a: ['Perché è obbligatorio', 'Perché l’energia evitata vale il prezzo pieno di bolletta, quella immessa solo il prezzo all’ingrosso', 'Perché la rete rifiuta l’energia', 'Non è vero, valgono uguale'], ok: 1, p: 'In bolletta paghi anche trasporto, oneri e imposte; l’energia immessa viene pagata al solo prezzo di mercato.' },
        { q: 'Impianto da 8000 €, beneficio annuo di 1250 €, nessuna detrazione. Tempo di rientro?', a: ['3,2 anni', '6,4 anni', '10 anni', '16 anni'], ok: 1, p: '8000 ÷ 1250 = 6,4 anni.' },
        { q: 'Produzione 7000 kWh, autoconsumo 40%, bolletta 0,30 €/kWh, immissione 0,10 €/kWh. Beneficio annuo?', a: ['700 €', '1260 €', '2100 €', '840 €'], ok: 1, p: '2800 × 0,30 + 4200 × 0,10 = 840 + 420 = 1260 €.' },
        { q: 'Qual è la leva a costo zero per migliorare il rientro?', a: ['Aggiungere moduli', 'Spostare i consumi nelle ore di sole', 'Installare una batteria più grande', 'Pulire i moduli ogni settimana'], ok: 1, p: 'Far lavorare lavatrice, lavastoviglie e boiler di giorno aumenta l’autoconsumo senza spendere nulla.' },
        { q: 'Lo Scambio sul Posto, per un impianto nuovo, oggi…', a: ['è il meccanismo standard', 'non è più attivabile: si usano Ritiro Dedicato, vendita a un operatore, CER', 'è obbligatorio', 'vale solo con la batteria'], ok: 1, p: 'Il meccanismo è stato chiuso ai nuovi impianti; l’energia immessa si valorizza in altri modi.' }
      ]
    }
  ],

  glossario: [
    ['Albedo', 'Luce riflessa dal terreno o dalle superfici vicine. Conta per i moduli bifacciali.'],
    ['Anti-isola', 'Protezione che spegne l’inverter quando manca la rete, per non alimentare una linea su cui qualcuno potrebbe lavorare.'],
    ['Autoconsumo', 'Quota dell’energia prodotta che viene usata direttamente in casa.'],
    ['Autosufficienza', 'Quota del consumo della casa coperta dall’impianto.'],
    ['Azimut', 'Direzione sulla bussola. Nel fotovoltaico si misura spesso da Sud: Est negativo, Ovest positivo.'],
    ['Backsheet', 'Foglio plastico che chiude il retro del modulo. Nei moduli vetro-vetro è sostituito da un secondo vetro.'],
    ['Bifacciale', 'Modulo che produce anche con la luce che arriva sul retro.'],
    ['BMS', 'Battery Management System: l’elettronica che sorveglia e protegge le celle della batteria.'],
    ['CEI 0-21', 'Norma italiana per la connessione degli impianti alla rete di bassa tensione.'],
    ['CER', 'Comunità energetica rinnovabile: produttori e consumatori vicini che condividono energia e ricevono un incentivo.'],
    ['Clipping', 'Taglio della potenza quando i moduli potrebbero dare più di quanto l’inverter può erogare.'],
    ['Curva I-V', 'Grafico di tutte le coppie corrente-tensione a cui un modulo può lavorare.'],
    ['Diodo di bypass', 'Diodo che permette alla corrente di saltare una sottostringa in ombra. Tre per modulo.'],
    ['DoD', 'Depth of Discharge: quanta parte della capacità della batteria si può scaricare.'],
    ['Fotone', 'Pacchetto elementare di luce. Se ha energia sufficiente libera un elettrone nel silicio.'],
    ['GAUDÌ', 'Anagrafe degli impianti di produzione gestita da Terna.'],
    ['Giunzione p-n', 'Confine fra silicio drogato n e p: genera il campo elettrico che separa le cariche.'],
    ['GSE', 'Gestore dei Servizi Energetici: ritira l’energia immessa ed eroga gli incentivi.'],
    ['H1Z2Z2-K', 'Sigla del cavo solare per il lato DC: doppio isolamento, resistente a UV, fino a 1500 V.'],
    ['Half-cut', 'Celle tagliate a metà: meno perdite resistive e migliore comportamento con ombre parziali.'],
    ['HJT', 'Eterogiunzione: cella con strati di silicio amorfo sul cristallino. Ottimo comportamento al caldo.'],
    ['Hot-spot', 'Punto del modulo che si surriscalda perché una cella, in ombra o danneggiata, dissipa invece di produrre.'],
    ['Impp', 'Corrente nel punto di massima potenza.'],
    ['Inverter ibrido', 'Inverter che gestisce insieme moduli e batteria.'],
    ['Irraggiamento', 'Potenza della luce su una superficie, in W/m². Con cielo limpido circa 1000 W/m².'],
    ['Irradiazione', 'Energia della luce accumulata nel tempo, in kWh/m².'],
    ['Isc', 'Corrente di corto circuito: la massima corrente del modulo, a tensione zero.'],
    ['kWp', 'Kilowatt di picco: potenza dei moduli nelle condizioni standard STC.'],
    ['LFP', 'Litio-ferro-fosfato: la chimica più usata per le batterie domestiche.'],
    ['MC4', 'Connettore standard per i cavi dei moduli. Mai mescolare marche diverse.'],
    ['Microinverter', 'Piccolo inverter montato dietro ogni modulo.'],
    ['Mismatch', 'Perdita dovuta a moduli che lavorano in condizioni diverse nella stessa stringa.'],
    ['Modello Unico', 'Procedura semplificata per connettere alla rete gli impianti su edifici fino a 200 kW.'],
    ['MPPT', 'Maximum Power Point Tracker: la funzione dell’inverter che insegue il punto di massima potenza.'],
    ['NOCT', 'Temperatura a cui si stabilizza la cella con 800 W/m², aria a 20 °C e vento leggero. Di solito 42–45 °C.'],
    ['Ottimizzatore', 'Elettronica in corrente continua che insegue il punto di massima potenza del singolo modulo.'],
    ['PERC', 'Tecnologia di cella tipo p, standard fino al 2023 circa.'],
    ['Performance Ratio', 'Rapporto fra energia reale e teorica di un impianto. Tipicamente 0,78–0,86.'],
    ['PID', 'Potential Induced Degradation: degrado causato dall’alta tensione fra celle e cornice.'],
    ['Producibilità specifica', 'kWh prodotti in un anno per ogni kWp installato.'],
    ['PVGIS', 'Strumento gratuito della Commissione Europea per stimare la produzione fotovoltaica.'],
    ['Ritiro Dedicato', 'Servizio con cui il GSE ritira e paga l’energia immessa in rete.'],
    ['SPD', 'Scaricatore di sovratensione: protegge l’impianto dagli effetti dei fulmini.'],
    ['SPI', 'Sistema di protezione di interfaccia: stacca l’impianto se la rete esce dai limiti di tensione e frequenza.'],
    ['STC', 'Condizioni standard di prova: 1000 W/m², cella a 25 °C, spettro AM 1,5.'],
    ['Stringa', 'Gruppo di moduli collegati in serie.'],
    ['Tilt', 'Inclinazione del modulo rispetto al piano orizzontale.'],
    ['TOPCon', 'Tecnologia di cella tipo n, standard attuale del mercato.'],
    ['Vmpp', 'Tensione nel punto di massima potenza.'],
    ['Voc', 'Tensione a vuoto: la massima tensione del modulo, a corrente zero. Sale con il freddo.']
  ]
};
