# Officina Fotovoltaica

Corso animato e interattivo sul fotovoltaico, in italiano, pensato per chi parte da zero e vuole arrivare a capire, dimensionare e verificare un impianto.

## Come si usa

Apri `index.html` in un browser: non serve installare nulla. L'avanzamento resta salvato nel browser.

Ogni modulo si sfoglia una schermata alla volta (pulsanti Avanti e Indietro, oppure le frecce della tastiera):

1. **Sul campo** – una situazione reale di cantiere e che cosa imparerai.
2. **Le idee** – una per schermata: un'animazione, due righe in parole semplici e, per chi vuole, il pulsante «Approfondisci» con numeri, formule e tabelle.
3. **Laboratorio** – un simulatore da manovrare, con tre prove guidate.
4. **Da ricordare** – i punti fermi e gli errori da non fare.
5. **Verifica** – cinque domande, una alla volta; con quattro giuste il modulo è superato.

## I moduli

| N. | Modulo | Laboratorio |
|----|--------|-------------|
| 1 | Il Sole è il tuo combustibile | Diagramma solare: posizione del Sole, tilt e orientamento |
| 2 | Dalla luce alla corrente: la cella | Animazione dell'effetto fotovoltaico |
| 3 | Il modulo e la sua carta d'identità | Curva I-V con irraggiamento e temperatura |
| 4 | Stringhe, ombre e mismatch | Ombre, diodi di bypass, ottimizzatori |
| 5 | L'inverter e il dimensionamento delle stringhe | Verifiche a freddo e a caldo |
| 6 | L'accumulo | Una giornata di produzione, consumo e batteria |
| 7 | Cavi, protezioni e sicurezza | Caduta di tensione e sezione dei cavi |
| 8 | Progettare l'impianto | Taglia, numero di moduli, produzione mensile |
| 9 | Installazione, collaudo e guasti | Sette casi di diagnosi |
| 10 | I conti: costi, incentivi, rientro | Piano economico a 25 anni |

In più: esame finale da 20 domande e glossario di 50 termini con schede di allenamento.

## Struttura

- `index.html` – pagina del corso
- `css/style.css` – stile (tema chiaro e scuro)
- `js/data.js` – testi completi delle lezioni, quiz, glossario
- `js/semplice.js` – versione in parole semplici di ogni idea e animazione abbinata
- `js/anim.js` – le animazioni
- `js/sims.js` – simulatori e modelli fisici
- `js/app.js` – navigazione, quiz, esame, avanzamento

## Avvertenze

I simulatori usano modelli semplificati a scopo didattico. Per un progetto reale servono una simulazione PVGIS, i dati dei manuali dei componenti e le norme in vigore. Regole di connessione, incentivi e aliquote fiscali cambiano spesso: vanno sempre verificati sulle fonti ufficiali (GSE, ARERA, Agenzia delle Entrate, norme CEI). I lavori elettrici e in quota richiedono personale abilitato.
