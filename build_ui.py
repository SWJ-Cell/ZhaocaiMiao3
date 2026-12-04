"""嵌入唯一原型真源，生成可离线运行的 Figma 插件窗口。"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
source = (ROOT / "app/index-30.html").read_text(encoding="utf-8")
template = (ROOT / "ui.template.html").read_text(encoding="utf-8")
payload = json.dumps(source, ensure_ascii=False).replace("</", "<\\/")
output = template.replace("__HTML_SRC__", payload)
assert output.count("</script>") == 1
(ROOT / "figma-plugin/ui.html").write_text(output, encoding="utf-8")
print(f"ui.html: {len(output.encode('utf-8')):,} bytes")
