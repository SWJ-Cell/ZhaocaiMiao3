const namespace = 'zhaocai33pages';
const frameKey = 'screen';
const buttonLibraryName = '3.3 · 快速记账交互组件';
const buttonInstanceName = '记一笔 · 悬停与按压';

function paint(hex) {
  const [r, g, b] = hex.match(/.{2}/g).map(channel => parseInt(channel, 16) / 255);
  return { type: 'SOLID', color: { r, g, b } };
}

function restoreFinancePanels(section) {
  const shades = ['f2ddfb', 'e9d4f7'];
  for (const screen of section.children.filter(node => node.type === 'FRAME')) {
    const stack = screen.findOne(node => node.type === 'FRAME' && node.name === 'stack');
    const heading = stack?.children.find(node => node.type === 'TEXT' && node.characters === '本月可用');
    if (!heading || stack.children.some(node => node.name === '财务概览 · 芋紫渐变')) continue;
    const card = figma.createRectangle();
    stack.insertChild(0, card);
    card.name = '财务概览 · 芋紫渐变';
    card.resize(364, 160);
    card.x = 19;
    card.y = heading.y - 19;
    card.cornerRadius = 28;
    card.fills = [{
      type: 'GRADIENT_LINEAR', gradientTransform: [[.94, .18, -.07], [-.19, .97, .1]],
      gradientStops: shades.map((hex, position) => ({
        position, color: { ...paint(hex).color, a: 1 }
      }))
    }];
    for (const text of stack.children.filter(node => node.type === 'TEXT' &&
      node.y >= card.y && node.y < card.y + 120)) {
      text.fills = [paint('30153f')];
    }
  }
}

function clickToEntry(entry) {
  return {
    trigger: { type: 'ON_CLICK' },
    actions: [{
      type: 'NODE',
      destinationId: entry.id,
      navigation: 'NAVIGATE',
      preserveScrollPosition: false,
      transition: {
        type: 'MOVE_IN', direction: 'TOP', matchLayers: false, duration: .29,
        easing: { type: 'EASE_OUT' }
      }
    }]
  };
}

function changeVariant(trigger, destination, duration) {
  return {
    trigger: { type: trigger },
    actions: [{
      type: 'NODE',
      destinationId: destination.id,
      navigation: 'CHANGE_TO',
      transition: { type: 'SMART_ANIMATE', duration, easing: { type: 'EASE_OUT' } }
    }]
  };
}

async function buildButton(section, source, entry) {
  const library = figma.createSection();
  library.name = buttonLibraryName;
  library.x = section.x + section.width + 96;
  library.y = section.y;
  library.resizeWithoutConstraints(398, 257);
  library.fills = [paint('fffaf4')];

  let instance;
  try {
    const states = [
      { state: '默认', tint: 'ffe36c', scale: 1, opacity: 1 },
      { state: '悬停', tint: 'ffed98', scale: 1, opacity: 1 },
      { state: '按压', tint: 'ffda4b', scale: .95, opacity: 1 },
      { state: '禁用', tint: 'efe4e8', scale: 1, opacity: .55 }
    ];
    const variants = [];
    for (const [index, style] of states.entries()) {
      const component = figma.createComponent();
      library.appendChild(component);
      component.name = '状态=' + style.state;
      component.resize(source.width, source.height);
      component.x = 30 + (index % 2) * 170;
      component.y = 55 + Math.floor(index / 2) * 81;
      component.fills = [];

      const graphic = source.clone();
      component.appendChild(graphic);
      graphic.name = '票据按钮底面';
      graphic.setSharedPluginData(namespace, 'to', '');
      await graphic.setReactionsAsync([]);
      if (style.scale !== 1) graphic.rescale(style.scale);
      graphic.x = (component.width - graphic.width) / 2;
      graphic.y = (component.height - graphic.height) / 2;
      graphic.fills = [paint(style.tint)];
      graphic.opacity = style.opacity;
      variants.push(component);
    }

    const [rest, hover, pressed] = variants;
    const set = figma.combineAsVariants(variants, library);
    set.name = '按钮 / 快速记账';
    set.description = '悬停变亮，按压缩至 95%，点击滑入账单票据。';
    await rest.setReactionsAsync([
      clickToEntry(entry), changeVariant('ON_HOVER', hover, .16), changeVariant('ON_PRESS', pressed, .13)
    ]);
    await hover.setReactionsAsync([clickToEntry(entry), changeVariant('ON_PRESS', pressed, .13)]);
    await pressed.setReactionsAsync([clickToEntry(entry)]);

    instance = rest.createInstance();
    const parent = source.parent;
    parent.insertChild(parent.children.indexOf(source), instance);
    instance.name = buttonInstanceName;
    instance.x = source.x;
    instance.y = source.y;
    instance.setSharedPluginData(namespace, 'to', 'entry');
    source.remove();
  } catch (error) {
    if (instance && !instance.removed) instance.remove();
    library.remove();
    throw error;
  }
}

async function main() {
  const { selection } = figma.currentPage;
  const selected = selection[0];
  if (!selected || !('getSharedPluginData' in selected)) {
    throw new Error('请在 3.3 正式分区选择「账单」手机画板。');
  }
  let home = selected;
  while (home.type !== 'PAGE' && home.getSharedPluginData(namespace, frameKey) !== 'home') {
    home = home.parent;
  }
  if (home.type !== 'FRAME' || home.parent.type !== 'SECTION') {
    throw new Error('请在 3.3 正式分区选择「账单」手机画板。');
  }
  const section = home.parent;
  restoreFinancePanels(section);
  if (home.findOne(node => node.name === buttonInstanceName)) {
    figma.closePlugin('此画板已使用原生互动组件。');
    return;
  }
  const entry = section.children.find(node => node.getSharedPluginData(namespace, frameKey) === 'entry');
  const source = home.findOne(node => node.type === 'FRAME' && node.name === 'p33-cta' &&
    node.getSharedPluginData(namespace, 'to') === 'entry');
  if (!entry || !source) throw new Error('找不到当前正式分区的快速记账按钮或票据画板。');
  await buildButton(section, source, entry);
  figma.closePlugin('快速记账组件和四个状态已导入。');
}

main().catch(error => figma.closePlugin('导入中断：' + error.message));
