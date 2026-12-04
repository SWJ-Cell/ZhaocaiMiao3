"""Build the self-contained 3.3 sample from the preserved 3.0 application."""
import base64
import json
from pathlib import Path

DESIGN = Path(__file__).resolve().parent
REPO = DESIGN.parents[1]
SRC = DESIGN / "sample"

def build():
    """Compose the new default entry from the preserved 3.0 source."""
    html = (REPO / "app/index-30.html").read_text(encoding="utf-8")
    styles = "\n".join((SRC / f).read_text(encoding="utf-8") for f in ("sample.css", "full.css", "motion.css", "reference.css", "campus.css"))
    data = json.loads((DESIGN / "specimens.json").read_text(encoding="utf-8"))
    assets = {
        kind: {p.stem: p.read_text(encoding="utf-8") for p in (DESIGN / kind).glob("*.svg")}
        for kind in ("icons", "ip", "outfits")
    }
    assets["rooms"] = {key: (SRC / file).read_text(encoding="utf-8") for key,file in {"sun":"room.svg","dream":"room-dream.svg"}.items()}
    assets["referenceRoom"] = (SRC / "room-reference.svg").read_text(encoding="utf-8")
    assets["wardrobe"] = base64.b64encode((SRC / "assets/wardrobe.webp").read_bytes()).decode("ascii")
    landscape = (SRC / "assets/campus-landscape.svg").read_text(encoding="utf-8")
    landscape_layers = landscape[landscape.index(">") + 1 : landscape.rfind("</svg>")]
    assets["coverScene"] = (SRC / "assets/cover-stamp.svg").read_text(encoding="utf-8").replace(
        "<!-- campus-landscape -->", landscape_layers
    )
    window_start = '<path d="M88 228v-56'
    room = assets["referenceRoom"]
    insert = room.index(window_start)
    end = room.index('<path d="M78 231', insert)
    assets["referenceRoom"] = (
        room[:insert] + '<defs><clipPath id="campus-house-glass"><path d="M88 228v-56a47 47 0 1 1 94 0v56Z"/></clipPath></defs>'
        + '<g clip-path="url(#campus-house-glass)"><g transform="translate(87 124) scale(.32 .39)">'
        + landscape_layers + '</g></g><path d="M88 228v-56a47 47 0 1 1 94 0v56Z" fill="none"/>'
        + '<path d="M135 126v102m-47-44h94" fill="none" stroke="#fffdf6" stroke-width="2"/>'
        + room[end:]
    )
    assets["coverMascot"] = base64.b64encode((SRC / "assets/cover-mascot.webp").read_bytes()).decode("ascii")
    assets["variants"] = data["outfits"]
    script = "\n".join((SRC / f).read_text(encoding="utf-8") for f in ("sample.js", "full.js", "motion.js", "reference.js", "campus.js"))
    script = "const art33=" + json.dumps(assets, ensure_ascii=False, separators=(",", ":")) + ";\n" + script
    html = html.replace("function openEntry(id=''){", "function openEntry(id='', preset){", 1)
    html = html.replace(" entry={id,draft,original", " if(!id&&preset)Object.assign(draft,preset);\n entry={id,draft,original", 1)
    html = html.replace("cents:310000,date:today", "cents:120000,date:today", 1)
    html = html.replace("const art=", "let art=", 1)
    html = html.replace("const rowBills=", "let rowBills=", 1)
    html = html.replace("commit(d=>Object.assign(d,next))", "commit(d=>{delete d.look32;delete d.look33;delete d.tools33;Object.assign(d,next);})", 1)
    html = html.replace("!['splash','guide1','guide2','guide3','setup'].includes(next)", "!intros.includes(next)")
    html = html.replace("trail.push([old,oldArg,month,day]);", "if (!sameNavigationLevel33(old,next)) trail.push([old,oldArg,month,day,$('main')?.scrollTop??0,query,filter,categoryFilter]);")
    html = html.replace("const [previous,id,savedMonth,savedDay]=trail.pop()??[tab,'',currentMonth,today];", "const [previous,id,savedMonth,savedDay,scroll=0,q='',f='all',c='']=trail.pop()??[tab,'',currentMonth,today];")
    html = html.replace("active=previous;context=id;month=savedMonth;day=savedDay;opened='';from=-1;render();", "active=previous;context=id;month=savedMonth;day=savedDay;query=q;filter=f;categoryFilter=c;opened='';from=-1;render();$('main').scrollTop=scroll;")
    html = html.replace("if(suppressClick){event.preventDefault();", "if(suppressClick&&event.detail!==0){event.preventDefault();")
    html = html.replace("</head>", "<style>" + styles + "</style></head>", 1)
    html = html.replace("</body>", "<script>" + script + "</script></body>", 1)
    return html

if __name__ == "__main__":
    result = build()
    for name in ("index.html", "sample-33.html"):
        (REPO / "app" / name).write_text(result, encoding="utf-8")
