function righe(testo) {
  return testo.split("\n").map(r => r.trim()).filter(r => r && !r.startsWith("#"));
}
function esc(s) {
  return s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-orari]").forEach(el => {
    el.innerHTML = righe(ORARI_MESSE).map(r => {
      const [quando, ore] = r.split("|").map(s => s.trim());
      return `<div class="orario"><span>${esc(quando)}</span><strong>${esc(ore || "")}</strong></div>`;
    }).join("");
  });
  document.querySelectorAll("[data-ufficio]").forEach(el => { el.textContent = ORARIO_UFFICIO; });
  document.querySelectorAll("[data-avvisi]").forEach(el => {
    const max = parseInt(el.dataset.avvisi) || 999;
    const lista = righe(AVVISI).slice(0, max);
    el.innerHTML = lista.length ? lista.map(r => {
      const [data, titolo, testo] = r.split("|").map(s => s.trim());
      return `<article class="avviso"><time>${esc(data || "")}</time><h3>${esc(titolo || "")}</h3><p>${esc(testo || "")}</p></article>`;
    }).join("") : "<p>Al momento non ci sono avvisi.</p>";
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
document.addEventListener('DOMContentLoaded', function () {
  var d = new Date();
  var data = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  document.querySelectorAll('a[data-liturgia]').forEach(function (a) {
    a.href = 'https://www.chiesacattolica.it/liturgia-del-giorno/?data-liturgia=' + data;
  });
});

// Effetti: intestazione che si riduce e comparsa dei blocchi allo scorrimento
document.addEventListener('DOMContentLoaded', function () {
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

// Foglio settimanale "In Famiglia"
document.addEventListener('DOMContentLoaded', function () {
  var box = document.querySelector('[data-foglio]');
  if (!box) return;
  if (typeof FOGLIO === 'undefined' || !FOGLIO.trim()) { box.style.display = 'none'; return; }
  var parti = FOGLIO.split('|').map(function (s) { return s.trim(); });
  box.querySelector('[data-foglio-link]').href = 'foglio/' + parti[0];
  box.querySelector('[data-foglio-numero]').textContent = parti[1] || '';
});
