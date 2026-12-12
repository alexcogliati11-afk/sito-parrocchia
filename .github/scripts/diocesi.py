"""Legge le notizie messe in evidenza nella home del sito della Diocesi di Trieste
(blocco "Notizie") e aggiorna diocesi.js. Per ogni notizia salva titolo, data,
la breve presentazione scritta dalla Diocesi, il link e una piccola immagine
(scaricata in img/diocesi/, così i visitatori non caricano nulla da altri siti).
Il testo degli articoli NON viene copiato: si legge sul sito della Diocesi.
Uso: python diocesi.py [--prova]"""
import html, io, json, os, re, sys, urllib.request

HOME = "https://www.diocesi.trieste.it/"
API = "https://www.diocesi.trieste.it/wp-json/wp/v2/posts?categories=3&per_page=4&_embed=wp:featuredmedia"
FILE = "diocesi.js"
CARTELLA = "img/diocesi"
MAX = 4
UA = {"User-Agent": "Mozilla/5.0 (compatible; sito-parrocchia; +https://cuoredimariatrieste.it/)"}


def scarica(url, binario=False):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        dati = r.read()
    return dati if binario else dati.decode("utf-8", "replace")


def pulisci(t):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", t or ""))).strip()


def breve(t, n=200):
    if len(t) <= n:
        return t
    return t[:n].rsplit(" ", 1)[0].rstrip(",;:") + "…"


def data_da_url(u):
    m = re.search(r"/(\d{4})/(\d{2})/(\d{2})/", u)
    return "-".join(m.groups()) if m else ""


def dalla_home():
    p = scarica(HOME)
    notizie = []
    for blocco in re.split(r'<div class="post-item ', p)[1:]:
        a = re.search(r'class="entry-title"[^>]*>\s*<a href="([^"]+)"[^>]*>(.*?)</a>', blocco, re.S)
        if not a:
            continue
        img = re.search(r'<img[^>]+src="([^"]+)"', blocco)
        est = re.search(r'<div class="post-excerpt">(.*?)</div>', blocco, re.S)
        notizie.append({"titolo": pulisci(a.group(2)), "url": a.group(1),
                        "estratto": breve(pulisci(est.group(1) if est else "")),
                        "immagine_orig": img.group(1) if img else ""})
    return notizie


def dalla_api():
    notizie = []
    for x in json.loads(scarica(API)):
        media = (x.get("_embedded") or {}).get("wp:featuredmedia") or [{}]
        notizie.append({"titolo": pulisci(x["title"]["rendered"]), "url": x["link"],
                        "estratto": breve(pulisci(x["excerpt"]["rendered"])),
                        "immagine_orig": media[0].get("source_url", "")})
    return notizie


def immagine(n):
    """Scarica la foto, la riduce a 480 px e la salva in webp. Restituisce il percorso o ""."""
    if not n["immagine_orig"]:
        return ""
    nome = re.sub(r"[^a-z0-9\-]", "", n["url"].rstrip("/").rsplit("/", 1)[-1].lower())[:80] or "notizia"
    dest = f"{CARTELLA}/{nome}.webp"
    if os.path.exists(dest):
        return dest
    try:
        from PIL import Image
        im = Image.open(io.BytesIO(scarica(n["immagine_orig"], True))).convert("RGB")
        im.thumbnail((480, 480))
        os.makedirs(CARTELLA, exist_ok=True)
        im.save(dest, "WEBP", quality=72, method=6)
        return dest
    except Exception as e:
        print("immagine non scaricata", n["immagine_orig"], e)
        return ""


def leggi():
    t = open(FILE, encoding="utf-8").read()
    i = t.index("const DIOCESI = ")
    return t[:i], json.loads(t[i + len("const DIOCESI = "):].strip().rstrip(";"))


def main():
    prova = "--prova" in sys.argv
    try:
        notizie = dalla_home()
    except Exception as e:
        print("home della Diocesi non raggiungibile:", e)
        notizie = []
    if not notizie:
        print("Nessuna notizia trovata nella home, provo con l'elenco delle notizie")
        notizie = dalla_api()
    notizie = [n for n in notizie if n["titolo"] and n["url"].startswith("https://www.diocesi.trieste.it/")][:MAX]
    if not notizie:
        print("::warning::Nessuna notizia trovata sul sito della Diocesi: lascio quelle di prima")
        return
    testa, vecchie = leggi()
    for n in notizie:
        n["data"] = data_da_url(n["url"])
        n["immagine"] = immagine(n) if not prova else ""
        del n["immagine_orig"]
        print("trovata", json.dumps(n, ensure_ascii=False))
    if prova:
        return
    # le immagini che non servono più si cancellano
    usate = {n["immagine"] for n in notizie}
    if os.path.isdir(CARTELLA):
        for f in os.listdir(CARTELLA):
            if f"{CARTELLA}/{f}" not in usate and f.endswith(".webp"):
                os.remove(f"{CARTELLA}/{f}")
    if notizie != vecchie:
        with open(FILE, "w", encoding="utf-8") as f:
            f.write(testa + "const DIOCESI = " + json.dumps(notizie, ensure_ascii=False, indent=2) + ";\n")
        print("diocesi.js aggiornato")
    else:
        print("Nessuna novità")


if __name__ == "__main__":
    main()
