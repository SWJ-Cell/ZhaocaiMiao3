const targets = [
  ["splash","53:543","72:2428","ingot","lantern","p33-splash"],
  ["guide1","53:601","72:2504","wave","mochi","p33-pet"],
  ["guide2","53:650","72:2570","receipt","berry","p33-receipt-cat"],
  ["guide4","53:760","72:2688","wizard","night","p33-fitting-stage"],
  ["guide6","53:923","73:896","celebrate","night","p33-trip-scene"],
  ["home","53:987","72:778","ingot","mochi","stack"],
  ["home","53:987","72:830","receipt","mochi","stack"],
  ["house","53:1409","72:2172","sleep","berry","p33-room"],
  ["story-pet","53:1635","73:1113","wave","mochi","p33-meet-scene"],
  ["story-receipt","53:1683","73:1178","receipt","berry","p33-receipt-cat"],
  ["wardrobe-night","53:1789","72:1829","wizard","night","p33-mirror"],
  ["wardrobe-night","53:1789","72:1979","wizard","night","p33-fit-card"],
  ["house-lit","53:2070","72:2296","sleep","berry","p33-room"],
  ["entry","54:608","72:969","ingot","mochi","stack"],
  ["entry","54:608","72:1020","receipt","mochi","stack"],
  ["entry","54:608","72:1152","receipt","mochi","form"],
  ["result","54:783","72:2370","stamp","night","hero"],
  ["goal","54:973","73:1355","save","night","f33-ticket"],
  ["planet","54:1101","73:1445","stamp","leaf","f33-planet-cover"],
  ["calendar","54:1430","72:1216","peek","mochi","stack"],
  ["goalitem","54:1717","73:2045","save","racer","hero"],
  ["fulfilled","54:1802","73:2137","celebrate","night","hero"],
  ["entry-expanded","55:712","73:2734","ingot","mochi","stack"],
  ["entry-expanded","55:712","73:2786","receipt","mochi","stack"],
  ["entry-expanded","55:712","73:2918","receipt","mochi","form"],
  ["entry-income","55:887","73:2974","ingot","mochi","stack"],
  ["entry-income","55:887","73:3026","receipt","mochi","stack"],
  ["entry-income","55:887","73:3158","receipt","mochi","form"],
  ["row-open","55:1062","73:3215","ingot","mochi","stack"],
  ["row-open","55:1062","73:3267","receipt","mochi","stack"],
  ["calendar-prev","55:1213","73:3420","peek","mochi","stack"],
  ["challenge-done","55:1510","73:3721","celebrate","night","hero"],
  ["goal-newborn","55:1565","73:3782","save","night","hero"],
  ["budget-risk","55:1626","73:3833","worry","mochi","stack"],
  ["home-empty","55:1761","73:4014","ingot","mochi","stack"],
  ["home-empty","55:1761","73:4066","receipt","mochi","stack"],
  ["favorite-empty","55:1909","73:4142","peek","mochi","f33-empty"],
  ["form-error","55:1944","73:4180","ingot","mochi","stack"],
  ["form-error","55:1944","73:4232","receipt","mochi","stack"],
  ["form-error","55:1944","73:4363","receipt","mochi","form"],
  ["profile","56:815","73:948","album","berry","p33-passport"],
  ["budget","56:945","72:1366","budget","mochi","stack"],
  ["calendar-post","76:767","76:786","peek","mochi","stack"],
  ["budget-post","76:927","76:936","budget","mochi","stack"],
  ["wardrobe","53:1134","72:1690","wizard","night","p33-fit-card"],
  ["house-try","76:1087","76:1230","wizard","night","p33-room"]
];

const poseData = {
  ingot: ['抱元宝', 72, 28, 269, 290],
  wave: ['挥爪欢迎', 414, 45, 291, 273],
  peek: ['探头趴边', 805, 95, 293, 211],
  receipt: ['举起小票', 1195, 70, 296, 228],
  budget: ['翻预算本', 43, 376, 297, 277],
  worry: ['超支担心', 432, 368, 273, 281],
  save: ['投金币', 796, 371, 299, 289],
  celebrate: ['跳跃庆祝', 1197, 356, 292, 301],
  wizard: ['小魔法师', 33, 690, 307, 309],
  sleep: ['小屋蜷睡', 428, 753, 296, 241],
  stamp: ['签到盖章', 791, 709, 295, 288],
  album: ['翻成长册', 1189, 719, 298, 281]
};
const namespace = 'zhaocai33pages';
const patchTag = 'approvedMascot';

function makePose(parent, key, area, imageHash) {
  const [label, x, y, width, height] = poseData[key];
  const crop = [x - 3, y - 3, width + 6, height + 6];
  const shape = figma.createRectangle();
  parent.appendChild(shape);
  const scale = Math.min(area.width / crop[2], area.height / crop[3]);
  shape.resize(crop[2] * scale, crop[3] * scale);
  shape.x = area.x + (area.width - shape.width) / 2;
  shape.y = area.y + (area.height - shape.height) / 2;
  shape.name = '招财喵 · ' + label;
  shape.setSharedPluginData(namespace, patchTag, key);
  shape.fills = [{
    type: 'IMAGE', scaleMode: 'CROP', imageHash,
    imageTransform: [[crop[2] / 1536, 0, crop[0] / 1536], [0, crop[3] / 1024, crop[1] / 1024]]
  }];
  return shape;
}

async function findTargets(section) {
  const resolved = [];
  const skipped = [];
  for (const [screenKey, screenId, layerId, pose, artName, parentName] of targets) {
    const screen = await figma.getNodeByIdAsync(screenId);
    const layer = await figma.getNodeByIdAsync(layerId);
    if (screen?.parent?.id !== section.id ||
        screen.getSharedPluginData(namespace, 'screen') !== screenKey ||
        layer?.type !== 'FRAME' || layer.name !== artName || layer.parent.name !== parentName) {
      skipped.push(layerId);
      continue;
    }
    let lookup = layer;
    while (lookup && lookup.id !== screenId && lookup.id !== section.id) lookup = lookup.parent;
    if (lookup?.id !== screenId || layer.findOne(node => 'reactions' in node && node.reactions.length)) {
      skipped.push(layerId);
      continue;
    }
    resolved.push({ screenId, layer, pose });
  }
  return { resolved, skipped };
}

async function replaceArtwork(bytes) {
  const section = await figma.getNodeByIdAsync('53:542');
  if (section?.type !== 'SECTION' || section.parent.type !== 'PAGE') {
    throw Error('当前文件中找不到招财喵 3.3 正式分区，请打开原设计文件后运行。');
  }
  const { resolved, skipped } = await findTargets(section);
  if (resolved.length === 0) throw Error('没有找到匹配的角色图层，设计未改动。');
  const image = figma.createImage(bytes);
  const size = await image.getSizeAsync();
  if (size.width !== 1536 || size.height !== 1024) {
    throw Error('请选择随插件提供的 1536 × 1024 透明角色图集，设计未改动。');
  }

  await figma.setCurrentPageAsync(section.parent);
  const laidOut = [];
  const oldLayers = [];
  const previousBoard = section.parent.children.find(node =>
    node.getSharedPluginData(namespace, patchTag) === 'catalogue');
  try {
    const board = figma.createFrame();
    board.name = '3.3 · 招财喵十二姿势';
    board.resize(816, 595);
    board.x = section.x + section.width + 96;
    board.y = section.y;
    board.fills = [{ type: 'SOLID', color: { r: 1, g: .98, b: .96 } }];
    board.setSharedPluginData(namespace, patchTag, 'catalogue');
    laidOut.push(board);
    Object.keys(poseData).forEach((pose, index) => {
      const col = index % 4;
      const row = Math.floor(index / 4);
      makePose(board, pose, { x: 20 + col * 200, y: 18 + row * 193, width: 172, height: 170 }, image.hash);
    });

    for (const { layer, pose } of resolved) {
      const prior = layer.children.filter(child => child.getSharedPluginData(namespace, patchTag));
      const oldArt = layer.children.filter(child => !prior.includes(child));
      const inset = layer.width < 120 ? .045 : .085;
      const replacement = makePose(layer, pose, {
        x: layer.width * inset,
        y: layer.height * inset,
        width: layer.width * (1 - 2 * inset),
        height: layer.height * (1 - 2 * inset)
      }, image.hash);
      laidOut.push(replacement);
      oldLayers.push({ oldArt, prior });
    }
  } catch (error) {
    for (const node of laidOut.reverse()) node.remove();
    throw error;
  }

  for (const { oldArt, prior } of oldLayers) {
    for (const child of oldArt) child.visible = false;
    for (const child of prior) child.remove();
  }
  if (previousBoard) previousBoard.remove();
  const screens = new Set(resolved.map(target => target.screenId)).size;
  return { layers: resolved.length, screens, skipped };
}

figma.showUI(__html__, { width: 360, height: 200 });
figma.ui.onmessage = async message => {
  if (message.type !== 'replace') return;
  try {
    const result = await replaceArtwork(new Uint8Array(message.bytes));
    const skipped = result.skipped.length ? '；跳过 ' + result.skipped.length + ' 个无法验证的图层' : '';
    figma.ui.postMessage({ text: '已更新 ' + result.screens + ' 个画板中的 ' + result.layers + ' 个角色，已建十二姿势图集' + skipped + '。' });
  } catch (error) {
    figma.ui.postMessage({ text: error.message });
  }
};
