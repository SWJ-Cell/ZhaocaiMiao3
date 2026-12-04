# -*- coding: utf-8 -*-
"""把 app/index.html 的本地素材路径替换为公网 URL，生成单文件在线版 index-online.html"""
import re, pathlib, json

root = pathlib.Path(__file__).parent
html = (root / "app" / "index.html").read_text(encoding="utf-8")

# 与 deliver/upload-map.txt 一致的素材映射
MAP = {
    "cat-hero.jpg": "https://aka.doubaocdn.com/s/PIbrUDkhlf",
    "goal-gadget.jpg": "https://aka.doubaocdn.com/s/k5bC2VPp7h",
    "goal-travel.jpg": "https://aka.doubaocdn.com/s/71sUxV9Djf",
    "guide-book.jpg": "https://aka.doubaocdn.com/s/BtB12cNM5j",
    "guide-canteen.jpg": "https://aka.doubaocdn.com/s/5Y0apwZ1hh",
    "guide-shop.jpg": "https://aka.doubaocdn.com/s/nPO2T8TRv7",
}

for name, uri in MAP.items():
    html = html.replace(f"assets/{name}", uri)

# 校验：不应再有本地 assets 引用
left = re.findall(r"assets/[\w.-]+", html)
assert not left, f"仍有本地素材未替换: {left}"

out = root / "app" / "index-online.html"
out.write_text(html, encoding="utf-8")
print(f"index-online.html: {out.stat().st_size} bytes; imgs: {html.count('aka.doubaocdn.com')}")
