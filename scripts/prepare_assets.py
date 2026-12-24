"""Convert curated official-site research images into optimized web assets.

Source: https://re-zero-anime.jp/tv/ (downloaded copies live in ../../_research/raw)
Output: public/img/**
"""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(os.path.dirname(ROOT), "_research", "raw")
OUT = os.path.join(ROOT, "public", "img")

CHAR_C = {
    "subaru": "assets__character__c__1c.webp",
    "emilia": "assets__character__c__2a.webp",
    "pack": "assets__character__c__3.png",
    "rem": "assets__character__c__4c.webp",
    "ram": "assets__character__c__5c.webp",
    "beatrice": "assets__character__c__6a.webp",
    "roswaal": "assets__character__c__7b.webp",
    "reinhard": "assets__character__c__9b.webp",
}
CHAR_F = {
    "subaru": "assets__character__f__1.webp",
    "emilia": "assets__character__f__2.webp",
    "pack": "assets__character__f__3.png",
    "rem": "assets__character__f__4.webp",
    "ram": "assets__character__f__5.webp",
    "beatrice": "assets__character__f__6.webp",
    "roswaal": "assets__character__f__7.webp",
    "reinhard": "assets__character__f__9.webp",
}
ROYAL = {
    "emilia": "assets__character__c__2a.webp",
    "felt": "assets__character__c__8b.webp",
    "crusch": "assets__character__c__10b.webp",
    "anastasia": "assets__character__c__13c.webp",
    "priscilla": "assets__character__c__15c.webp",
    "reinhard": "assets__character__c__9b.webp",
    "ferris": "assets__character__c__11c.webp",
    "julius": "assets__character__c__14c.webp",
    "al": "assets__character__c__16c.webp",
    "wilhelm": "assets__character__c__12.webp",
}
SCENES = {
    "hero-emilia": ("assets__top__main-tv4g.webp", 1920, 84),
    "hero-emilia-sm": ("assets__top__main-tv4g.webp", 900, 80),
    "kv-witches": ("assets__top__main-tv4e.webp", 1600, 82),
    "shards": ("assets__top__main-tv4e.webp", 1280, 78),
    "world-forest": ("assets__top__main-tv5a.webp", 1400, 82),
    "kv-group": ("assets__top__main-tv4a.webp", 1600, 82),
    "kv-dusk": ("assets__top__main-tv4d.webp", 1100, 80),
    "kv-balcony": ("assets__top__main-tv4b.webp", 1100, 80),
    "kv-sand": ("assets__special-4th__gallery__kv-tv4b.webp", 900, 80),
    "kv-worm": ("assets__special-4th__gallery__kv-tv4c.webp", 900, 80),
    "kv-gold": ("assets__special-4th__gallery__kv-tv4f.webp", 1400, 80),
    "kv-portrait": ("assets__special-4th__gallery__kv-tv4g.webp", 900, 80),
    "kv-encounter": ("assets__special-4th__gallery__kv-tv4d.webp", 900, 80),
}
TIMELINE = {
    "s1": ("assets__episode__11__1.jpg", 1400, 82),
    "s2": ("assets__episode__37__1.jpg", 1400, 82),
    "s3": ("assets__episode__60__1.webp", 1600, 82),
    "s4": ("assets__episode__85__1.webp", 1600, 82),
    "s4-rem": ("assets__episode__73__1.webp", 1600, 82),
    "s1-street": ("assets__episode__1__1.jpg", 700, 84),
    "s3-city": ("assets__episode__51__1.webp", 1600, 82),
}

def convert(src, dst, maxw=None, quality=82):
    im = Image.open(os.path.join(RAW, src))
    has_alpha = im.mode in ("RGBA", "LA", "P") and ("transparency" in im.info or im.mode in ("RGBA", "LA"))
    im = im.convert("RGBA" if has_alpha else "RGB")
    if maxw and im.width > maxw:
        h = round(im.height * maxw / im.width)
        im = im.resize((maxw, h), Image.LANCZOS)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if has_alpha:
        im.save(dst, "WEBP", quality=quality, method=6, exact=True)
    else:
        im.save(dst, "WEBP", quality=quality, method=6)
    print(f"{os.path.relpath(dst, OUT):42s} {im.size[0]}x{im.size[1]}  {os.path.getsize(dst)//1024} KB")

for slug, src in CHAR_C.items():
    convert(src, os.path.join(OUT, "chars", slug + ".webp"), 1120, 86)
for slug, src in CHAR_F.items():
    convert(src, os.path.join(OUT, "chars", "face-" + slug + ".webp"), 832, 86)
for slug, src in ROYAL.items():
    convert(src, os.path.join(OUT, "royal", slug + ".webp"), 1120, 86)
for name, (src, w, q) in SCENES.items():
    convert(src, os.path.join(OUT, "scenes", name + ".webp"), w, q)
for name, (src, w, q) in TIMELINE.items():
    convert(src, os.path.join(OUT, "timeline", name + ".webp"), w, q)
# official logo (footer credit)
convert("images__common__logo.webp", os.path.join(OUT, "scenes", "official-logo.webp"), 438, 90)
