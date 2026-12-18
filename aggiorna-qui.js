/* =====================================================================
   FILE DA AGGIORNARE
   Qui si cambiano orari e avvisi. Non serve toccare nient'altro.
   Regole semplici:
   - Scrivi solo tra i due accenti gravi ` ... `
   - AVVISI: una riga per avviso, nel formato
         data | titolo | testo
     Se vuoi un link, aggiungi in fondo:   | indirizzo web
     Se vuoi un'immagine (locandina), aggiungi in fondo:   | img/nome-file.webp
     Gli avvisi più in alto compaiono per primi.
   - Per cancellare un avviso, cancella la sua riga.
   - Per metterlo in Archivio, sposta la sua riga in ARCHIVIO_EVENTI (in fondo).
   - FOGLIO "In Famiglia": carica il PDF nella cartella foglio/ col nome
         in-famiglia-ANNO-NUMERO.pdf  (es. in-famiglia-2026-36.pdf)
     Il più recente compare in Avvisi, i precedenti vanno da soli in Archivio.
     Qui sotto, se vuoi, scrivi anche le date:  nome-del-file.pdf | numero e date
   - DAL PAPA E DAL VATICANO (in home): una riga per notizia, nel formato
         data | titolo | breve testo | indirizzo web
     Le più in alto compaiono per prime (in home se ne vedono al massimo 4).
   ===================================================================== */

const ORARI_MESSE = `
Feriali (dal lunedì al sabato) | 8.00 e 18.30
Prefestiva (sabato e vigilie) | 18.30
Domenica e festivi | 8.30, 10.00, 11.30 e 20.00
Santo Rosario (dal lunedì al sabato) | 18.00
Confessioni (mercoledì) | dalle 9.00 alle 11.00
`;

const ORARIO_UFFICIO = `Sabato dalle 17.00 alle 18.00 (orario provvisorio)`;

const FOGLIO = `in-famiglia-2026-36.pdf | N. 36/26 · 13 – 20 dicembre 2026`;

const AVVISI = `
Avvento 2026 | Dona una notte al caldo | La Diocesi e la Caritas dedicano la campagna d’Avvento al Piano Freddo, l’accoglienza notturna per chi è in strada. Come donare: nel foglio “In Famiglia” N. 35/26, che trovi in Archivio.
13 dicembre 2026 | Terza domenica di Avvento | La santa Messa delle ore 10 sarà animata dai bambini del catechismo. A seguire merenda in campetto.
15 dicembre 2026 | Giovani esploratori di vita e speranza | Alle ore 19.30 in campetto, incontro dei Giovani esploratori di vita e speranza.
16 dicembre 2026 | Preghiera nello stile di Taizé | Alle ore 20.30 nella chiesa di San Giovanni Decollato (piazzale Gioberti), incontro di preghiera nello stile di Taizé.
18 dicembre 2026 | Scuola di Teologia per tutti | Alle 18 in Seminario: “L’avventura della fede” – Pregare con i Salmi. Relatrice sr. Rosangela Lamanna.
19 dicembre 2026 | Presepe vivente 2026 | Organizzato dalle Suore di Carità dell’Assunzione con l’associazione Famiglia e Salute ODV e la parrocchia della Beata Vergine Addolorata. Partenza alle ore 17 dal convento delle suore (via Giarizzole 2) fino alla chiesa della Beata Vergine Addolorata in via Valmaura. A sostegno del progetto AVSI “Ogni persona è un bene infinito. Custodiamola”.
19 – 20 dicembre 2026 | Natale di solidarietà | Sabato 19 e domenica 20 dicembre si potranno prendere in fondo alla chiesa delle buste dedicate, da riportare alle Messe di Natale, per sostenere l’attività solidale della parrocchia.
20 dicembre 2026 | Quarta domenica di Avvento | Canterò per sempre l’amore del Signore.
21 dicembre 2026 | Concerto di Natale | Lunedì 21 dicembre alle ore 19.30, nella nostra chiesa (via Sant’Anastasio 9). Soprano Laura Martinelli, all’organo Guido Davanzo, presenta Cinzia Platania. Siete tutti invitati!
22 – 23 dicembre 2026 | Confessioni per Natale | Martedì 22 e mercoledì 23 dicembre, dalle 17.00 alle 18.00, in ufficio parrocchiale (via Ruggero Manna 6) c’è la possibilità di confessarsi in vista del Natale.
24 dicembre 2026 | Messa della notte di Natale e brindisi | Il 24 dicembre alle ore 23:00 Messa della notte di Natale. Dopo la Messa, brindisi di auguri aperto a tutti nella sala parrocchiale dell’oratorio.
Dal 17 gennaio 2027 | Percorso diocesano per i fidanzati | Per le coppie che si preparano al matrimonio cristiano: ogni domenica alle 18 nei locali della parrocchia di San Giacomo (Campo S. Giacomo 10), fino a Pasqua. Informazioni: pastoralefamiglia@diocesi.trieste.it | https://www.diocesi.trieste.it/blog/2026/12/11/al-via-un-percorso-diocesano-per-i-fidanzati/
6 dicembre 2026 | Benvenuti nel nuovo sito | Da oggi la parrocchia ha un sito dove trovare orari delle messe, avvisi ed eventi. Tornate a trovarci!
`;

/* NOTIZIE_VATICANO: notizie dal Papa e dal Vaticano, mostrate in home. */
const NOTIZIE_VATICANO = `
15 dicembre 2026 | Giornata della Pace, la cooperazione antidoto alla logica del “dominismo” | Presentato in Sala Stampa vaticana il Messaggio del Papa per la 60ª Giornata mondiale della pace (1° gennaio 2027): “Disarmare la tecnica, servire la pace. La politica come responsabilità preventiva”. | https://www.vaticannews.va/it/vaticano/news/2026-12/conferenza-stampa-presentazione-messaggio-giornata-pace.html
`;

/* ARCHIVIO_EVENTI: avvisi di eventi passati, stesso formato degli AVVISI.
   Compaiono nella pagina Archivio, i più in alto per primi. */
const ARCHIVIO_EVENTI = `
14 – 16 dicembre 2026 | Mercatino parrocchiale di Natale | Lunedì 14 dicembre dalle 8.30 alle 12.00 e dalle 15.00 alle 17.30; martedì 15 e mercoledì 16 dicembre dalle 8.30 alle 12.00. | img/mercatino-natale-2026.webp
12 dicembre 2026 | Recita natalizia | Alle ore 10 recita natalizia della Scuola dell’Infanzia della Beata Vergine.
11 dicembre 2026 | Scuola di Teologia per tutti | Alle 18 in Seminario: “L’avventura della fede” – il Vangelo secondo Giovanni. Relatore don Stefano Romanello.
10 dicembre 2026 | Il Vescovo incontra la Caritas | Alle ore 18 il Vescovo incontra i volontari e il personale della Caritas.
`;
