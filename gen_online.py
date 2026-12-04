"""生成可托管的单文件产物。角色插画与图标已内嵌，无公网素材依赖。"""
from pathlib import Path
from inline_app import inline_app

app = Path(__file__).resolve().parent / "app"
source = inline_app().encode("utf-8")
(app / "index-online.html").write_bytes(source)
print(f"index-online.html: {len(source):,} bytes")
