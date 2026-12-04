async function repairWardrobe() {
  const ns = 'zhaocai33pages';
  const section = await figma.getNodeByIdAsync('53:542');
  if (section?.type !== 'SECTION') throw Error('请在招财喵 3.3 原文件中运行');
  await figma.setCurrentPageAsync(section.parent);
  const existing = Object.fromEntries(section.children.filter(n=>n.type==='FRAME')
    .map(n=>[n.getSharedPluginData(ns,'screen'),n]));
  const { guide4, guide5, guide6, wardrobe, house, growth, challenges } = existing;
  if (![guide4,guide5,guide6,wardrobe,house,growth,challenges].every(Boolean)) throw Error('当前页面缺少必要的 3.3 画板');
  const outfits = [
    ['berry','莓果甜点师',0], ['racer','晴空滑板手',0], ['leaf','青苹果园丁',20],
    ['night','星酥见习魔法师',30], ['campus','校园速记员',40], ['lantern','元宝灯会喵',50]
  ];
  const lookKey = 'wardrobeRepairLook';
  const originalWidth = section.width;
  const columnCount = 7;
  let serial = 0;
  let count = 0;
  const clone = (source, key, title) => {
    const slot = serial++;
    if (existing[key]) return existing[key];
    const frame = source.clone();
    section.appendChild(frame);
    frame.name = title;
    frame.x = 32 + (slot % columnCount) * 480;
    frame.y = Math.max(...Object.values(existing).filter(n=>!n.getSharedPluginData(ns,'wardrobeRepairClone')).map(n=>n.y+n.height)) + 100 + Math.floor(slot/columnCount)*930;
    frame.setSharedPluginData(ns,'screen',key);
    frame.setSharedPluginData(ns,'wardrobeRepairClone','yes');
    existing[key] = frame;
    return frame;
  };
  const find = (root, name) => root?.findOne(n=>n.name===name);
  const named = (root, names) => root.findOne(n=>n.type==='INSTANCE'&&names.some(name=>n.name===name||n.name.startsWith(name+' ·')));
  const color = (r,g,b) => ({type:'SOLID',color:{r,g,b}});
  const active = color(.49,.32,.75);
  const text = async (node, label) => {
    if (!node || node.type!=='TEXT') return;
    await figma.loadFontAsync(node.fontName);
    node.characters = label;
    node.name = label;
  };
  const buttonText = (node, label) => {
    if (!node || node.type!=='INSTANCE') return;
    const key = Object.entries(node.componentProperties).find(([,v])=>v.type==='TEXT')?.[0];
    if (key) node.setProperties({[key]:label});
    node.name=label;
  };
  const connect = async (node, target, trigger='ON_CLICK') => {
    if (!node||!target||!('setReactionsAsync' in node)) throw Error('缺少交互图层');
    let root=node;
    while (root.parent?.id!==section.id && root.parent?.type!=='PAGE') root=root.parent;
    if (root.id===target.id) {
      const other=node.reactions.filter(r=>r.trigger.type!==trigger);
      if(other.length!==node.reactions.length)await node.setReactionsAsync(other);
      if(trigger==='ON_CLICK')node.setSharedPluginData(ns,'to','');
      return;
    }
    const reaction = {trigger:{type:trigger},actions:[{type:'NODE',navigation:'NAVIGATE',
      destinationId:target.id,preserveScrollPosition:true,
      transition:{type:'SMART_ANIMATE',duration:.25,easing:{type:'EASE_OUT'}}}]};
    await node.setReactionsAsync([...node.reactions.filter(r=>r.trigger.type!==trigger),reaction]);
    if (trigger==='ON_CLICK') node.setSharedPluginData(ns,'to',target.getSharedPluginData(ns,'screen'));
    count++;
  };
  const cards = root => root.findAll(n=>n.type==='FRAME'&&n.name==='p33-fit-card');
  const art = Object.fromEntries(cards(wardrobe).map((c,i)=>[outfits[i][0],c.children.find(n=>n.type==='FRAME'&&n.width>=75)]));
  function setLook(holder, key, old) {
    if (!holder || !old || !art[key]) throw Error('找不到圆团试穿图层 · '+key);
    const next = art[key].clone();
    holder.insertChild(holder.children.indexOf(old),next);
    next.x=old.x;next.y=old.y;next.rescale(old.width/next.width);
    next.name=key;
    next.setSharedPluginData(ns,lookKey,key);
    old.remove();
  }
  const setText = async (root, pattern, label) => text(root.findOne(n=>n.type==='TEXT'&&!n.id.startsWith('I')&&pattern.test(n.characters)),label);

  const guideLooks = { night:guide4 };
  for (const k of ['berry','racer']) guideLooks[k] = clone(guide4,'guide4-look-'+k,'04 · 试穿 · '+outfits.find(q=>q[0]===k)[1]);
  const roomGuides = {};
  const endings = {};
  for (const key of Object.keys(guideLooks)) {
    roomGuides[key]={};
    endings[key]={};
    for (const room of ['sun','dream']) {
      roomGuides[key][room]=key==='night'&&room==='sun'?guide5:clone(guide5,'guide5-'+key+'-'+room,'05 · '+(room==='sun'?'柠檬窗边':'晴空阁楼')+' · '+key);
      endings[key][room]=key==='night'&&room==='sun'?guide6:clone(guide6,'guide6-'+key+'-'+room,'06 · 出发 · '+key+' · '+room);
    }
  }

  const roomViews={};
  const templateRooms=guide5.findAll(n=>n.type==='FRAME'&&n.name==='p33-room-option');
  const dreamArt=templateRooms[1]?.children.find(n=>n.type==='FRAME'&&n.width>150);
  if(!dreamArt) throw Error('缺少晴空阁楼插画');
  for(const [k,label] of outfits){
    roomViews[k]={};
    for(const room of ['sun','dream']){
      roomViews[k][room]={};
      for(const lit of [false,true]){
        const scene=clone(house,'ward-house-'+k+'-'+room+(lit?'-lit':''),'小屋 · '+label+' · '+(room==='sun'?'柠檬窗边':'晴空阁楼')+(lit?' · 灯亮':''));
        roomViews[k][room][lit]=scene;
        const host=find(scene,'p33-room');
        const old=host?.children.find(n=>n.type==='FRAME'&&(n.name==='berry'||n.name===k));
        if(old)setLook(host,k,old);
        if(room==='dream'){
          const drawing=host.children.find(n=>n.type==='FRAME'&&n.width>300);
          if(drawing&&!host.children.some(n=>n.name==='晴空阁楼 · 场景')){
            const copy=dreamArt.clone();host.insertChild(0,copy);
            copy.rescale((host.width-12)/copy.width);copy.x=6;copy.y=(host.height-copy.height)/2;
            copy.name='晴空阁楼 · 场景';drawing.visible=false;
          }
          await setText(scene,/^柠檬窗边$/,'晴空阁楼');
        }
        const lamp=find(scene,'p33-lamp');lamp.strokeWeight=2;
        lamp.strokes=[lit?color(1,.67,.15):color(.57,.39,.73)];
        const lampTitle=scene.findOne(n=>n.type==='TEXT'&&/^(点亮星灯|星灯亮着|关星灯)$/.test(n.characters)&&n.parent===host);
        if(lampTitle)await text(lampTitle,lit?'关星灯':'点亮星灯');
        await setText(scene,/^星灯(关着|亮着) ·/,(lit?'星灯亮着':'星灯关着')+' · 可翻阅桌上的手账');
      }
    }
  }

  const wardrobes = {};
  for (const [key,label,price] of outfits) {
    const f = key==='berry'?wardrobe:clone(wardrobe,'ward-look-'+key,'衣帽间 · '+label);
    wardrobes[key]=f;
    f.setSharedPluginData(ns,lookKey,key);
    const mirror=find(f,'p33-mirror');
    const current=mirror.children.find(n=>n.type==='FRAME'&&n.width>140);
    setLook(mirror,key,current);
    const copy=find(f,'p33-wardcopy')??find(f,'ref35-dressing');
    await setText(copy,/莓果甜点师|晴空滑板手|青苹果园丁|星酥见习魔法师|校园速记员|元宝灯会喵/,label);
    if(price)buttonText(named(f,['保存穿搭','试穿去小屋']), '试穿去小屋');
    for(const [i,c] of cards(f).entries()){
      c.strokeWeight=outfits[i][0]===key?2:1;
      if(outfits[i][0]===key)c.strokes=[active];
    }
  }

  for(const [key,g] of Object.entries(guideLooks)){
    const stage=find(g,'p33-fitting-stage');
    const old=stage.children.find(n=>n.type==='FRAME'&&n.width>140);
    setLook(stage,key,old);
    await setText(stage,/莓果甜点师|晴空滑板手|星酥见习魔法师/,outfits.find(q=>q[0]===key)[1]);
    for(const [id,label] of outfits.filter(q=>guideLooks[q[0]])){
      const control=named(g,[label]);
      control.opacity=id===key?1:.8;
      await connect(control,guideLooks[id]);
    }
    await connect(named(g,['继续 ›']),roomGuides[key].sun);
  }
  for(const [key,rooms] of Object.entries(roomGuides)){
    for(const [room,g] of Object.entries(rooms)){
      const options=g.findAll(n=>n.type==='FRAME'&&n.name==='p33-room-option');
      const rail=options[0].parent;
      for(const [i,option] of options.entries()){
        const which=i?'dream':'sun';
        if(option.width>190)option.rescale(172/option.width);
        option.x=19+i*184;option.y=0;
        option.strokes=which===room?[active]:[color(.86,.76,.9)];option.strokeWeight=which===room?2.3:1;
        await connect(option,rooms[which]);
        const selection=option.findOne(n=>n.type==='INSTANCE');
        if(selection)await connect(selection,rooms[which]);
      }
      // The two room cards fit without hiding either tap target at phone width.
      rail.clipsContent=true;
      await connect(named(g,['‹ 上一步']),guideLooks[key]);
      await connect(named(g,['继续 ›']),endings[key][room]);
      const end=endings[key][room],stage=find(end,'p33-trip-scene');
      const old=stage.children.find(n=>n.type==='FRAME'&&n.width>130);
      setLook(stage,key,old);
      await setText(stage,/莓果甜点师|晴空滑板手|星酥见习魔法师/,outfits.find(q=>q[0]===key)[1]);
      await setText(stage,/^(柠檬窗边|晴空阁楼)$/,room==='sun'?'柠檬窗边':'晴空阁楼');
      await connect(named(end,['‹ 上一步']),g);
    }
  }

  const wardrobeModes = {};
  for (const [key, base] of Object.entries(wardrobes)) {
    const label=outfits.find(q=>q[0]===key)[1];
    const states=wardrobeModes[key]={base};
    for (const [mode, description] of [
      ['favorite','已收藏'],['filter','查看收藏'],['empty','收藏为空'],
      ['berryCharm','莓果别针'],['cloudCharm','云朵徽章']
    ]) states[mode]=clone(base,'ward-'+key+'-'+mode,'衣帽间 · '+label+' · '+description);
    const {favorite,filter,empty,berryCharm,cloudCharm}=states;
    buttonText(named(favorite,['收藏装扮','取消收藏']),'取消收藏');
    buttonText(named(filter,['收藏装扮','取消收藏']),'取消收藏');
    buttonText(named(filter,['只看收藏','显示全部']),'显示全部');
    buttonText(named(empty,['只看收藏','显示全部']),'显示全部');
    await setText(empty,/^装扮衣橱$/,'还没有收藏装扮');
    await setText(filter,/^装扮衣橱$/,'已收藏装扮');
    for (const c of cards(empty)) c.visible=false;
    for (const [i,c] of cards(filter).entries())c.visible=outfits[i][0]===key;
    const selectedCard=cards(filter).find(c=>c.visible);
    if(selectedCard)selectedCard.x=19;
    await setText(berryCharm,/^试衣镜$|^已搭配/,'已搭配 · 莓果别针');
    await setText(cloudCharm,/^试衣镜$|^已搭配/,'已搭配 · 云朵徽章');
    for (const [mode,f] of Object.entries(states)){
      for(const [i,c] of cards(f).entries())if(c.visible)await connect(c,wardrobes[outfits[i][0]]);
      await connect(named(f,['保存穿搭','试穿去小屋']),roomViews[key].sun.false);
      await connect(named(f,['去小屋']),roomViews[key].sun.false);
      const starred=mode==='favorite'||mode==='filter';
      await connect(named(f,['收藏装扮','取消收藏']),starred?base:favorite);
      await connect(named(f,['只看收藏','显示全部']),mode==='filter'?favorite:mode==='empty'?base:starred?filter:empty);
      await connect(named(f,['不戴配饰']),base);
      await connect(named(f,['莓果别针']),berryCharm);
      await connect(named(f,['云朵徽章']),cloudCharm);
    }
  }
  const oldNight=existing['wardrobe-night'];
  if(oldNight){
    for(const [i,c] of cards(oldNight).entries())await connect(c,wardrobes[outfits[i][0]]);
    const unlock=named(oldNight,['解锁','试穿去小屋']);
    if(unlock){buttonText(unlock,'试穿去小屋');await connect(unlock,roomViews.night.sun.false);}
    for(const [labels,mode] of [[['收藏装扮'],'favorite'],[['只看收藏'],'empty'],[['不戴配饰'],'base'],[['莓果别针'],'berryCharm'],[['云朵徽章'],'cloudCharm']]){
      const control=named(oldNight,labels);
      if(control)await connect(control,wardrobeModes.night[mode]);
    }
  }
  for(const [key,rooms] of Object.entries(roomViews)){
    for(const [room,states] of Object.entries(rooms)){
      for(const lit of [false,true]){
        const f=states[lit];
        const lamp=find(f,'p33-lamp');
        await connect(lamp,states[!lit]);
        const host=find(f,'p33-room');
        for(const l of host.children.filter(n=>/反馈标签|点亮星灯|关星灯|^星灯亮着$/.test(n.name)))await connect(l,states[!lit]);
        await connect(find(f,'p33-notebook'),growth);
        const controls=f.findAll(n=>n.type==='INSTANCE'&&(/柠檬窗边|晴空阁楼/.test(n.name)));
        if(controls.length!==2)throw Error('未找到两间小屋的切换按钮');
        await connect(controls[0],rooms.sun.false);
        await connect(controls[1],rooms.dream.false);
        await connect(named(f,['衣帽间']),wardrobes[key]);
      }
    }
  }
  for(const k of ['house','house-lit','house-try']){
    const f=existing[k];
    if(!f)continue;
    await connect(named(f,['柠檬窗边']),roomViews[k==='house-try'?'night':'berry'].sun.false);
    await connect(named(f,['晴空阁楼']),roomViews[k==='house-try'?'night':'berry'].dream.false);
    const host=find(f,'p33-room');
    for(const l of host.children.filter(n=>/反馈标签|点亮星灯|关星灯|^星灯亮着$/.test(n.name)))await connect(l,k==='house'?existing['house-lit']:house);
  }
  const endY=Math.max(...section.children.filter(n=>n.type==='FRAME').map(n=>n.y+n.height));
  section.resizeWithoutConstraints(Math.max(originalWidth,3400),endY+42);
  return { links:count, outfitStates:Object.keys(wardrobes).length, roomStates:24, guideStates:15 };
}

const repairsNamespace = 'zhaocai33pages';
const newWardrobeArt = {
  berry: [101,5,326,485], racer: [612,41,322,467], leaf: [1067,54,401,436],
  night: [40,522,426,471], campus: [596,547,336,446], lantern: [1067,537,387,463]
};
async function replaceCostumeLayers(imageHash) {
  const section = await figma.getNodeByIdAsync('53:542');
  let updated = 0;
  for (const screen of section.children.filter(n=>n.type==='FRAME')) {
    const screenKey = screen.getSharedPluginData(repairsNamespace,'screen');
    if (!/^(guide[456]|ward|house)/.test(screenKey)) continue;
    const candidates = screen.findAll(n=>n.type==='FRAME'&&n.name in newWardrobeArt&&n.width>=75);
    for (const holder of candidates) {
      const costume = holder.getSharedPluginData(repairsNamespace,'wardrobeRepairLook') || holder.name;
      const [x,y,w,h] = newWardrobeArt[costume];
      const original = [...holder.children];
      const art = figma.createRectangle();
      holder.appendChild(art);
      art.name = '新装扮 · '+costume;
      const fit = Math.min(holder.width*.98/w,holder.height*.98/h);
      art.resize(w*fit,h*fit);
      art.x=(holder.width-art.width)/2;
      art.y=(holder.height-art.height)/2;
      art.fills=[{type:'IMAGE',imageHash,scaleMode:'CROP',imageTransform:[[w/1536,0,x/1536],[0,h/1024,y/1024]]}];
      for(const n of original){
        if(n.name.startsWith('新装扮 · '))n.remove();
        else n.visible=false;
      }
      updated++;
    }
  }
  return updated;
}

async function repairParentNavigation() {
  const dataKey = 'zhaocai33pages';
  const section = await figma.getNodeByIdAsync('53:542');
  if (section?.type !== 'SECTION') throw Error('请在招财喵 3.3 的原设计文件中运行。');
  const screens = section.children.filter(node => node.type === 'FRAME');
  const routeOf = node => node.getSharedPluginData(dataKey, 'screen');
  const parent = screens.find(node => routeOf(node) === 'profile');
  if (!parent) throw Error('找不到「我的」画板，返回连线未改动。');
  const matches = screens.filter(node => {
    const route = routeOf(node);
    return /^(wardrobe|house)(-|$)|^ward-/.test(route) &&
      !/^(house-notebook|ward-note)(-|$)/.test(route);
  });
  if (!matches.length) throw Error('找不到衣帽间或小屋画板，返回连线未改动。');

  const configure = async (node, type) => {
    const arrows = node.reactions.filter(reaction => reaction.trigger.type !== type);
    const action = {
      type: 'NODE',
      navigation: 'NAVIGATE',
      destinationId: parent.id,
      preserveScrollPosition: false,
      transition: { type: 'PUSH', direction: 'RIGHT', matchLayers: false,
        duration: .27, easing: { type: 'EASE_OUT' } }
    };
    await node.setReactionsAsync([...arrows, { trigger: { type }, actions: [action] }]);
    node.setSharedPluginData(dataKey, type === 'ON_CLICK' ? 'to' : 'drag', 'profile');
  };
  let clicks = 0;
  let drags = 0;
  for (const frame of matches) {
    // A nested sheet or notebook may also have a back control. Only the page
    // header and the frame-level left-edge region belong to this parent link.
    const head = frame.findOne(node => node.type === 'FRAME' && node.name === 'head');
    const back = head?.findOne(node => node.name === '‹' ||
      node.getSharedPluginData(dataKey, 'to') === 'BACK');
    if (back && 'setReactionsAsync' in back) {
      await configure(back, 'ON_CLICK');
      clicks++;
    }
    for (const edge of frame.children.filter(node =>
      node.name.endsWith('RIGHT') && /边缘拖动|拖动 ·/.test(node.name)
    )) {
      await configure(edge, 'ON_DRAG');
      drags++;
    }
  }
  return { screens: matches.length, buttons: clicks, edges: drags, parent: parent.id };
}

async function syncPageTransitions() {
  const ns='zhaocai33pages';
  const section=await figma.getNodeByIdAsync('53:542');
  if(section?.type!=='SECTION')throw Error('请在招财喵 3.3 原设计文件中运行。');
  const frames=section.children.filter(node=>node.type==='FRAME');
  const routes=new Map(frames.map(frame=>[frame.id,frame.getSharedPluginData(ns,'screen')]));
  const tabs=['home','budget','goal','planet','profile'];
  const details=new Set(['bill','search','calendar','budget','report','limits','category',
    'newgoal','goalitem','guides','guide','challenges','challenge','favorites','growth',
    'identity','accounts','settings','backup','review','themes','help','book-tools','split','templates',
    'wardrobe','house']);
  const step=key=>key==='splash'?0:Number(/^guide([1-6])(?:-|$)/.exec(key??'')?.[1]??-1);
  const groups={tabs:0,story:0,return:0,detail:0};
  for(const frame of frames){
    const from=routes.get(frame.id);
    if(!from)continue;
    for(const node of frame.findAll(node=>'reactions' in node&&node.reactions.length>0)){
      const changed=[];
      const reactions=node.reactions.map(reaction=>{
        if(reaction.trigger.type!=='ON_CLICK')return reaction;
        const actions=(reaction.actions??[]).map(action=>{
          if(action.type!=='NODE'||action.navigation!=='NAVIGATE')return action;
          const to=routes.get(action.destinationId);
          let key,direction;
          if(node.parent?.name==='nav'&&tabs.includes(from)&&tabs.includes(to)&&from!==to){
            key='tabs';direction=tabs.indexOf(to)>tabs.indexOf(from)?'LEFT':'RIGHT';
          }else if(step(from)>=0&&step(to)>=0&&step(from)!==step(to)){
            key='story';direction=step(to)>step(from)?'LEFT':'RIGHT';
          }else if(node.name==='‹'&&from!==to){
            key='return';direction='RIGHT';
          }else if(details.has(to)&&from!==to&&node.name!=='p33-fit-card'&&node.name!=='p33-lamp'){
            key='detail';direction='LEFT';
          }
          if(!key)return action;
          changed.push(key);
          const transition={type:'PUSH',direction,matchLayers:key==='tabs',
            duration:key==='tabs'?.32:.36,easing:{type:'EASE_OUT'}};
          return {...action,transition};
        });
        return {...reaction,actions};
      });
      if(!changed.length)continue;
      await node.setReactionsAsync(reactions);
      for(const key of changed)groups[key]++;
    }
  }
  return groups;
}

async function syncPrototypeMotion() {
  const ns = 'zhaocai33pages';
  const section = await figma.getNodeByIdAsync('53:542');
  if(section?.type!=='SECTION')throw Error('请在招财喵 3.3 原设计文件中运行。');
  const frames=section.children.filter(node=>node.type==='FRAME');
  const routes=new Map(frames.map(frame=>[frame.id,frame.getSharedPluginData(ns,'screen')]));
  const tabs=new Set(['home','budget','goal','planet','profile']);
  const timings={
    'p33-fit-card':{type:'SMART_ANIMATE',duration:.35},
    'p33-lamp':{type:'SMART_ANIMATE',duration:.39},
    tabs:{type:'DISSOLVE',duration:.26}
  };
  let links=0;
  for(const frame of frames){
    const isTab=tabs.has(routes.get(frame.id));
    for(const node of frame.findAll(node=>
      node.name==='p33-fit-card'||node.name==='p33-lamp'||(isTab&&node.parent?.name==='nav')
    )){
      if(!('reactions' in node)||!node.reactions.length)continue;
      const timing=timings[node.name]??timings.tabs;
      let changed=0;
      const reactions=node.reactions.map(reaction=>{
        if(reaction.trigger.type!=='ON_CLICK')return reaction;
        const actions=(reaction.actions??[]).map(action=>{
          if(action.type!=='NODE'||action.navigation!=='NAVIGATE')return action;
          if(timing===timings.tabs&&!tabs.has(routes.get(action.destinationId)))return action;
          changed++;
          return {...action,transition:{...timing,easing:{type:'EASE_OUT'}}};
        });
        return {...reaction,actions};
      });
      if(changed){
        await node.setReactionsAsync(reactions);
        links+=changed;
      }
    }
  }
  return links;
}

figma.showUI(__html__,{width:380,height:295});
figma.ui.onmessage=async message=>{
  if(!['replace','repair-parent','sync-motion'].includes(message.type))return;
  try {
    if(message.type==='sync-motion'){
      await syncPrototypeMotion();
      const pages=await syncPageTransitions();
      const total=Object.values(pages).reduce((sum,count)=>sum+count,0);
      figma.ui.postMessage({text:'已同步 '+total+' 条页面推入和返回过渡。'});
      return;
    }
    if(message.type==='repair-parent'){
      const back=await repairParentNavigation();
      figma.ui.postMessage({text:'已修复 '+back.buttons+' 个返回按钮、'+back.edges+' 个边缘返回区域，统一返回「我的」。'});
      return;
    }
    const image=figma.createImage(new Uint8Array(message.bytes));
    const size=await image.getSizeAsync();
    if(size.width!==1536||size.height!==1024)throw Error('请选择插件附带的六套新装扮.png');
    const result=await repairWardrobe();
    const images=await replaceCostumeLayers(image.hash);
    const back=await repairParentNavigation();
    figma.ui.postMessage({text:'已写入 '+result.links+' 条交互，替换 '+images+' 处装扮图层，并修复 '+back.buttons+' 个页面的返回按钮。'});
  }catch(error){figma.ui.postMessage({text:'修复中断：'+error.message});}
};
