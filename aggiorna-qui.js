/* =====================================================================
   FILE DA AGGIORNARE
   Qui si cambiano orari e avvisi. Non serve toccare nient'altro.
   Regole semplici:
   - Scrivi solo tra i due accenti gravi ` ... `
   - AVVISI: una riga per avviso, nel formato
         data | titolo | testo
     Se vuoi un link, aggiungi in fondo:   | indirizzo web
     Gli avvisi più in alto compaiono per primi.
   - Per cancellare un avviso, cancella la sua riga.
   - FOGLIO "In Famiglia": carica il PDF nella cartella foglio/ col nome
         in-famiglia-ANNO-NUMERO.pdf  (es. in-famiglia-2026-36.pdf)
     Il più recente compare in Avvisi, i precedenti vanno da soli in Archivio.
     Qui sotto, se vuoi, scrivi anche le date:  nome-del-file.pdf | numero e date
   ===================================================================== */

const ORARI_MESSE = `
Feriali (dal lunedì al sabato) | 8.00 e 18.30
Prefestiva (sabato e vigilie) | 18.30
Domenica e festivi | 8.30, 10.00, 11.30 e 20.00
Santo Rosario (dal lunedì al sabato) | 18.00
`;

const ORARIO_UFFICIO = `Sabato dalle 17.00 alle 18.00 (orario provvisorio)`;

const FOGLIO = `in-famiglia-2026-35.pdf?v=4 | N. 35/26 · 6 – 12 dicembre 2026`;

const AVVISI = `
Avvento 2026 | Dona una notte al caldo | La Diocesi e la Caritas dedicano la campagna d’Avvento al Piano Freddo, l’accoglienza notturna per chi è in strada. Come donare: nel foglio “In Famiglia” di questa settimana.
10 dicembre 2026 | Il Vescovo incontra la Caritas | Alle ore 18 il Vescovo incontra i volontari e il personale della Caritas.
11 dicembre 2026 | Scuola di Teologia per tutti | Alle 18 in Seminario: “L’avventura della fede” – il Vangelo secondo Giovanni. Relatore don Stefano Romanello.
12 dicembre 2026 | Recita natalizia | Alle ore 10 recita natalizia della Scuola dell’Infanzia della Beata Vergine.
13 dicembre 2026 | Terza domenica di Avvento | La santa Messa delle ore 10 sarà animata dai bambini del catechismo.
Dal 17 gennaio 2027 | Percorso diocesano per i fidanzati | Per le coppie che si preparano al matrimonio cristiano: ogni domenica alle 18 nei locali della parrocchia di San Giacomo (Campo S. Giacomo 10), fino a Pasqua. Informazioni: pastoralefamiglia@diocesi.trieste.it | https://www.diocesi.trieste.it/blog/2026/12/11/al-via-un-percorso-diocesano-per-i-fidanzati/
6 dicembre 2026 | Benvenuti nel nuovo sito | Da oggi la parrocchia ha un sito dove trovare orari delle messe, avvisi ed eventi. Tornate a trovarci!
`;
