# -*- coding: utf-8 -*-
import re, base64, io, shutil
from PIL import Image

B = r"C:\Users\施汪杰\Doubao\chats\2026-11-30\new-chat\doc\canvas-b.html"
shutil.copy(B, B + ".bak")

html = open(B, encoding="utf-8").read()
before = len(html.encode("utf-8"))

# 1) 图注（按出现顺序替换占位）
caps = [
    ("账单首页", "一屏看清今日结余与最近流水，招财猫陪在首页。"),
    ("记一笔弹层", "底部弹层随手记一笔，分类图标随手选。"),
    ("预算页", "分类预算进度条，柔性提醒离超支还有多少。"),
    ("攒钱页", "攒钱目标排成卡片，进度看得见。"),
    ("省钱星球", "学生专属攻略与平价好物，省钱有方向。"),
]
ph = "<figcaption><b>这一屏叫什么</b>他在这里想干什么，所以我们放了什么。</figcaption>"
for title, body in caps:
    repl = f"<figcaption><b>{title}</b>{body}</figcaption>"
    assert ph in html, f"占位图注未找到：{title}"
    html = html.replace(ph, repl, 1)

# 2) 重压缩 data URI
pat = re.compile(r"data:image/jpeg;base64,([A-Za-z0-9+/=]+)")
def recomp(m):
    raw = base64.b64decode(m.group(1))
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    w, h = im.size
    if w > 420:
        im = im.resize((420, round(h * 420 / w)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=76, optimize=True)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()

html = pat.sub(recomp, html)
after = len(html.encode("utf-8"))
open(B, "w", encoding="utf-8").write(html)
print(f"before {before} bytes ({before//1024}KB) -> after {after} bytes ({after//1024}KB)")
print("imgs:", len(pat.findall(html)))
