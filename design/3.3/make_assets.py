"""Rebuild the phase-one art from editable vector source."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
INK, COAL, BLUSH, WHITE = "#39294F", "#514961", "#FF9FBE", "#FFFDF6"
LEMON, LILAC, BERRY, PEACH, APPLE, SKY = "#FFE36C", "#BFB0FF", "#FFAFCB", "#FFC18F", "#BCEB8D", "#A9E1FF"
PALETTE = [("奶油柠檬黄", LEMON), ("梦幻蓝紫", LILAC), ("草莓粉", BERRY),
           ("蜜桃橙", PEACH), ("青苹果绿", APPLE), ("晴空蓝", SKY),
           ("奶油白", WHITE), ("深紫墨", INK), ("炭灰毛色", COAL)]


def path(d, fill="none", **attributes):
    return f'<path d="{d}" fill="{fill}"' + "".join(f' {k.replace("_", "-")}="{v}"' for k, v in attributes.items()) + "/>"


def ellipse(x, y, rx, ry, fill, outline=True):
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{fill}"' + ('' if outline else ' stroke="none"') + '/>'


def group(content, attr=""):
    return f'<g {attr}>{content}</g>'


def svg(content, size=256, weight=4.2):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 {size} {size}">'
            + group(content, f'stroke="{INK}" stroke-width="{weight}" stroke-linecap="round" stroke-linejoin="round"') + "</svg>")


def star(x, y, r, fill=LEMON):
    return path(f"M{x} {y-r}q2 {r-2} {r} {r}q{-r+2} 2 {-r} {r}q-2 {-r+2} {-r} {-r}q{r-2} -2 {r} {-r}Z", fill, stroke_width=2)


def ingot():
    return (path("M-25 -1Q-17 1 -13 4Q-8 -12 0 -12Q10 -12 14 4Q20 0 25 -1Q24 18 0 18Q-23 18 -25 -1Z", LEMON)
            + path("M-17 7Q0 16 17 7", stroke_width=2.5))


HEADS = {
    "mochi": "M48 111Q44 94 53 79L51 56Q52 42 63 48L86 64Q105 55 129 55Q150 55 171 64L192 48Q203 42 205 56L204 78Q215 95 209 112Q205 145 174 155Q147 165 121 163Q93 164 72 153Q50 141 48 111Z",
    "toast": "M47 111Q44 90 55 77L52 52Q53 42 65 47L89 62Q102 58 129 58Q154 58 172 62L196 48Q207 44 207 55L204 77Q215 87 213 115Q213 148 187 156Q166 163 127 161Q95 161 71 156Q47 151 47 111Z",
    "cloud": "M45 116Q40 101 51 91Q47 83 54 77L55 54Q56 46 66 50L89 66Q103 58 119 59L127 48Q130 46 138 56Q157 57 170 65L192 51Q202 47 203 56L204 77Q211 84 207 91Q220 102 215 116Q218 132 203 141Q196 156 180 155Q165 164 129 163Q97 164 80 155Q60 156 53 142Q41 133 45 116Z",
}


def face(mood):
    eyes = {
        "soft": path("M96 108v4M160 108v4", stroke_width=7),
        "wink": path("M90 111q6-9 12 0M160 108v4", stroke_width=4.7),
        "joy": path("M89 112q7-10 14 0M153 112q7-10 14 0", stroke_width=4.3),
        "sleep": path("M88 111q8 8 16 0m48 0q8 8 16 0", stroke_width=3.7),
        "wow": ellipse(96, 108, 4.2, 7, INK, False)+ellipse(160, 108, 4.2, 7, INK, False),
    }[mood]
    mouth = path("M119 122q4 6 9 0q5 6 9 0", stroke_width=2.8)
    if mood == "joy":
        mouth = path("M120 120Q128 122 136 120Q135 132 128 132Q121 132 120 120Z", BLUSH, stroke_width=2.5)
    if mood == "wow":
        mouth = ellipse(128, 124, 4, 4.5, BLUSH)
    return (ellipse(77, 122, 10, 5.2, BLUSH, False) + ellipse(179, 122, 10, 5.2, BLUSH, False)
            + eyes + path("M125 116q3-2 6 0", stroke=BLUSH, stroke_width=2.8) + mouth
            + path("M58 110l9 2m-11 5 9 1m123-6 9-2m-7 9 9-1", stroke="#A59AB7", stroke_width=1.6))


def prop(symbol, x=128, y=177, scale=1):
    return group(symbol, f'transform="translate({x} {y}) scale({scale})"')


def kitten(form="mochi", mood="soft", outfit=None):
    outfit = outfit or {}
    decoration = outfit.get("decoration", "")
    base_tail = path("M166 184Q194 195 199 170Q201 159 211 161Q223 165 216 181Q207 210 174 204Z", COAL)
    if form == "cloud":
        base_tail = path("M165 180Q204 204 211 176Q213 169 205 168Q200 168 197 174Q191 174 193 166Q197 153 212 155Q226 156 228 170Q230 189 211 201Q193 212 169 199Z", COAL)
    body = path("M104 144Q80 154 83 178Q84 195 98 202L107 202Q114 201 117 196L140 196Q144 203 152 202Q167 203 173 191Q180 161 153 145Z", COAL)
    feet = path("M100 195q5 5 13 4m31 0q7 1 13-4", stroke="#A59AB7", stroke_width=2)
    ears = path("M57 59l3 18q6-7 15-9Zm142 0-3 18q-6-7-15-9Z", BLUSH, stroke="none")
    glint = path("M78 91q8-9 20-11", stroke="#80758F", stroke_width=2.8)
    return svg(decoration + base_tail + body + feet + outfit.get("clothes", "")
               + path(HEADS[form], COAL) + ears + glint + face(mood)
               + outfit.get("hat", "") + outfit.get("paws", "") + outfit.get("prop", ""))


def paw(x, y, rotation=0):
    return group(path("M-10 -5q4-8 12-4q7 4 6 10q-2 8-10 8q-10-1-8-14Z", COAL)
                 + path("M-4 1v2m5-2v2", stroke="#A59AB7", stroke_width=2), f'transform="translate({x} {y}) rotate({rotation})"')


BERRY_TOP = path("M70 69Q71 32 101 26Q138 21 160 53L146 68Q107 57 70 69Z", BERRY)
LEAF_TOP = path("M104 30q-14-13-23-5q10 8 23 9q10-17 23-13q-8 12-23 13", APPLE, stroke_width=2.5)
OUTFITS = [
    ("berry", "莓果甜点师", "围裙 · 搅拌", BERRY, "joy", {
        "decoration": star(198, 142, 10) + star(40, 157, 7, BERRY),
        "clothes": path("M104 150q24 12 48 0l12 22 14 25q-18 12-47 11q-28 1-49-10l14-24Z", WHITE)
        + path("M108 158h38l9 34q-27 9-53 0Z", BERRY)
        + path("M114 177q14-6 26 0v12h-26Z", WHITE, stroke_width=2),
        "hat": BERRY_TOP + LEAF_TOP + path("M93 48l1 5m15-11 1 5m17-7 2 5m13 2 2 5", stroke=WHITE, stroke_width=2.8),
        "paws": paw(100, 176, -17) + paw(161, 167, -16),
        "prop": prop(path("M-23 -4h46Q21 16 0 17Q-19 17-23-4Z", PEACH)
                     + ellipse(0, -4, 23, 5.5, WHITE)
                     + path("M3-6l11-20m-11 20q-11 2-7-7q4-5 9-1q3 4-2 8Z", LILAC, stroke_width=2.2), 132, 178, .9)}),
    ("racer", "晴空滑板手", "头盔 · 滑行", SKY, "wink", {
        "decoration": path("M18 157h43m-26 11h33m135-22h33", stroke=SKY, stroke_width=4)
        + star(224, 98, 10) + star(40, 129, 7, LILAC),
        "clothes": path("M98 151q22 9 38 4l20-7 18 17-16 12-5-5-5 24q-27 9-55-2l-2-20-13 1-6-15Z", SKY)
        + path("M122 163l-8 14h12l-5 10 16-15h-11l7-9Z", LEMON, stroke_width=2),
        "hat": path("M52 82Q47 42 79 30Q121 11 167 31Q200 43 201 77q-17-17-56-21q-43-5-93 26Z", SKY)
        + path("M76 44q33-15 73-8", stroke=WHITE, stroke_width=4)
        + path("M76 63q32-14 78-12", stroke=LILAC, stroke_width=6),
        "paws": paw(74, 161, 35) + paw(173, 151, -52),
        "prop": prop(path("M-55-7q5 6 16 6h78q10-1 16-6q0 12-10 14h-90q-10-2-10-14Z", PEACH)
                     + ellipse(-27, 11, 7, 7, LILAC) + ellipse(27, 11, 7, 7, LILAC), 131, 203, 1)}),
    ("leaf", "青苹果园丁", "背带裤 · 浇水", APPLE, "soft", {
        "decoration": prop(path("M-15 0q-2-12 1-22q9 5 12 15q7-12 17-11q-3 13-10 18Z", APPLE)
                           + path("M-17 0h34l-6 19h-22Z", PEACH), 207, 180, .74),
        "clothes": path("M96 151l11-5 4 17h35l4-17 12 5-2 20 10 17q-4 16-23 17l-16-9-16 9q-18-1-24-17l9-17Z", APPLE)
        + path("M117 173h22v16q-11 7-22 0Z", WHITE, stroke_width=2.4),
        "hat": path("M50 67Q64 53 82 51Q87 28 117 26Q145 25 154 51Q183 47 207 57Q212 64 201 71Q162 79 118 73Q81 70 50 76Q44 72 50 67Z", LEMON)
        + path("M113 51q-8-18-22-13q4 11 22 14q12-19 23-13q-6 13-23 13Z", APPLE, stroke_width=2.8),
        "paws": paw(96, 175, -52) + paw(173, 167, 26),
        "prop": prop(path("M-15-12q-18-3-17 10q1 11 14 7m33-13 14-6 1 8-12 9", SKY)
                     + path("M-17-14h31l5 26h-33Z", SKY)
                     + path("M31 0q4 0 8 5m-7 1 6 8", stroke="#65C6F5", stroke_width=2.8), 180, 174, .7)}),
    ("night", "星酥见习魔法师", "星帽 · 吹星", LILAC, "wow", {
        "decoration": star(208, 98, 11, LEMON) + star(220, 134, 7, LILAC) + star(44, 148, 9, PEACH)
        + path("M201 98q-19 28-41 58", stroke=LILAC, stroke_width=2.3, stroke_dasharray="3 7"),
        "clothes": path("M107 151q22 10 44 0l21 44q-15 12-43 9q-26 4-48-7Z", LILAC)
        + path("M102 157q14 12 25 7q-2-11-25-7Zm52 0q-14 12-25 7q2-11 25-7Z", BERRY, stroke_width=2.5),
        "hat": path("M49 80Q70 61 86 61Q105 22 145 16Q156 17 146 26L151 50Q173 49 198 55Q208 59 197 67Q176 75 143 73Q98 70 57 86Q48 89 49 80Z", LILAC)
        + star(117, 43, 8) + path("M83 66q34-14 70-12", stroke=BERRY, stroke_width=5),
        "paws": paw(98, 182, 10) + paw(155, 155, -38),
        "prop": prop(path("M-13 23l18-31", stroke=INK) + star(7, -11, 10), 170, 165, .9)}),
    ("campus", "校园速记员", "书包 · 抄笔记", PEACH, "wink", {
        "decoration": star(217, 98, 9, LEMON)+star(43, 157, 8, SKY),
        "clothes": path("M91 155q-21-6-22 9l2 28q4 12 24 8l74-2q15-2 16-17v-11q-2-15-23-16Z", PEACH)
         + path("M100 150h51l10 48q-33 10-69 0Z", WHITE)
         + path("M114 153l14 11 14-11m-14 11-8 13 8 7 8-7Z", BERRY, stroke_width=2.4),
        "hat": path("M178 60q9-10 17-9q7 1 4 7l-7 7q-7 4-14-5Z", SKY, stroke_width=3)
        + path("M160 66q8-9 15-6m-4 11 10-3", stroke=PEACH, stroke_width=4.2),
        "paws": paw(93, 177, 33) + paw(161, 170, -30),
        "prop": prop(path("M-27-15q16-6 27 6q12-12 27-6v32q-14-6-27 5q-13-11-27-5Z", LEMON)
                     + path("M0-9v28m-20-21 11 3m19-1 11-3", stroke_width=2.5)
                     + path("M18-8l13-16 4 4L22-4Z", APPLE, stroke_width=2), 129, 180, .83)}),
    ("lantern", "元宝灯会喵", "锦袄 · 提灯", LEMON, "joy", {
        "decoration": star(215, 127, 10, PEACH)+star(206, 91, 7, LEMON)+star(51, 159, 7, BERRY),
        "clothes": path("M104 148q24 11 49 0l13 10-10 12 6 26q-28 14-66 1l4-27-10-9Z", PEACH)
        + path("M126 159v43m0-32h17m-17 11h17m-17 11h15", stroke=INK, stroke_width=2.7)
        + path("M107 165h44", stroke=LEMON, stroke_width=3),
        "hat": path("M81 66q0-33 45-39q40 2 48 37q-52-16-93 2Z", BERRY)
        + path("M81 65q40-16 93-2l-4 11q-39-13-83 1Z", PEACH)
        + prop(ingot(), 127, 46, .45),
        "paws": paw(90, 181, 20) + paw(175, 158, -38),
        "prop": prop(path("M-13-10q0-13 13-13q13 0 13 13", stroke_width=2.7)
                     + ellipse(0, 2, 20, 15, BERRY)
                     + path("M-8-11q-8 12 0 24m16-24q8 12 0 24m-11 5h6v8h-6Z", LEMON, stroke_width=2.4)
                     + path("M-10-13h20m-24 27h28", stroke_width=2.8), 193, 177, .86)}),
]

# Glyphs share optical weight at a 24 px UI slot and preserve distinct silhouettes.
ICONS = [
 ("entry", "快速记账", path("M8 4h15q4 0 4 4v19l-4-2-3 2-4-2-4 2-4-3Z", WHITE)+path("M13 10h8m-8 5h5m4 2 6-7 3 3-6 7-4 1Z", LEMON)),
 ("budget", "分类预算", path("M5 9q0-4 4-4h17q4 0 4 4v17q0 4-4 4H9q-4 0-4-4Z", LILAC)+path("M11 23v-6m6 6V12m6 11v-9")),
 ("savings", "愿望攒钱", path("M6 16q0-5 5-6l2-5h8l2 5q5 1 5 6v10q0 4-4 4H10q-4 0-4-4Z", SKY)+path("M13 10h10m-17 9q11 4 22 0")+star(17,20,5)),
 ("calendar", "消费日历", path("M6 8q0-2 3-2h17q3 0 3 3v18q0 3-3 3H9q-3 0-3-3Z", WHITE)+path("M6 13h23m-17-9v5m11-5v5")+path("M13 18h4v4h-4Z", BERRY)+path("M22 19h2m-11 7h2m7 0h2")),
 ("split", "AA 分摊", path("M5 13q0-3 4-3h6v15H9q-4 0-4-3Zm15-3h6q4 0 4 3v9q0 3-4 3h-6Z", APPLE)+path("M10 16v4m15-4v4m-7-16v3m0 21v3")),
 ("report", "月度报告", path("M8 5h15l5 5v17q0 4-3 4H9q-3 0-3-4V9q0-4 2-4Z", WHITE)+path("M22 5v6h6m-17 12 5-5 4 2 4-5", stroke="#6950AF", stroke_width=2.1)+path("M11 26h13")),
 ("favorite", "收藏", path("M27 7q-6-4-10 3q-4-7-10-3q-6 4 0 11l10 10 10-10q6-7 0-11Z", BERRY)+path("M9 11q-2 2 0 4", stroke=WHITE)),
 ("reminder", "提醒", path("M10 14q0-8 7-8t7 8v6l4 5H6l4-5Z", LEMON)+path("M14 28q3 5 6 0m-3-24v2M5 9l-2 3m26-3 2 3")),
 ("wardrobe", "衣帽间", path("M17 14q-4-4 0-6q4-2 4 2m-4 4L4 23q-2 2 1 3h25q3-1 1-3Z", LILAC)+path("M11 22h13", stroke=WHITE)),
 ("home", "猫咪小屋", path("M7 16l10-8 11 8v12q0 2-2 2H9q-2 0-2-2Z", SKY)+path("M4 18 17 6 31 18M14 30V21q3-4 7 0v9", fill=WHITE)),
 ("checkin", "签到", path("M8 25h19v5H8Zm3-1q0-5 4-7l-2-6q-1-5 4-6q6 0 5 6l-2 6q4 3 4 7Z", PEACH)+path("M9 27h17")),
 ("wallet", "账户", path("M5 12q0-4 3-5l19-2v7M5 13q0-3 3-3h19q4 0 4 4v12q0 3-4 3H9q-4 0-4-4Z", WHITE)+path("M31 17h-8q-4 0-4 4t4 4h8Z", APPLE)+path("M24 21h1")),
]
DIRECTIONS = [
 ("mochi", "A · 圆团", "圆额、短耳、点眼，缩成头像仍能保留轮廓。", LEMON, "soft"),
 ("toast", "B · 软方", "平缓额线、宽耳、眨眼，让短动作更有辨识度。", LILAC, "wink"),
 ("cloud", "C · 云脸", "双颊外凸、额上小翘毛，微笑时轮廓更有起伏。", SKY, "joy"),
]


def build():
    for folder in ("ip", "outfits", "icons"):
        (ROOT / folder).mkdir(exist_ok=True)
    for id, _, _, _, mood in DIRECTIONS:
        (ROOT / "ip" / (id + ".svg")).write_text(kitten(id, mood, {"prop": prop(ingot(), 128, 176, .66)}))
    for id, _, _, _, mood, outfit in OUTFITS:
        (ROOT / "outfits" / (id + ".svg")).write_text(kitten(mood=mood, outfit=outfit))
    for id, _, glyph in ICONS:
        (ROOT / "icons" / (id + ".svg")).write_text(svg(glyph, 36, 2.05))
    data = {
        "directions": [entry[:4] for entry in DIRECTIONS],
        "outfits": [entry[:4] for entry in OUTFITS],
        "icons": [entry[:2] for entry in ICONS],
        "palette": PALETTE,
    }
    (ROOT / "specimens.json").write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    build()
