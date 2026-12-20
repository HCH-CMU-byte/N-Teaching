#!/usr/bin/env python3
"""
站內連結檢查：掃描 repo 裡每個 .html（含 assets/site-header.js），
檢查 href／src 指到的檔案是否存在、#錨點在目標頁是否有對應的 id。
用法（在 repo 根目錄）：  python scripts/check_links.py
有壞連結時結束碼為 1（可放進 GitHub Actions）；只用 Python 內建功能。
外部網址（http／https／mailto）不檢查。
"""
import re, sys, glob
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(".").resolve()
files = [Path(p) for p in glob.glob("*.html")] + [Path("assets/site-header.js")]
ids_cache = {}


def ids_of(p):
    if p not in ids_cache:
        t = p.read_text(encoding="utf8", errors="ignore")
        ids_cache[p] = set(re.findall(r'\b(?:id|name)=["\']([^"\']+)["\']', t))
    return ids_cache[p]


bad = []
for f in sorted(files):
    t = f.read_text(encoding="utf8", errors="ignore")
    for tm in re.finditer(r"<[^>]+>", t):
        tag = tm.group(0)
        if "disabled" in tag or "nt-soon" in tag:      # 「整理中」的灰色項目故意不能點，略過
            continue
        m = re.search(r'(?:href|src)=["\']([^"\']+)["\']', tag)
        if not m:
            continue
        u = m.group(1)
        if re.match(r"(https?:|mailto:|tel:|javascript:|data:|//)", u) or "${" in u or u in ("#", ""):
            continue
        path, _, frag = u.partition("#")
        path = path.split("?")[0]
        if f.suffix == ".js":      # site-header.js 內的路徑是「相對於頁面」，改以 repo 根目錄檢查
            tgt = ROOT / unquote(path) if path else f
        else:
            tgt = f if not path else (f.parent / unquote(path))
        if path and not tgt.exists():
            bad.append((f.name, u, "找不到檔案"))
            continue
        if frag and tgt.suffix == ".html" and unquote(frag) not in ids_of(tgt):
            bad.append((f.name, u, "找不到錨點"))

for name, u, why in bad:
    print("✗ %-45s %-45s %s" % (name, u, why))
print("共 %d 個壞連結" % len(bad) if bad else "✓ 站內連結全部正常")
sys.exit(1 if bad else 0)
