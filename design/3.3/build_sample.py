"""Build the self-contained 3.3 sample from the preserved 3.0 application."""
import json
from pathlib import Path

DESIGN = Path(__file__).resolve().parent
REPO = DESIGN.parents[1]
SRC = DESIGN / "sample"

def build():
    """Compose the sample without editing the existing app entry point."""
    html = (REPO / "app/index.html").read_text(encoding="utf-8")
    styles = (SRC / "sample.css").read_text(encoding="utf-8")
    data = json.loads((DESIGN / "specimens.json").read_text(encoding="utf-8"))
    assets = {
        kind: {p.stem: p.read_text(encoding="utf-8") for p in (DESIGN / kind).glob("*.svg")}
        for kind in ("icons", "ip", "outfits")
    }
    assets["rooms"] = {key: (SRC / file).read_text(encoding="utf-8") for key,file in {"sun":"room.svg","dream":"room-dream.svg"}.items()}
    assets["variants"] = data["outfits"]
    script = (SRC / "sample.js").read_text(encoding="utf-8")
    script = "const art33=" + json.dumps(assets, ensure_ascii=False, separators=(",", ":")) + ";\n" + script
    html = html.replace("!['splash','guide1','guide2','guide3','setup'].includes(next)", "!intros.includes(next)")
    html = html.replace("trail.push([old,oldArg,month,day]);", "trail.push([old,oldArg,month,day,$('main')?.scrollTop??0,query,filter,categoryFilter]);")
    html = html.replace("const [previous,id,savedMonth,savedDay]=trail.pop()??[tab,'',currentMonth,today];", "const [previous,id,savedMonth,savedDay,scroll=0,q='',f='all',c='']=trail.pop()??[tab,'',currentMonth,today];")
    html = html.replace("active=previous;context=id;month=savedMonth;day=savedDay;opened='';from=-1;render();", "active=previous;context=id;month=savedMonth;day=savedDay;query=q;filter=f;categoryFilter=c;opened='';from=-1;render();$('main').scrollTop=scroll;")
    html = html.replace("</head>", "<style>" + styles + "</style></head>", 1)
    html = html.replace("</body>", "<script>" + script + "</script></body>", 1)
    return html

if __name__ == "__main__":
    (REPO / "app/sample-33.html").write_text(build(), encoding="utf-8")
