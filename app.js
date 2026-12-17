// Gli script sono in fondo alla pagina: la pagina è già pronta, quindi si
// riempie subito (prima che venga mostrata), senza spostamenti del contenuto.
function pronto(fn) {
  if (document.readyState === "loading" && !document.querySelector("footer")) document.addEventListener("DOMContentLoaded", fn);
  else fn();
}
function righe(testo) {
  return testo.split("\n").map(r => r.trim()).filter(r => r && !r.startsWith("#"));
}
function esc(s) {
  return s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
pronto( () => {
  document.querySelectorAll("[data-orari]").forEach(el => {
    el.innerHTML = righe(ORARI_MESSE).map(r => {
      const [quando, ore] = r.split("|").map(s => s.trim());
      return `<div class="orario"><span>${esc(quando)}</span><strong>${esc(ore || "")}</strong></div>`;
    }).join("");
  });
  document.querySelectorAll("[data-ufficio]").forEach(el => { el.textContent = ORARIO_UFFICIO; });
  const avviso = r => {
    const [data, titolo, testo, ...extra] = r.split("|").map(s => s.trim());
    const link = extra.find(x => /^https?:\/\//.test(x));
    const img = extra.find(x => /^img\/[\w.\-]+\.(webp|jpe?g|png)$/i.test(x));
    const l = link ? ` <a href="${esc(link)}" target="_blank" rel="noopener">Leggi tutto →</a>` : "";
    const f = img ? `<div class="avviso-img"><img src="${esc(img)}" alt="Locandina: ${esc(titolo || "")}" width="600" height="831" loading="lazy" decoding="async"></div>` : "";
    return `<article class="avviso"><time>${esc(data || "")}</time><h3>${esc(titolo || "")}</h3><p>${esc(testo || "")}${l}</p>${f}</article>`;
  };
  document.querySelectorAll("[data-avvisi]").forEach(el => {
    const max = parseInt(el.dataset.avvisi) || 999;
    const lista = righe(AVVISI).slice(0, max);
    el.innerHTML = lista.length ? lista.map(avviso).join("") : "<p>Al momento non ci sono avvisi.</p>";
  });
  document.querySelectorAll("[data-archivio-eventi]").forEach(el => {
    const lista = typeof ARCHIVIO_EVENTI === "undefined" ? [] : righe(ARCHIVIO_EVENTI);
    const box = el.closest("section");
    if (!lista.length) { if (box) box.hidden = true; return; }
    el.innerHTML = lista.map(avviso).join("");
  });
  document.querySelectorAll("[data-vaticano-elenco]").forEach(el => {
    const lista = typeof NOTIZIE_VATICANO === "undefined" ? [] : righe(NOTIZIE_VATICANO).slice(0, 4);
    const box = el.closest("section");
    if (!lista.length) return;
    el.innerHTML = lista.map(r => {
      const [data, titolo, testo, url] = r.split("|").map(s => s.trim());
      return `<a class="notizia" href="${esc(url || "#")}"><span class="notizia-corpo"><time>${esc(data || "")}</time><strong>${esc(titolo || "")}</strong><small>${esc(testo || "")}</small><span class="notizia-leggi">Leggi la notizia</span></span></a>`;
    }).join("");
    if (box) box.hidden = false;
  });
  const t = document.querySelector(".menu-btn");
  if (t) t.addEventListener("click", () => document.body.classList.toggle("menu-aperto"));
  document.querySelectorAll("[data-copia]").forEach(b => b.addEventListener("click", () => {
    navigator.clipboard.writeText(b.dataset.copia).then(() => {
      const o = b.textContent; b.textContent = "Copiato ✓"; setTimeout(() => b.textContent = o, 2000);
    });
  }));
});

// Link "Liturgia del giorno": punta sempre alla data di oggi
pronto( function () {
  var d = new Date();
  var data = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  document.querySelectorAll('a[data-liturgia]').forEach(function (a) {
    a.href = 'https://www.chiesacattolica.it/liturgia-del-giorno/?data-liturgia=' + data;
  });
  var giorni = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
  var mesi = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  document.querySelectorAll('[data-oggi]').forEach(function (el) {
    el.textContent = 'Oggi, ' + giorni[d.getDay()].toLowerCase() + ' ' + d.getDate() + ' ' + mesi[d.getMonth()];
  });
});

// Effetti: intestazione che si riduce e comparsa dei blocchi allo scorrimento
pronto( function () {
  var aggiorna = function () { document.body.classList.toggle('scorrendo', window.scrollY > 30); };
  window.addEventListener('scroll', aggiorna, { passive: true }); aggiorna();
  if (!('IntersectionObserver' in window)) return;
  var oss = new IntersectionObserver(function (voci) {
    voci.forEach(function (v) { if (v.isIntersecting) { v.target.classList.add('visibile'); oss.unobserve(v.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('main .scheda, main h2, main .avviso, main .link-enti li, main .galleria img, main .foto, main .griglia > div').forEach(function (el, i) {
    el.classList.add('rivela');
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    oss.observe(el);
  });
});

// Foglio settimanale "In Famiglia": si legge dentro il sito (leggi.html), col pulsante "Torna al sito"
function linkFoglio(nome) {
  var p = nome.split('?'), v = /(?:^|&)v=([\w.-]+)/.exec(p[1] || '');
  return 'leggi.html?f=' + encodeURIComponent(p[0]) + (v ? '&v=' + v[1] : '');
}
pronto( function () {
  var box = document.querySelector('[data-foglio]');
  if (!box) return;
  if (typeof FOGLIO === 'undefined' || !FOGLIO.trim()) { box.style.display = 'none'; return; }
  var parti = FOGLIO.split('|').map(function (s) { return s.trim(); });
  box.querySelector('[data-foglio-link]').href = linkFoglio(parti[0]);
  box.querySelector('[data-foglio-numero]').textContent = parti[1] || '';
});

// Elenco automatico dei fogli "In Famiglia" presenti nella cartella foglio/
// I file vanno chiamati in-famiglia-ANNO-NUMERO.pdf (es. in-famiglia-2026-36.pdf).
// Il più recente è il foglio della settimana; tutti gli altri vanno in Archivio.
function elencoFogli(cb) {
  var CHIAVE = 'fogli-v1';
  try { var c = JSON.parse(sessionStorage.getItem(CHIAVE)); if (c) return cb(c); } catch (e) {}
  fetch('https://api.github.com/repos/alexcogliati11-afk/sito-parrocchia/contents/foglio')
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (files) {
      var lista = files.map(function (f) {
        var m = /^in-famiglia-(\d{4})-(\d+)\.pdf$/i.exec(f.name);
        return m ? { file: f.name, anno: +m[1], num: +m[2] } : null;
      }).filter(Boolean).sort(function (a, b) { return (b.anno - a.anno) || (b.num - a.num); });
      try { sessionStorage.setItem(CHIAVE, JSON.stringify(lista)); } catch (e) {}
      cb(lista);
    })
    .catch(function () { cb(null); });
}
function etichettaFoglio(f) { return 'N. ' + f.num + '/' + String(f.anno).slice(2); }
function fileFOGLIO() {
  if (typeof FOGLIO === 'undefined' || !FOGLIO.trim()) return null;
  return FOGLIO.split('|')[0].trim().split('?')[0];
}

// Avvisi: se nella cartella c'è un foglio più nuovo di quello scritto in FOGLIO, mostra quello
pronto( function () {
  var box = document.querySelector('[data-foglio]');
  if (!box) return;
  elencoFogli(function (lista) {
    if (!lista || !lista.length) return;
    var nuovo = lista[0];
    if (nuovo.file === fileFOGLIO()) return;
    box.style.display = '';
    box.querySelector('[data-foglio-link]').href = linkFoglio(nuovo.file);
    box.querySelector('[data-foglio-numero]').textContent = etichettaFoglio(nuovo);
  });
});

// Archivio: tutti i fogli tranne quello della settimana, divisi per anno
pronto( function () {
  var box = document.querySelector('[data-archivio-fogli]');
  if (!box) return;
  elencoFogli(function (lista) {
    if (!lista) { box.innerHTML = '<p class="nota">Elenco momentaneamente non disponibile. Riprova più tardi.</p>'; return; }
    var vecchi = lista.slice(1);
    if (!vecchi.length) { box.innerHTML = '<p class="nota">Per ora non ci sono fogli precedenti in archivio: il foglio di questa settimana è nella pagina <a href="avvisi.html">Avvisi</a>.</p>'; return; }
    var html = '', anno = null;
    vecchi.forEach(function (f) {
      if (f.anno !== anno) { if (anno !== null) html += '</div>'; anno = f.anno; html += '<h3>' + anno + '</h3><div class="elenco-fogli">'; }
      html += '<a class="link-approf" href="' + linkFoglio(f.file) + '">In Famiglia ' + etichettaFoglio(f) + '</a>';
    });
    box.innerHTML = html + '</div>';
  });
});


// Riquadri "In evidenza" a scadenza: data-fino="AAAA-MM-GG" (ultimo giorno incluso), data-dal = primo giorno
pronto( function () {
  var d = new Date(), oggi = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  document.querySelectorAll('[data-fino]').forEach(function (el) { if (oggi > el.dataset.fino) el.remove(); });
  // data-dal="AAAA-MM-GG": il riquadro compare solo da quel giorno
  document.querySelectorAll('[data-dal]').forEach(function (el) { if (oggi < el.dataset.dal) el.remove(); });
});

// Rubrica Testimoni (testimoni.js, aggiornato in automatico da SettimanaNews)
var MESI = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
function dataIt(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? (+m[3]) + ' ' + MESI[+m[2] - 1] + ' ' + m[1] : ''; }
function fonte(t) { return 'SettimanaNews' + (t.data ? ', ' + dataIt(t.data) : ''); }
pronto( function () {
  if (typeof TESTIMONI === 'undefined' || !TESTIMONI.length) return;
  var t = TESTIMONI[0], box = document.querySelector('[data-testimone-home]');
  if (box) {
    box.querySelector('[data-t-titolo]').textContent = t.titolo;
    box.querySelector('[data-t-link]').href = t.url;
    box.querySelector('[data-t-testo]').textContent = t.home || ('Il nuovo profilo' + (t.autore ? ' di ' + t.autore : '') + ' su ' + fonte(t) + '.');
  }
  var el = document.querySelector('[data-testimoni]');
  if (el) { el.innerHTML = TESTIMONI.map(function (t) {
    var testa = t.sottotitolo || 'Profili · SettimanaNews';
    var link = t.link ? t.link.map(function (l) { return '<a class="bottone secondario" href="' + esc(l.url) + '">' + esc(l.testo) + '</a>'; }).join(' ')
      : '<a class="bottone secondario" href="' + esc(t.url) + '">Leggi il profilo</a>';
    var nota = t.link ? '' : '<p class="nota">' + (t.nome ? '“' + esc(t.titolo) + '”, ' : '') + (t.autore ? 'di ' + esc(t.autore) + ' · ' : '') + esc(t.nome ? fonte(t) : dataIt(t.data)) + '</p>';
    return '<article class="scheda testimone-scheda"' + (t.id ? ' id="' + esc(t.id) + '"' : '') + '><span class="etichetta-testimone">' + esc(testa) + '</span>' +
      '<h2>' + esc(t.nome || t.titolo) + '</h2>' +
      (t.motto ? '<p class="motto-testimone"><em>' + esc(t.motto) + '</em></p>' : '') +
      (t.testo ? '<p>' + esc(t.testo) + '</p>' : '') + nota +
      '<p class="link-testimone">' + link + '</p></article>';
  }).join('');
    var h = location.hash && document.getElementById(location.hash.slice(1));
    if (h) h.scrollIntoView();
  }
});

// Notizie dalla Diocesi di Trieste (diocesi.js, aggiornato in automatico)
pronto( function () {
  var box = document.querySelector('[data-diocesi]');
  if (!box || typeof DIOCESI === 'undefined' || !DIOCESI.length) return;
  box.querySelector('[data-diocesi-elenco]').innerHTML = DIOCESI.map(function (n) {
    var foto = n.immagine ? '<img src="' + esc(n.immagine) + '" alt="" width="480" height="320" loading="lazy" decoding="async">' : '<span class="notizia-senza-foto"></span>';
    return '<a class="notizia" href="' + esc(n.url) + '">' + foto + '<span class="notizia-corpo">' +
      (n.data ? '<time datetime="' + esc(n.data) + '">' + esc(dataIt(n.data)) + '</time>' : '') +
      '<strong>' + esc(n.titolo) + '</strong>' + (n.estratto ? '<small>' + esc(n.estratto) + '</small>' : '') +
      '<span class="notizia-leggi">Leggi la notizia</span></span></a>';
  }).join('');
  box.hidden = false;
});
