"""Build self-hosted webfont subsets.

- Latin families (Cinzel, Cormorant Garamond) : downloaded from Google Fonts as variable woff2.
- Chinese families (Noto Serif SC / Noto Sans SC) : subset to exactly the characters used in src/
  via the Google Fonts `text=` parameter, so each file stays a few hundred KB instead of ~10 MB.

Re-run after adding new Chinese copy:  python scripts/build_fonts.py
"""
import os, re, sys, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "assets", "fonts")
SRC = os.path.join(ROOT, "src")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36"
os.makedirs(OUT, exist_ok=True)


def fetch(url: str, headers=None) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA, **(headers or {})})
    return urllib.request.urlopen(req, timeout=60).read()


def css(url: str) -> str:
    return fetch(url).decode("utf-8")


def woff2_url_from_css(text: str) -> str:
    m = re.search(r"url\((https://fonts\.gstatic\.com/[^)]+)\)\s*format\('woff2'\)", text)
    if not m:
        raise RuntimeError("No woff2 URL found in CSS:\n" + text[:400])
    return m.group(1)


def collect_chars() -> str:
    chars = set()
    for dirpath, _, files in os.walk(SRC):
        for f in files:
            if not f.endswith((".ts", ".tsx", ".html", ".css")):
                continue
            text = open(os.path.join(dirpath, f), encoding="utf-8").read()
            for ch in text:
                cp = ord(ch)
                if cp >= 32 and ch not in "\ufeff":
                    chars.add(ch)
    # ASCII + common CJK punctuation + Japanese kana just in case
    base = "".join(chr(c) for c in range(32, 127))
    extra = "、。，；：？！…—–·「」『』《》〈〉（）【】〔〕“”‘’～￥％＋－×÷※→←↑↓★☆◆◇■□●○〇一二三四五六七八九十百千万零年月日时分秒第卷章节话季期话位个"
    allchars = sorted(chars | set(base) | set(extra))
    return "".join(c for c in allchars if c not in "\r\n\t" and ord(c) < 0x10000)


CJK_SOURCES = {
    "Noto Serif SC": ("NotoSerifSC.ttf", "https://github.com/google/fonts/raw/main/ofl/notoserifsc/NotoSerifSC%5Bwght%5D.ttf"),
    "Noto Sans SC": ("NotoSansSC.ttf", "https://github.com/google/fonts/raw/main/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf"),
}
CACHE = os.path.join(os.path.dirname(ROOT), "_research", "fonts")


def build_cjk(family: str, _weights: str, filename: str, text: str):
    """Subset the full variable font locally (Google's text= endpoint caps CJK)."""
    from fontTools import subset
    from fontTools.ttLib import TTFont

    local, remote = CJK_SOURCES[family]
    src = os.path.join(CACHE, local)
    if not os.path.exists(src):
        os.makedirs(CACHE, exist_ok=True)
        print(f"downloading {family} …")
        open(src, "wb").write(fetch(remote))
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.name_legacy = True
    opts.notdef_outline = True
    opts.recalc_bounds = True
    opts.drop_tables += ["DSIG"]
    font = TTFont(src)
    sub = subset.Subsetter(options=opts)
    sub.populate(text=text)
    sub.subset(font)
    path = os.path.join(OUT, filename)
    font.flavor = "woff2"
    font.save(path)
    print(f"{filename:34s} {os.path.getsize(path)//1024:5d} KB  ({len(set(text))} glyphs requested)")


def build_latin(qs: str, filename: str, pick_index: int = -1):
    url = f"https://fonts.googleapis.com/css2?{qs}&display=swap"
    c = css(url)
    blocks = re.findall(r"/\* ([a-z-]+) \*/\s*@font-face\s*\{(.*?)\}", c, flags=re.S)
    chosen = None
    for name, body in blocks:
        if name == "latin":
            chosen = body
            break
    if chosen is None:
        chosen = re.findall(r"@font-face\s*\{(.*?)\}", c, flags=re.S)[pick_index]
    wurl = woff2_url_from_css(chosen)
    data = fetch(wurl)
    path = os.path.join(OUT, filename)
    open(path, "wb").write(data)
    print(f"{filename:34s} {len(data)//1024:5d} KB")


if __name__ == "__main__":
    text = collect_chars()
    print(f"unique glyphs in src: {len(text)}")
    build_latin("family=Cinzel:wght@400..900", "cinzel-latin.woff2")
    build_latin("family=Cormorant+Garamond:ital,wght@0,400..700", "cormorant-latin.woff2")
    build_latin("family=Cormorant+Garamond:ital,wght@1,400..700", "cormorant-italic-latin.woff2")
    build_cjk("Noto Serif SC", "200..900", "noto-serif-sc-subset.woff2", text)
    build_cjk("Noto Sans SC", "100..900", "noto-sans-sc-subset.woff2", text)
