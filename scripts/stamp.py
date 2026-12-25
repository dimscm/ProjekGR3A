"""Beri penanda versi (hash isi file) pada semua file web, lalu tulis version.json.

Tanpa penanda ini browser dan cache GitHub Pages bisa terus memakai file lama.
version.json dipakai halaman yang sedang terbuka untuk memberi tahu ada versi baru.
Jalankan setiap kali mengubah file web:
    python3 scripts/stamp.py
"""
import hashlib
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
TAGS = ["style.css", "config.js", "programs.js", "scenes.js"]
KECIL = {"ahs": ["Kode Outlet", "Nama Toko"], "lm": [], "beruang": []}  # kolom cadangan untuk mencocokkan kunjungan


def areas():
    """data/<program>/wilayah.json: wilayah tiap toko saja, supaya program lain bisa menghitung persentasenya
    tanpa memuat seluruh data toko."""
    for prog, extra in KECIL.items():
        text = (ROOT / f"data/{prog}/outlets.js").read_text(encoding="utf-8")
        data = json.JSONDecoder().raw_decode(text[text.index("{"):])[0]
        at = data["cols"].index
        area, rows = {}, []
        for r in data["rows"]:
            key = tuple(r[at(c)] or "" for c in ("Kota", "Kecamatan", "Kelurahan"))
            rows.append([r[at("id")], area.setdefault(key, len(area))] + [r[at(c)] or "" for c in extra])
        out = json.dumps({"area": list(area), "toko": rows}, ensure_ascii=False, separators=(",", ":"))
        (ROOT / f"data/{prog}/wilayah.json").write_text(out + "\n", encoding="utf-8")


LOADED = ["app.js"] + [f"data/{p}/wilayah.json" for p in KECIL] + sorted(str(p.relative_to(ROOT)) for p in ROOT.glob("data/*/*.js"))


def digest(name):
    return hashlib.sha1((ROOT / name).read_bytes()).hexdigest()[:10]


def stamp():
    areas()
    index = ROOT / "index.html"
    html = index.read_text(encoding="utf-8")
    for name in TAGS:
        html, n = re.subn(r'"' + re.escape(name) + r'(\?v=[0-9a-f]*)?"', f'"{name}?v={digest(name)}"', html)
        if n != 1:
            raise SystemExit(f"{name}: ditemukan {n} kali di index.html, seharusnya 1")
    versions = {name: digest(name) for name in LOADED}
    html = re.sub(r"window\.VERSI = \{.*?\};", "window.VERSI = {};", html)
    build = hashlib.sha1((html + json.dumps(versions)).encode()).hexdigest()[:10]
    versions["build"] = build
    html = html.replace("window.VERSI = {};", "window.VERSI = " + json.dumps(versions) + ";")
    index.write_text(html, encoding="utf-8")
    (ROOT / "version.json").write_text(json.dumps({"build": build}) + "\n", encoding="utf-8")
    print("versi", build)


if __name__ == "__main__":
    stamp()
