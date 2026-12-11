"""Controlla la sezione Profili di SettimanaNews e aggiunge i nuovi profili
in cima a testimoni.js. Usa solo titolo, autore, data e link (nessun testo copiato).
Uso: python testimoni.py [--dal AAAA-MM-GG] [--prova]"""
import html, json, re, sys, urllib.request

ELENCO = "https://www.settimananews.it/profili/"
FILE = "testimoni.js"
UA = {"User-Agent": "Mozilla/5.0 (compatible; sito-parrocchia; +https://cuoredimariatrieste.it/)"}


def scarica(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def meta(pagina, *nomi):
    for n in nomi:
        for pat in (rf'<meta[^>]+(?:property|name)=["\']{re.escape(n)}["\'][^>]*content=["\']([^"\']*)',
                    rf'<meta[^>]+content=["\']([^"\']*)["\'][^>]*(?:property|name)=["\']{re.escape(n)}["\']'):
            m = re.search(pat, pagina, re.I)
            if m and m.group(1).strip():
                return html.unescape(m.group(1)).strip()
    return ""


def dettagli(url):
    p = scarica(url)
    titolo = meta(p, "og:title") or html.unescape(re.sub(r"<[^>]+>", "", (re.search(r"<h1[^>]*>(.*?)</h1>", p, re.S | re.I) or [None, ""])[1])).strip()
    titolo = re.sub(r"\s*[-–|]\s*SettimanaNews\s*$", "", titolo, flags=re.I)
    data = meta(p, "article:published_time")
    if not data:
        m = re.search(r'"datePublished"\s*:\s*"([^"]+)"', p)
        data = m.group(1) if m else ""
    autore = meta(p, "author", "twitter:data1")
    if not autore:
        m = re.search(r'"author"\s*:\s*(?:\[\s*)?\{[^{}]*?"name"\s*:\s*"([^"]+)"', p)
        autore = html.unescape(m.group(1)) if m else ""
    if not autore:
        m = re.search(r'rel=["\']author["\'][^>]*>([^<]+)<', p)
        autore = html.unescape(m.group(1)).strip() if m else ""
    return {"titolo": titolo, "autore": autore, "data": data[:10], "url": url}


def leggi():
    t = open(FILE, encoding="utf-8").read()
    i = t.index("const TESTIMONI = ")
    return t[:i], json.loads(t[i + len("const TESTIMONI = "):].strip().rstrip(";"))


def main():
    prova = "--prova" in sys.argv
    testa, lista = leggi()
    noti = {x["url"] for x in lista}
    dal = max((x.get("data", "") for x in lista), default="")
    if "--dal" in sys.argv:
        dal = sys.argv[sys.argv.index("--dal") + 1]
    link = []
    for u in re.findall(r'href=["\'](https://www\.settimananews\.it/profili/[a-z0-9\-]+/)["\']', scarica(ELENCO), re.I):
        if u not in link and u not in noti and "/page/" not in u:
            link.append(u)
    nuovi = []
    for u in link[:15]:
        try:
            d = dettagli(u)
        except Exception as e:  # una pagina che non risponde non blocca le altre
            print("salto", u, e)
            continue
        print("trovato", json.dumps(d, ensure_ascii=False))
        if d["titolo"] and re.fullmatch(r"\d{4}-\d{2}-\d{2}", d["data"]) and d["data"] > dal:
            nuovi.append(d)
    nuovi.sort(key=lambda x: x["data"], reverse=True)
    print(f"{len(nuovi)} nuovi profili (pubblicati dopo il {dal})")
    if nuovi and not prova:
        with open(FILE, "w", encoding="utf-8") as f:
            f.write(testa + "const TESTIMONI = " + json.dumps(nuovi + lista, ensure_ascii=False, indent=2) + ";\n")


if __name__ == "__main__":
    main()
