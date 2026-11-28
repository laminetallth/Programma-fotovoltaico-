# Officina Fotovoltaica

Corso tecnico interattivo sul fotovoltaico, in italiano, pensato per chi parte da zero e vuole arrivare a capire, dimensionare e verificare un impianto.

## Come si usa

Apri `index.html` in un browser: non serve installare nulla. L'avanzamento resta salvato nel browser.

Ogni modulo segue lo stesso percorso:

1. **Sul campo** – una situazione reale di cantiere o una richiesta di un cliente.
2. **Capire** – pochi concetti alla volta, con analogie, tabelle e conti svolti.
3. **Laboratorio** – un simulatore da manovrare.
4. **In cantiere** – errori tipici e cose da ricordare.
5. **Verifica** – cinque domande con spiegazione; con quattro giuste il modulo è superato.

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
- `js/data.js` – testi delle lezioni, quiz, glossario
- `js/sims.js` – simulatori e modelli fisici
- `js/app.js` – navigazione, quiz, esame, avanzamento

## Avvertenze

I simulatori usano modelli semplificati a scopo didattico. Per un progetto reale servono una simulazione PVGIS, i dati dei manuali dei componenti e le norme in vigore. Regole di connessione, incentivi e aliquote fiscali cambiano spesso: vanno sempre verificati sulle fonti ufficiali (GSE, ARERA, Agenzia delle Entrate, norme CEI). I lavori elettrici e in quota richiedono personale abilitato.
