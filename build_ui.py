# -*- coding: utf-8 -*-
"""把原型 HTML + 6 张插画内嵌进 ui.html，让插件离线可用。"""
import base64, json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PLUGIN = ROOT / "figma-plugin"
tpl = (ROOT / "ui.template.html").read_text(encoding="utf-8")
html = (ROOT / "app" / "index.html").read_text(encoding="utf-8")

# 1) 图片 → data URI，替换进 HTML
imgs = {}
for p in sorted((ROOT / "app" / "assets").glob("*.jpg")):
    uri = "data:image/jpeg;base64," + base64.b64encode(p.read_bytes()).decode()
    imgs["assets/" + p.name] = uri
    html = html.replace("assets/" + p.name, uri)

# 2) 模板替换
# </ 必须转义：原型里的 </script> 会把插件自己的内联脚本提前截断
tpl = tpl.replace("__HTML_SRC__", json.dumps(html, ensure_ascii=False).replace("</", "<\\/"))
assert "__HTML_SRC__" not in tpl
(PLUGIN / "ui.html").write_text(tpl, encoding="utf-8")
print("ui.html:", (PLUGIN / "ui.html").stat().st_size // 1024, "KB; imgs:", len(imgs))
