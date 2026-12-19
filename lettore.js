// Mostra un foglio "In Famiglia" (PDF) dentro il sito, con il pulsante "Torna al sito".
// Indirizzo: leggi.html?f=in-famiglia-ANNO-NUMERO.pdf
const qs = new URLSearchParams(location.search);
const file = qs.get('f') || '';
const box = document.querySelector('[data-pagine]');
const da = document.referrer && new URL(document.referrer).origin === location.origin ? document.referrer : '';
if (da) document.querySelectorAll('[data-torna]').forEach(a => { a.href = da; });
// Altri documenti (es. biglietto d'auguri): leggi.html?d=nome-file.pdf&t=Titolo  (file nella cartella documenti/)
const m = /^in-famiglia-(\d{4})-(\d+)\.pdf$/i.exec(file);
const doc2 = qs.get('d') || '';
const v = /^[\w.-]+$/.test(qs.get('v') || '') ? '?v=' + qs.get('v') : '';
let url = '', titolo = '';
if (m) { url = 'foglio/' + file + v; titolo = 'In Famiglia N. ' + m[2] + '/' + m[1].slice(2); }
else if (/^[\w-]+\.pdf$/i.test(doc2)) { url = 'documenti/' + doc2 + v; titolo = (qs.get('t') || 'Documento').slice(0, 80); }
if (!url) {
  box.innerHTML = '<p>Documento non trovato. <a href="avvisi.html">Vai agli avvisi</a>.</p>';
} else {
  document.querySelector('[data-scarica]').href = url;
  document.querySelector('[data-titolo]').textContent = titolo;
  document.title = titolo + ' – Parrocchia Immacolato Cuore di Maria, Trieste';
  try {
    const pdfjs = await import('./pdfjs/pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = 'pdfjs/pdf.worker.min.mjs';
    const doc = await pdfjs.getDocument({ url, standardFontDataUrl: 'pdfjs/standard_fonts/' }).promise;
    box.innerHTML = '';
    const scala = Math.min(window.devicePixelRatio || 1, 2);
    for (let n = 1; n <= doc.numPages; n++) {
      const pag = await doc.getPage(n);
      const base = pag.getViewport({ scale: 1 });
      const larg = Math.min(box.clientWidth || 900, 900);
      const vp = pag.getViewport({ scale: (larg / base.width) * scala });
      const c = document.createElement('canvas');
      c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      c.setAttribute('aria-label', 'Pagina ' + n + ' di ' + doc.numPages);
      box.appendChild(c);
      await pag.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
    }
  } catch (e) {
    box.innerHTML = '<p>Non riesco a mostrare il documento qui. <a href="' + url + '">Aprilo come PDF</a>.</p>';
  }
}
