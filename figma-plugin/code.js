/* 招财喵 · 原型导入 Figma —— 主线程
   把 UI 量好的节点清单重建成 Figma 原生图层：Frame / Rectangle / Text / Image / SVG */
figma.showUI(__html__, { width: 320, height: 150 });

const PALETTE = {
  '#FBF1DC': '手账米黄', '#FFFDF8': '纸面白', '#E2482E': '朱红', '#B93220': '深朱红',
  '#F6B93B': '元宝金', '#2E1B12': '褐墨', '#6C6BD9': '蓝紫', '#6FBF8F': '薄荷',
  '#F28AAE': '粉', '#5BB8A6': '青', '#FBE7B8': '浅金', '#FFF6E6': '取景框米'
};
const W = 402, H = 874;

const hexOf = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
const solid = c => ({ type: 'SOLID', color: { r: c.r / 255, g: c.g / 255, b: c.b / 255 }, visible: true });
const hexSolid = h => { const n = parseInt(h.slice(1), 16); return solid({ r: n >> 16, g: (n >> 8) & 255, b: n & 255 }); };
const hexRgb = h => { const n = parseInt(h.slice(1), 16); return { r: n >> 16, g: (n >> 8) & 255, b: n & 255, a: 1 }; };

async function mkText(str, size, weight, hex, align) {
  let fn = await font('Inter', weight);
  if (!fn) { try { await figma.loadFontAsync({ family: 'Inter', style: 'Regular' }); fn = { family: 'Inter', style: 'Regular' }; } catch (e) {} }
  if (!fn) return null;
  const t = figma.createText();
  t.fontName = fn; t.characters = str; t.fontSize = size;
  t.lineHeight = { value: size * 1.3, unit: 'PIXELS' };
  t.fills = [solid(hexRgb(hex))]; t.textAlignHorizontal = align || 'CENTER'; t.textAutoResize = 'HEIGHT';
  return t;
}
async function addText(parent, str, size, weight, hex, align) { const t = await mkText(str, size, weight, hex, align); if (t) parent.appendChild(t); return t; }
function mkRect(w, h, hex, radius) {
  const r = figma.createRectangle(); r.resize(w, h);
  const rad = radius == null ? 12 : radius;
  r.topLeftRadius = rad; r.topRightRadius = rad; r.bottomRightRadius = rad; r.bottomLeftRadius = rad;
  if (hex) r.fills = [solid(hexRgb(hex))];
  return r;
}
function mkBox(w, h, hex, radius) {
  const f = figma.createFrame(); f.resize(w, h);
  const rad = radius == null ? 12 : radius;
  f.topLeftRadius = rad; f.topRightRadius = rad; f.bottomRightRadius = rad; f.bottomLeftRadius = rad;
  if (hex) f.fills = [solid(hexRgb(hex))]; else f.fills = [];
  return f;
}
function mkSvg(path, w, h, hex) {  let n; try { n = figma.createNodeFromSvg(`<svg viewBox="0 0 256 256" fill="${hex}">${path}</svg>`); } catch (e) { return null; }
  n.resize(w, h); return n;
}
const IC = {
  bookmark: 'M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z',
  check: 'M216,72.89,109.37,179.51,39.64,109.78l11.31-11.31,58.42,58.42,95.72-95.72Z',
  home: 'M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z',
  back: 'M200,120H76.77l52.62-52.63a8,8,0,0,0-11.31-11.31L45.72,119.76a8,8,0,0,0,0,11.31l72.36,72.36a8,8,0,1,0,11.31-11.31L76.77,136H200a8,8,0,0,0,0-16Z',
  plus: 'M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z',
  camera: 'M88,32H168a24,24,0,0,1,24,24V64h16a24,24,0,0,1,24,24V192a24,24,0,0,1-24,24H64a24,24,0,0,1-24-24V88A24,24,0,0,1,64,64H88ZM128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Z',
  search: 'M224.5,199.5l-43.7-43.7a72,72,0,1,0-11.3,11.3l43.7,43.7a8,8,0,0,0,11.3-11.3ZM72,128a40,40,0,1,1,40,40A40,40,0,0,1,72,128Z',
  chev: 'M179.3,112.7a8,8,0,0,1,0,10.6l-56,56a8,8,0,1,1-11.3-11.3L162.3,128l-50.3-50.3a8,8,0,0,1,11.3-11.3Z',
  flame: 'M128,16A8,8,0,0,0,118,24c0,26.7-16.4,40.6-29.2,54.4C75.2,93.4,64,109.6,64,128a64,64,0,0,0,128,0c0-18.4-11.2-34.6-24.8-49.6C154.9,65.6,138.5,51.7,138.5,24A8,8,0,0,0,128,16ZM128,176a32,32,0,0,1-32-32c0-16,10.7-24.4,19.5-33.3,6.6-6.6,12.5-13.2,15.9-21.7,3.4,8.5,9.3,15.1,15.9,21.7C149.3,119.6,160,128,160,144A32,32,0,0,1,128,176Z',
  wallet: 'M216,64H64a16,16,0,0,0-16,16V192a24,24,0,0,0,24,24H192a24,24,0,0,0,24-24V80A16,16,0,0,0,216,64ZM80,104a12,12,0,1,1,12-12A12,12,0,0,1,80,104Zm120,56a12,12,0,1,1,12-12A12,12,0,0,1,200,160Z'
};

const styleCache = {};
function paintStyle(c) {
  if (c.a < 0.99) return null;
  const hx = hexOf(c); if (!PALETTE[hx]) return null;
  if (styleCache[hx]) return styleCache[hx];
  const name = '招财喵/' + PALETTE[hx];
  let st = figma.getLocalPaintStyles().find(s => s.name === name);
  if (!st) { st = figma.createPaintStyle(); st.name = name; st.paints = [hexSolid(hx)]; }
  styleCache[hx] = st; return st;
}

const fontCache = {};
async function font(family, weight) {
  const key = family + '|' + weight; if (fontCache[key]) return fontCache[key];
  const nu = weight >= 800 ? 'ExtraBold' : weight >= 700 ? 'Bold' : weight >= 600 ? 'SemiBold' : weight >= 500 ? 'Medium' : 'Regular';
  const inr = weight >= 700 ? 'Bold' : weight >= 600 ? 'Semi Bold' : weight >= 500 ? 'Medium' : 'Regular';
  const cands = family === 'Nunito'
    ? [['Nunito', nu], ['Nunito', 'Bold'], ['Inter', inr]]
    : [[family, inr], ['Inter', inr], ['Inter', 'Regular']];
  for (const [f, s] of cands) {
    try { const fn = { family: f, style: s }; await figma.loadFontAsync(fn); fontCache[key] = fn; return fn; } catch (e) {}
  }
  return null;
}

function gradientPaint(g) {
  const a = g.angle * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a);
  const phi = Math.atan2(dy, dx), c = Math.cos(phi), s = Math.sin(phi);
  return {
    type: 'GRADIENT_LINEAR',
    gradientTransform: [[c, s, 0.5 - (c * 0.5 + s * 0.5)], [-s, c, 0.5 - (-s * 0.5 + c * 0.5)]],
    gradientStops: g.colors.map((col, i) => ({ position: g.colors.length === 1 ? 0 : i / (g.colors.length - 1),
      color: { r: col.r / 255, g: col.g / 255, b: col.b / 255, a: col.a } }))
  };
}

function b64ToU8(b) {
  const tbl = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'; const out = []; let buf = 0, bits = 0;
  for (const ch of b) { if (ch === '=') break; const v = tbl.indexOf(ch); if (v < 0) continue; buf = (buf << 6) | v; bits += 6; if (bits >= 8) { bits -= 8; out.push((buf >> bits) & 255); } }
  return new Uint8Array(out);
}

async function makeNode(n, imgs) {
  let node;
  if (n.t === 'rect') {
    node = figma.createRectangle(); node.name = n.name || '形状'; node.resize(n.w, n.h);
    node.topLeftRadius = Math.min(n.radius[0], n.h / 2); node.topRightRadius = Math.min(n.radius[1], n.h / 2);
    node.bottomRightRadius = Math.min(n.radius[2], n.h / 2); node.bottomLeftRadius = Math.min(n.radius[3], n.h / 2);
    if (n.gradient) node.fills = [gradientPaint(n.gradient)];
    else if (n.bg) { const st = paintStyle(n.bg); if (st) node.fillStyleId = st.id; else node.fills = [solid(n.bg)]; }
    else node.fills = [];
    const sk = Object.keys(n.stroke || {});
    if (sk.length) {
      node.strokes = [solid(n.stroke[sk[0]].c)]; node.strokeAlign = 'INSIDE';
      node.strokeTopWeight = n.stroke.top ? n.stroke.top.w : 0; node.strokeRightWeight = n.stroke.right ? n.stroke.right.w : 0;
      node.strokeBottomWeight = n.stroke.bottom ? n.stroke.bottom.w : 0; node.strokeLeftWeight = n.stroke.left ? n.stroke.left.w : 0;
    }
    if (n.effect) node.effects = [{ type: 'DROP_SHADOW', color: { r: n.effect.c.r / 255, g: n.effect.c.g / 255, b: n.effect.c.b / 255, a: n.effect.c.a },
      offset: { x: n.effect.x, y: n.effect.y }, radius: n.effect.blur, spread: 0, visible: true, blendMode: 'NORMAL' }];
  } else if (n.t === 'text') {
    const fn = await font(n.family, n.weight); if (!fn) return null;
    node = figma.createText(); node.fontName = fn; node.characters = n.text; node.name = n.text.slice(0, 12);
    node.fontSize = n.size; node.lineHeight = { value: n.lh, unit: 'PIXELS' }; node.letterSpacing = { value: n.ls, unit: 'PIXELS' };
    node.textAlignHorizontal = n.align === 'center' ? 'CENTER' : n.align === 'right' ? 'RIGHT' : 'LEFT';
    node.textAlignVertical = 'TOP'; node.textAutoResize = 'NONE'; node.resize(n.w, n.h);
    const st = paintStyle(n.col); if (st) node.fillStyleId = st.id; else node.fills = [solid(n.col)];
  } else if (n.t === 'img') {
    node = figma.createRectangle(); node.name = n.name || '图片'; node.resize(n.w, n.h);
    node.topLeftRadius = Math.min(n.radius[0], n.h / 2); node.topRightRadius = Math.min(n.radius[1], n.h / 2);
    node.bottomRightRadius = Math.min(n.radius[2], n.h / 2); node.bottomLeftRadius = Math.min(n.radius[3], n.h / 2);
    const im = imgs[n.src];
    node.fills = im ? [{ type: 'IMAGE', scaleMode: 'FILL', imageHash: im.hash }] : [hexSolid('#FBE7B8')];
  } else if (n.t === 'svg') {
    try { node = figma.createNodeFromSvg(n.html); } catch (e) { return null; }
    node.name = n.name || '图标'; node.resize(Math.max(1, n.w), Math.max(1, n.h));
  }
  if (node && n.o < 0.999) node.opacity = n.o;
  return node;
}

/* 组件库：6 类可复用交互组件，各带状态变体 */
async function buildLibrary(page) {
  const lib = figma.createFrame(); lib.name = '组件库'; lib.resize(400, 2100);
  lib.x = 0; lib.y = H + 120; lib.fills = [hexSolid('#FBF1DC')]; page.appendChild(lib);
  const title = await addText(lib, '组件库 · 招财喵', 22, 800, '#2E1B12', 'LEFT'); if (title) { title.x = 16; title.y = 18; }

  const DIM = '#6B5548', FAINT = '#9B8B7E', LINE = '#EBDFC8', SURF = '#FFFDF8', CANVAS = '#FBF1DC',
        CREAM = '#FBE7B8', WORLD = '#E2482E', MINT = '#5DA078', PINK = '#F28AAE', BLUE = '#6C6BD9', GOLD = '#F6B93B';
  const DEFS = [
    { name: '分类胶囊 Chip', w: 108, h: 38, variants: ['默认', '选中'],
      build: async (c, v) => {
        const sel = v === '选中'; c.layoutMode = 'HORIZONTAL';
        c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER';
        c.fills = [solid(hexRgb(sel ? WORLD : SURF))];
        if (!sel) { c.strokes = [solid(hexRgb(LINE))]; c.strokeAlign = 'INSIDE'; c.strokeWeight = 1; }
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 19;
        await addText(c, '餐饮外卖', 13, 700, sel ? '#FFF6E6' : '#2E1B12');
      } },
    { name: '主按钮 Button', w: 168, h: 52, variants: ['默认', '已完成'],
      build: async (c, v) => {
        const done = v === '已完成'; c.layoutMode = 'HORIZONTAL'; c.itemSpacing = 8;
        c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER';
        c.fills = [solid(hexRgb(done ? '#E2F3EA' : WORLD))];
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 12;
        if (done) { const ic = mkSvg(IC.check, 20, 20, MINT); if (ic) c.appendChild(ic); }
        await addText(c, done ? '已打卡' : '保存账单', 15, 800, done ? MINT : '#FFF6E6');
      } },
    { name: '收藏 Bookmark', w: 52, h: 52, variants: ['未收藏', '已收藏'],
      build: (c, v) => {
        const on = v === '已收藏'; c.layoutMode = 'HORIZONTAL';
        c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER';
        c.fills = [solid(hexRgb(on ? CREAM : SURF))];
        if (!on) { c.strokes = [solid(hexRgb(LINE))]; c.strokeAlign = 'INSIDE'; c.strokeWeight = 1; }
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 14;
        const ic = mkSvg(IC.bookmark, 24, 24, on ? WORLD : FAINT); if (ic) c.appendChild(ic);
      } },
    { name: '开关 Switch', w: 46, h: 28, variants: ['关', '开'],
      build: (c, v) => {
        const on = v === '开'; c.fills = [solid(hexRgb(on ? MINT : '#E8DCC4'))];
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 14;
        const knob = mkRect(22, 22, SURF, 11); knob.x = on ? 21 : 3; knob.y = 3; c.appendChild(knob);
      } },
    { name: '底部 Tab 项', w: 64, h: 64, variants: ['未选中', '选中'],
      build: async (c, v) => {
        const on = v === '选中'; c.layoutMode = 'VERTICAL'; c.itemSpacing = 4;
        c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER';
        const ic = mkSvg(IC.home, 22, 22, on ? WORLD : FAINT); if (ic) c.appendChild(ic);
        await addText(c, '账单', 12, 700, on ? WORLD : FAINT);
      } },
    { name: '封面选择框 Cover', w: 84, h: 84, variants: ['未选', '已选'],
      build: (c, v) => {
        const on = v === '已选'; const r = mkRect(84, 84, CREAM, 12);
        if (on) { r.strokes = [solid(hexRgb(WORLD))]; r.strokeAlign = 'INSIDE'; r.strokeWeight = 2; }
        c.appendChild(r);
      } },
    { name: '图标按钮（返回/拍照）', w: 38, h: 38, variants: ['白底', '虚线描边'],
      build: (c, v) => {
        const dash = v === '虚线描边'; c.layoutMode = 'HORIZONTAL';
        c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER';
        c.fills = [solid(hexRgb(SURF))];
        if (dash) { c.strokes = [solid(hexRgb(LINE))]; c.strokeAlign = 'INSIDE'; c.strokeWeight = 1; }
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 14;
        const ic = mkSvg(dash ? IC.camera : IC.back, 20, 20, dash ? DIM : '#2E1B12'); if (ic) c.appendChild(ic);
      } },
    { name: '悬浮 FAB（记一笔）', w: 140, h: 54, variants: ['默认'],
      build: async (c) => {
        c.layoutMode = 'HORIZONTAL'; c.itemSpacing = 8;
        c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER';
        c.fills = [solid(hexRgb(GOLD))];
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 27;
        const ic = mkSvg(IC.plus, 20, 20, '#2E1B12'); if (ic) c.appendChild(ic);
        await addText(c, '记一笔', 15, 800, '#2E1B12');
      } },
    { name: '流水行 Row', w: 362, h: 66, variants: ['支出', '收入'],
      build: async (c, v) => {
        const plus = v === '收入'; c.layoutMode = 'HORIZONTAL'; c.itemSpacing = 12;
        c.paddingLeft = 0; c.paddingRight = 0; c.paddingTop = 12; c.paddingBottom = 12;
        c.counterAxisAlignItems = 'CENTER';
        const ib = mkBox(42, 42, plus ? '#E2F3EA' : CREAM, 15);
        ib.layoutMode = 'HORIZONTAL'; ib.primaryAxisAlignItems = 'CENTER'; ib.counterAxisAlignItems = 'CENTER';
        const iic = mkSvg(IC.wallet, 22, 22, plus ? MINT : WORLD);
        if (iic) ib.appendChild(iic);
        c.appendChild(ib);
        const meta = figma.createFrame(); meta.layoutMode = 'VERTICAL'; meta.itemSpacing = 2; meta.fills = [];
        await addText(meta, '食堂午餐', 15, 700, '#2E1B12', 'LEFT');
        await addText(meta, '11/29 12:20', 12, 600, DIM, 'LEFT');
        c.appendChild(meta);
        const end = figma.createFrame(); end.layoutMode = 'VERTICAL'; end.itemSpacing = 2; end.fills = [];
        end.counterAxisAlignItems = 'RIGHT'; end.layoutAlign = 'MAX';
        await addText(end, plus ? '+¥20.00' : '-12.50', 15, 800, plus ? MINT : '#2E1B12', 'RIGHT');
        c.appendChild(end);
      } },
    { name: '信息卡片 Card', w: 362, h: 120, variants: ['容器'],
      build: async (c) => {
        c.fills = [solid(hexRgb(SURF))];
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 20;
        c.paddingLeft = 18; c.paddingRight = 18; c.paddingTop = 18; c.paddingBottom = 18;
        await addText(c, '卡片标题', 18, 800, '#2E1B12', 'LEFT');
      } },
    { name: '目标卡 Goal', w: 362, h: 262, variants: ['进行中', '已完成'],
      build: async (c, v) => {
        const done = v === '已完成'; c.fills = [solid(hexRgb(SURF))];
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 20;
        const cover = mkRect(362, 150, CREAM, 20); c.appendChild(cover);
        const body = figma.createFrame(); body.layoutMode = 'VERTICAL'; body.itemSpacing = 12;
        body.paddingLeft = 18; body.paddingRight = 18; body.paddingTop = 16; body.paddingBottom = 18;
        body.fills = []; body.y = 150;
        const top = figma.createFrame(); top.layoutMode = 'HORIZONTAL'; top.fills = [];
        await addText(top, '换电脑', 17, 800, '#2E1B12', 'LEFT');
        const amt = figma.createFrame(); amt.layoutMode = 'HORIZONTAL'; amt.fills = []; amt.layoutAlign = 'MAX';
        await addText(amt, '已存 ¥1,200 / ¥3,000', 13, 700, DIM, 'RIGHT');
        top.appendChild(amt); body.appendChild(top);
        const track = mkBox(326, 10, CANVAS, 5); const fill = mkRect(160, 10, done ? MINT : WORLD, 5);
        fill.x = 0; fill.y = 0; track.appendChild(fill); body.appendChild(track);
        const btn = mkBox(326, 46, done ? '#6FBF8F' : WORLD, 23);
        btn.layoutMode = 'HORIZONTAL'; btn.primaryAxisAlignItems = 'CENTER'; btn.counterAxisAlignItems = 'CENTER';
        await addText(btn, done ? '已完成' : '今日打卡', 15, 800, done ? '#103A26' : '#FFF6E6');
        body.appendChild(btn); c.appendChild(body);
      } },
    { name: '攻略卡 Guide', w: 362, h: 186, variants: ['未收藏', '已收藏'],
      build: async (c, v) => {
        const on = v === '已收藏'; c.fills = [solid(hexRgb(SURF))];
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 20;
        const cover = mkRect(362, 132, CREAM, 20); c.appendChild(cover);
        const body = figma.createFrame(); body.layoutMode = 'HORIZONTAL'; body.itemSpacing = 12;
        body.paddingLeft = 16; body.paddingRight = 16; body.paddingTop = 14; body.paddingBottom = 16; body.fills = [];
        body.y = 132;
        const txt = figma.createFrame(); txt.layoutMode = 'VERTICAL'; txt.itemSpacing = 4; txt.fills = [];
        await addText(txt, '网购比价避坑指南', 15, 800, '#2E1B12', 'LEFT');
        await addText(txt, '网购 · 比价', 12, 600, DIM, 'LEFT');
        body.appendChild(txt);
        const bm = mkBox(38, 38, CANVAS, 13); bm.layoutMode = 'HORIZONTAL';
        bm.primaryAxisAlignItems = 'CENTER'; bm.counterAxisAlignItems = 'CENTER';
        bm.layoutAlign = 'MAX';
        const ic = mkSvg(IC.bookmark, 20, 20, on ? WORLD : FAINT); if (ic) bm.appendChild(ic);
        body.appendChild(bm); c.appendChild(body);
      } },
    { name: '成就徽章 Badge', w: 108, h: 112, variants: ['已解锁', '已锁定'],
      build: async (c, v) => {
        const lock = v === '已锁定'; c.layoutMode = 'VERTICAL'; c.itemSpacing = 8;
        c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER';
        c.fills = [solid(hexRgb(SURF))]; c.opacity = lock ? 0.45 : 1;
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 20;
        const face = mkBox(42, 42, lock ? CANVAS : CREAM, 21);
        face.layoutMode = 'HORIZONTAL'; face.primaryAxisAlignItems = 'CENTER'; face.counterAxisAlignItems = 'CENTER';
        const ic = mkSvg(lock ? IC.plus : IC.flame, 22, 22, lock ? FAINT : WORLD); if (ic) face.appendChild(ic);
        c.appendChild(face);
        await addText(c, lock ? '攒钱达人' : '连续 7 天', 12, 700, '#2E1B12');
        await addText(c, lock ? '存满 ¥3,000' : '打卡一周', 10.5, 600, DIM);
      } },
    { name: '统计小块 Stat', w: 110, h: 64, variants: ['默认'],
      build: async (c) => {
        c.layoutMode = 'VERTICAL'; c.itemSpacing = 2;
        c.paddingLeft = 12; c.paddingRight = 12; c.paddingTop = 10; c.paddingBottom = 10;
        c.fills = [solid(hexRgb(CANVAS))];
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 12;
        await addText(c, '今日支出', 12, 700, DIM, 'LEFT');
        await addText(c, '¥22.40', 17, 800, WORLD, 'LEFT');
      } },
    { name: '备注输入框 Memo', w: 362, h: 48, variants: ['默认'],
      build: async (c) => {
        c.layoutMode = 'HORIZONTAL'; c.itemSpacing = 10; c.counterAxisAlignItems = 'CENTER';
        c.paddingLeft = 15; c.paddingRight = 15;
        c.fills = [solid(hexRgb(SURF))];
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 12;
        await addText(c, '写点备注…', 14.5, 600, FAINT, 'LEFT');
      } },
    { name: '菜单行 Menu', w: 362, h: 60, variants: ['带开关', '带箭头'],
      build: async (c, v) => {
        const arrow = v === '带箭头'; c.layoutMode = 'HORIZONTAL'; c.itemSpacing = 12;
        c.counterAxisAlignItems = 'CENTER';
        const mt = figma.createFrame(); mt.layoutMode = 'VERTICAL'; mt.itemSpacing = 2; mt.fills = [];
        await addText(mt, '记账提醒', 15, 700, '#2E1B12', 'LEFT');
        await addText(mt, '每晚 9 点提醒记一笔', 12, 600, DIM, 'LEFT');
        c.appendChild(mt);
        const right = figma.createFrame(); right.layoutMode = 'HORIZONTAL'; right.fills = []; right.layoutAlign = 'MAX';
        right.primaryAxisAlignItems = 'CENTER'; right.counterAxisAlignItems = 'CENTER';
        if (arrow) { const ic = mkSvg(IC.chev, 20, 20, FAINT); if (ic) right.appendChild(ic); }
        else { const sw = mkBox(46, 28, MINT, 14); const knob = mkRect(22, 22, SURF, 11); knob.x = 21; knob.y = 3; sw.appendChild(knob); right.appendChild(sw); }
        c.appendChild(right);
      } },
    { name: '进度条 Progress', w: 300, h: 10, variants: ['低进度', '高进度'],
      build: (c, v) => {
        const high = v === '高进度'; c.fills = [solid(hexRgb(CANVAS))];
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 5;
        const fill = mkRect(high ? 255 : 120, 10, high ? MINT : WORLD, 5); c.appendChild(fill);
      } },
    { name: '头像 Avatar', w: 38, h: 38, variants: ['默认'],
      build: async (c) => {
        c.layoutMode = 'HORIZONTAL'; c.primaryAxisAlignItems = 'CENTER'; c.counterAxisAlignItems = 'CENTER';
        c.fills = [solid(hexRgb(CREAM))]; c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 19;
        await addText(c, '林', 15, 800, WORLD);
      } },
    { name: '搜索框 Search', w: 362, h: 48, variants: ['默认'],
      build: async (c) => {
        c.layoutMode = 'HORIZONTAL'; c.itemSpacing = 10; c.counterAxisAlignItems = 'CENTER';
        c.paddingLeft = 16; c.paddingRight = 16;
        c.fills = [solid(hexRgb(SURF))];
        c.topLeftRadius = c.topRightRadius = c.bottomRightRadius = c.bottomLeftRadius = 24;
        const ic = mkSvg(IC.search, 19, 19, DIM); if (ic) c.appendChild(ic);
        await addText(c, '搜攻略、搜账单…', 14.5, 600, DIM, 'LEFT');
      } }
  ];

  let y = 64;
  for (const g of DEFS) {
    const lab = await addText(lib, g.name, 14, 800, '#2E1B12', 'LEFT'); if (lab) { lab.x = 16; lab.y = y; }
    const comps = [];
    for (const v of g.variants) {
      const c = figma.createComponent(); c.name = `状态=${v}`; c.resize(g.w, g.h);
      try { await g.build(c, v); }
      catch (e) { const fb = mkRect(g.w, g.h, '#FBE7B8', 12); c.appendChild(fb); }
      comps.push(c);
    }
    let set;
    try { set = figma.combineAsVariants(comps, lib); } catch (e) { comps.forEach(c => lib.appendChild(c)); set = comps[0]; }
    set.name = g.name; set.x = 16; set.y = y + 28;
    try { set.addComponentProperty('状态', 'VARIANT', g.variants[0], g.variants); } catch (e) {}
    figma.ui.postMessage({ type: 'progress', text: `组件 ${g.name} 已生成` });
    y += 28 + g.h + 30;
  }
  lib.resize(Math.max(400,...lib.children.map(c=>c.x+c.width+16)),Math.max(2100,y+32));
  return DEFS.length;
}

async function build(msg) {
  const page = figma.currentPage;
  const imgs = {};
  for (const [src, b64] of Object.entries(msg.images || {})) { try { imgs[src] = figma.createImage(b64ToU8(b64)); } catch (e) {} }
  const frames = [];
  const built = [];
  for (let i = 0; i < msg.states.length; i++) {
    const st = msg.states[i];
    const fr = figma.createFrame(); fr.name = st.label; fr.resize(W, H); fr.x = i * (W + 80); fr.y = 0;
    fr.clipsContent = true; fr.fills = [hexSolid('#FBF1DC')]; page.appendChild(fr); frames.push(fr);
    for (const n of st.nodes) { const node = await makeNode(n, imgs); if (node) { fr.appendChild(node); node.x = n.x; node.y = n.y; built.push({ fr, node, n }); } }
    figma.ui.postMessage({ type: 'progress', text: `${st.label} 已生成（${fr.children.length} 层）` });
    await new Promise(r => setTimeout(r, 0));
  }

  /* 原型连线：按热点名把点击反应写到代表图层上 */
  const byLabel = Object.fromEntries(frames.map(f => [f.name, f]));
  const easeOut = { type: 'EASE_OUT' };
  const transSmart = { type: 'SMART_ANIMATE', duration: 0.3, easing: easeOut };
  const transBack = { type: 'SLIDE', duration: 0.25, easing: easeOut, direction: 'RIGHT' };
  const groups = new Map();
  for (const b of built) {
    if (!b.n.act) continue;
    const key = b.fr.id + '|' + (b.n.name || '');
    if (!groups.has(key)) groups.set(key, { fr: b.fr, act: b.n.act, items: [] });
    groups.get(key).items.push(b);
  }
  let wired = 0;
  for (const g of groups.values()) {
    if (!g.act) continue;
    let rep = g.items[0].node; let repArea = -1;
    for (const it of g.items) {
      const area = it.node.width * it.node.height;
      const score = area + (it.n.t === 'rect' ? 1e6 : 0);
      if (score > repArea) { repArea = score; rep = it.node; }
    }
    let action;
    if (g.act.nav) {
      const dest = byLabel[g.act.nav];
      if (!dest) continue;
      action = { type: 'NAVIGATE', destinationId: dest.id, transition: transSmart };
    } else if (g.act.back) {
      action = { type: 'BACK' };
    } else continue;
    const reaction = { trigger: { type: 'ON_CLICK' }, actions: [action] };
    try { await rep.setReactionsAsync([reaction]); wired++; }
    catch (e) { try { rep.reactions = [reaction]; wired++; } catch (e2) {} }
  }

  // Figma drag has no directional trigger; separate edge hotspots avoid ambiguous reactions.
  const tabLabels = ['账单首页','预算页','攒钱页','省钱星球'];
  let swipeCount = 0;
  async function edge(fr, side, action) {
    const hit = figma.createRectangle(); hit.name = '滑动热区 · '+side; hit.resize(18,H-140); hit.fills=[{type:'SOLID',color:{r:0,g:0,b:0},opacity:0.001}]; fr.appendChild(hit); hit.x=side==='左缘'?0:W-18;hit.y=60;
    const reaction={trigger:{type:'ON_DRAG'},actions:[action]};
    try { await hit.setReactionsAsync([reaction]); swipeCount++; } catch(e) { try { hit.reactions=[reaction];swipeCount++; } catch(e2){hit.remove();} }
  }
  for(let i=0;i<tabLabels.length;i++){const fr=byLabel[tabLabels[i]];if(!fr)continue;for(const [j,side,dir] of [[i-1,'左缘','RIGHT'],[i+1,'右缘','LEFT']]){const dest=byLabel[tabLabels[j]];if(dest)await edge(fr,side,{type:'NAVIGATE',destinationId:dest.id,transition:{type:'SLIDE',direction:dir,duration:0.3,easing:easeOut}});}}
  for(const fr of frames)if(!tabLabels.includes(fr.name)&&fr.name!=='记一笔弹层')await edge(fr,'左缘',{type:'BACK'});
  let compCount = 0;
  try { compCount = await buildLibrary(page); } catch (e) { figma.notify('组件库生成部分失败：' + (e && e.message || e), { error: true }); }

  figma.currentPage.selection = [page.children[0]];
  figma.viewport.scrollAndZoomIntoView(page.children);
  figma.notify(`导入完成：${msg.states.length} 屏，点击连线 ${wired} 处，拖动 ${swipeCount} 处，组件库 ${compCount} 组`);
  figma.ui.postMessage({ type: 'done' });
}

figma.ui.onmessage = async msg => {
  if (msg.type === 'build') { try { await build(msg); } catch (e) { figma.notify('导入出错：' + (e && e.message || e), { error: true }); figma.ui.postMessage({ type: 'error', text: String(e && e.message || e) }); } }
};
