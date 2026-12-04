/* 招财喵 3.0：将离线原型的测量结果重建为可编辑节点。 */
const WIDTH=402, HEIGHT=874;
const GROUPS=['01 · 视觉与插画规范','02 · 组件库','03 · 启动与一级页面','04 · 二级页面','05 · 低保真流程'];
const PRIMARY=['splash','guide1','guide2','guide3','setup','home','budget','goal','planet','profile'];
const TABS=PRIMARY.slice(5);
const RETURN_SCREEN={
 bill:'home',result:'home',search:'home',calendar:'home',report:'home',limits:'budget',category:'budget',
 newgoal:'goal',goalitem:'goal',deposit:'goalitem',fulfilled:'goalitem',guides:'planet',guide:'guides',
 favorites:'profile',challenges:'planet',challenge:'challenges',house:'planet',achievements:'profile',
 wardrobe:'house',identity:'profile',accounts:'profile',settings:'profile',backup:'profile',
 'row-open':'home','calendar-prev':'calendar','report-prev':'report','guide-saved':'guide',
 'challenge-joined':'challenge','challenge-done':'challenge','goal-newborn':'goal','budget-risk':'budget',
 'home-empty':'home','favorite-empty':'favorites'
};
const COLORS={Paper:'FFFDF8',Cream:'FBF1DC',Ink:'2E1B12',Vermilion:'E2482E',Action:'A93423',Gold:'F6B93B',Lilac:'E3DDF5',Mint:'DDEBD6',Peach:'F7D9D0'};
const FONT_CACHE=new Map();
const parseColor=h=>Object.fromEntries(['r','g','b'].map((key,i)=>[key,parseInt(h.slice(i*2,i*2+2),16)/255]));
const fill=(h,variables={})=>{
 const paint={type:'SOLID',color:parseColor(h),opacity:h.length===8?parseInt(h.slice(6),16)/255:1};
 return variables[h.slice(0,6)]&&paint.opacity===1?figma.variables.setBoundVariableForPaint(paint,'color',variables[h.slice(0,6)]):paint;
};
async function font(weight){
 const style=weight>=650?'Bold':'Regular';
 if(!FONT_CACHE.has(style))FONT_CACHE.set(style,(async()=>{
  for(const family of ['Noto Sans SC','PingFang SC','Microsoft YaHei','Inter']){
   const candidate={family,style};
   try{await figma.loadFontAsync(candidate);return candidate;}catch{}
  }
  throw Error('未找到支持的字体');
 })());
 return FONT_CACHE.get(style);
}
async function addText(parent,value,size=15,weight=500,color='2e1b12',variables={}){
 const loaded=await font(weight),node=figma.createText();
 parent.appendChild(node);node.name=String(value).slice(0,36)||'标签';node.fontName=loaded;
 node.characters=String(value);node.fontSize=size;node.fills=[fill(color,variables)];
 return node;
}
function frame(parent,name,w,h,color,variables={}){
 const n=figma.createFrame();parent.appendChild(n);n.name=name;n.resize(Math.max(1,w),Math.max(1,h));n.fills=color?[fill(color,variables)]:[];return n;
}
function place(n,x,y){n.x=x;n.y=y;return n;}
function colorOf(value){return value?.slice(0,6).toLowerCase();}
async function getVariables(){
 const name='招财喵 / 色彩',all=await figma.variables.getLocalVariableCollectionsAsync();
 const collection=all.find(c=>c.name===name)??figma.variables.createVariableCollection(name),map={};
 const local=(await figma.variables.getLocalVariablesAsync('COLOR')).filter(v=>v.variableCollectionId===collection.id);
 for(const [name,hex] of Object.entries(COLORS)){
  const v=local.find(x=>x.name===name)??figma.variables.createVariable(name,collection,'COLOR');
  v.setValueForMode(collection.defaultModeId,parseColor(hex));v.scopes=name==='Ink'?['TEXT_FILL']:['FRAME_FILL','SHAPE_FILL'];map[hex.toLowerCase()]=v;
 }
 return map;
}
function sectionAt(page,index){
 const name=GROUPS[index],existing=page.children.find(n=>n.type==='SECTION'&&n.name===name);
 if(existing)return existing;
 const section=figma.createSection();page.appendChild(section);section.name=name;return section;
}
async function buildStyle(page,variables,illustration){
 const section=sectionAt(page,0);
 if(section.children.length)return;
 place(section,0,0);section.resizeWithoutConstraints(1160,440);
 const spec=place(frame(section,'品牌色与黑猫标准稿',1096,340,'fffdf8',variables),32,56);
 await addText(spec,'招财喵 3.0 · 视觉与插画规范',29,750);
 const note=await addText(spec,'圆耳、闭眼、短身、卷尾与朱红领巾。轮廓 4，五官 3，场景道具可更换。',16,450);
 place(note,0,46);
 spec.layoutMode='VERTICAL';spec.paddingTop=22;spec.paddingBottom=22;spec.paddingLeft=24;spec.paddingRight=24;spec.itemSpacing=16;
 const swatches=frame(spec,'语义色板',1000,86);swatches.layoutMode='HORIZONTAL';swatches.itemSpacing=14;
 for(const [n,h] of Object.entries(COLORS)){
  const tile=frame(swatches,n,94,72,h.toLowerCase(),variables);tile.cornerRadius=12;tile.layoutMode='VERTICAL';tile.primaryAxisAlignItems='CENTER';tile.counterAxisAlignItems='CENTER';tile.itemSpacing=2;
  const fg=['Ink','Action','Vermilion'].includes(n)?'ffffff':'2e1b12';
  await addText(tile,n,12,700,fg);await addText(tile,'#'+h,11,500,fg);
 }
 if(illustration){
  const art=makeSvg(spec,illustration,164,130);art.name='黑猫 · 角色标准稿（临时矢量）';
 }
}
function styleGroup(n){
 const c=colorOf(n.c),fg=colorOf(n.fg);
 if(c==='a93423')return '主要';
 if(['f7d9d0','ddebd6','e3ddf5','f8dfa3'].includes(c))return '选中';
 if(!c&&fg==='a93423')return '文字';
 if(!c)return '无底';
 return '次要';
}
async function buildComponents(page,variables){
 const section=sectionAt(page,1);
 place(section,1200,0);section.resizeWithoutConstraints(1160,440);
 const styles={主要:['a93423','ffffff'],次要:['fffdf8','2e1b12'],选中:['f7d9d0','2e1b12'],文字:[null,'a93423'],无底:[null,'2e1b12']};
 const variants=[];
 for(const [variant,[bg,fg]] of Object.entries(styles)){
  let c=section.findOne(n=>n.type==='COMPONENT'&&n.name==='类型='+variant);
  if(!c){
   c=figma.createComponent();section.appendChild(c);c.name='类型='+variant;place(c,32+variants.length*192,90);
   c.layoutMode='HORIZONTAL';c.primaryAxisAlignItems='CENTER';c.counterAxisAlignItems='CENTER';c.resize(164,44);c.cornerRadius=14;
   c.fills=bg?[fill(bg,variables)]:[];
   if(variant==='次要'){c.strokes=[fill('e9dbc8')];c.strokeAlign='INSIDE';}
   const title=await addText(c,'按钮文案',15,700,fg,variables);
   title.componentPropertyReferences={characters:c.addComponentProperty('文案','TEXT','按钮文案')};
  }
  variants.push(c);
 }
 if(!section.children.some(n=>n.type==='COMPONENT_SET')){
  try{const set=figma.combineAsVariants(variants,section);set.name='操作按钮';}catch{}
 }
 return Object.fromEntries(variants.map(c=>[c.name.split('=')[1],c]));
}
function makeSvg(parent,markup,w,h){
 const n=figma.createNodeFromSvg(markup);parent.appendChild(n);
 const scale=Math.min(w/n.width,h/n.height);
 if(scale>0&&Number.isFinite(scale))n.rescale(scale);
 return n;
}
function saveNav(n,destination){if(destination)n.setSharedPluginData('zhaocaimiao3','destination',destination);}
function saveDrag(node,s){
 if(s.drag){node.setSharedPluginData('zhaocaimiao3','drag',s.drag);node.setSharedPluginData('zhaocaimiao3','direction',s.dir);}
}
function getBox(parent,s,variables){
 const [, ,w,h]=s.b;
 const n=frame(parent,s.n||'内容容器',w,h,s.c,variables);
 if(s.r)n.cornerRadius=s.r;
 if(s.st){n.strokes=[fill(s.st)];n.strokeAlign='INSIDE';}
 if(s.o){n.clipsContent=true;if(s.o!=='clip')n.overflowDirection=s.o;}
 saveNav(n,s.nav);
 return n;
}
async function buildScreen(page,state,variables,buttons,assets={},sampleSection=null){
 const main=PRIMARY.indexOf(state.id);
 const section=sampleSection??sectionAt(page,main>=0?2:3);
 if(!section.children.length){place(section,0,main>=0?510:2460);section.resizeWithoutConstraints(2860,main>=0?1910:6680);}
 const index=sampleSection?state.index:main>=0?main:state.index-PRIMARY.length;
 const existing=section.children.find(n=>n.getSharedPluginData('zhaocaimiao3','screen')===state.id);
 if(existing)return existing;
 const empty=section.children.find(n=>n.type==='FRAME'&&n.name===state.label&&!n.children.length);
 const screen=empty??frame(section,state.label,WIDTH,HEIGHT,'fbf1dc',variables);
 screen.setSharedPluginData('zhaocaimiao3','screen',state.id);place(screen,34+(index%(sampleSection?8:6))*464,58+Math.floor(index/(sampleSection?8:6))*932);screen.clipsContent=true;
 const created=[];
 for(const [i,s] of state.nodes.entries()){
  const parentInfo=created[s.p],parent=parentInfo?.node??screen;
  let node;
  const [x,y,w,h]=s.b;
  let offsetX=0,offsetY=0;
  if(s.t==='box'){
   node=getBox(parent,s,variables);
   if(s.p===-1)node.name='应用容器';
  }else if(s.t==='button'){
   const comp=buttons[styleGroup(s)];
   node=comp.createInstance();parent.appendChild(node);
   const property=Object.keys(node.componentProperties).find(name=>name.startsWith('文案#'));
   if(property)node.setProperties({[property]:s.v});
   const text=node.children.find(n=>n.type==='TEXT');
   if(text){text.fontName=await font(s.w);text.fontSize=s.s;if(s.fg)text.fills=[fill(s.fg,variables)];}
   node.resize(Math.max(1,w),Math.max(1,h));node.name=s.v||'按钮';
   node.fills=s.c?[fill(s.c,variables)]:[];node.strokes=s.st?[fill(s.st)]:[];node.cornerRadius=s.r;saveNav(node,s.n);
  }else if(s.t==='asset'){
   node=figma.createRectangle();parent.appendChild(node);node.resize(Math.max(1,w),Math.max(1,h));
   node.name=s.n;node.setSharedPluginData('zhaocai32sample','asset',s.asset);node.fills=assets[s.asset]?[{type:'IMAGE',scaleMode:'FIT',imageHash:assets[s.asset]}]:[];
  }else if(s.t==='svg'){
   node=makeSvg(parent,s.v,w,h);node.name=s.n;offsetX=(w-node.width)/2;offsetY=(h-node.height)/2;
  }else if(s.t==='text'){
   node=await addText(parent,s.v,s.s,s.w,s.c??'2e1b12',variables);
   if(Number.isFinite(s.l))node.lineHeight={unit:'PIXELS',value:s.l};
   if(s.a==='center'){node.textAutoResize='HEIGHT';node.resize(w,Math.max(1,h));node.textAlignHorizontal='CENTER';}
   else if(node.width>w*1.16&&s.v.length>8&&h>s.s*1.5){node.textAutoResize='HEIGHT';node.resize(w,Math.max(1,h));}
   offsetY=(h-Math.min(h,node.height))/2;
  }
  if(!node)throw Error('未知节点：'+s.t);
  saveDrag(node,s);
  place(node,x-(parentInfo?.x??0)+offsetX,y-(parentInfo?.y??0)+offsetY);
  created[i]={node,x,y};
 }
 for(const [i,s] of state.nodes.entries()){
  if(s.t==='box'&&s.o==='VERTICAL'&&s.y>s.b[3]+1){
   const spacer=figma.createRectangle();created[i].node.appendChild(spacer);spacer.name='底部滚动留白';spacer.resize(1,1);spacer.fills=[fill('00000001')];place(spacer,0,s.y-1);
  }
 }
 return screen;
}
function lowBlock(parent,name,w,h,background){
 const n=frame(parent,name,w,h,background);n.cornerRadius=10;return n;
}
async function buildLowFi(page){
 const section=sectionAt(page,4);if(section.children.length)return;
 place(section,0,9260);section.resizeWithoutConstraints(2860,2840);
 const flows=[['splash','启动','品牌标识','开始使用','guide1'],['guide1','入门引导','左右翻阅特性','设置生活费','setup'],['setup','初次设置','生活费与愿望','进入账单','home'],['home','账单','可用预算 · 收支 · 流水','记一笔','entry'],['entry','记账弹层','收支 · 分类 · 日期 · 账户','保存账单','result'],['result','即时反馈','保存成功与撤销','回到账单','home'],['budget','预算','额度 · 分类 · 趋势','编辑额度','limits'],['goal','攒钱','横向愿望 · 进度 · 存入','新建目标','newgoal'],['planet','省钱星球','攻略 · 挑战 · 小屋','查看挑战','challenges'],['profile','我的','资料 · 账户 · 隐私','管理数据','settings'],['limits','编辑额度','生活费 · 分类分配','保存预算','budget'],['newgoal','新建愿望','名称 · 目标金额 · 每周计划','创建愿望','goal'],['challenges','挑战','参与 · 条件 · 奖励','回到星球','planet'],['settings','数据与隐私','显示金额 · 提醒设置','保存设置','profile']];
 for(const [index,[id,title,concept,cta,target]] of flows.entries()){
  const n=frame(section,'线框 · '+title,WIDTH,HEIGHT,'fcfcfa');n.setSharedPluginData('zhaocaimiao3','low',id);place(n,34+index%6*464,58+Math.floor(index/6)*932);
  n.layoutMode='VERTICAL';n.paddingTop=28;n.paddingLeft=n.paddingRight=20;n.itemSpacing=18;
  await addText(n,title,28,750);
  const hero=lowBlock(n,'重点区域',362,170,'e6e2dd');hero.layoutMode='VERTICAL';hero.paddingTop=20;hero.paddingLeft=16;
  await addText(hero,concept,16,550);
  const action=lowBlock(n,'主要动作',362,48,'d1cac4');action.layoutMode='HORIZONTAL';action.primaryAxisAlignItems='CENTER';action.counterAxisAlignItems='CENTER';saveNav(action,target);
  await addText(action,cta,15,700);
  for(const [label,height] of (id==='home'?[['收支摘要',66],['最近流水',160]]:id==='entry'?[['金额',58],['分类与账户',120],['日期和备注',100]]:id==='planet'?[['横向攻略',130],['挑战与成就',130]]:[['内容区域',116]])){
   const item=lowBlock(n,label,362,height,'edeae7');item.layoutMode='VERTICAL';item.paddingLeft=14;item.paddingTop=14;await addText(item,label,14);
  }
  if(TABS.includes(id)){
   const nav=frame(n,'一级导航',362,54,'e6e2dd');nav.layoutMode='HORIZONTAL';nav.itemSpacing=5;
   for(const [i,target] of TABS.entries()){
    const item=lowBlock(nav,target,68,54,id===target?'c3b9b0':'edeae7');item.layoutMode='HORIZONTAL';item.primaryAxisAlignItems='CENTER';item.counterAxisAlignItems='CENTER';saveNav(item,target);
    await addText(item,['账单','预算','攒钱','星球','我的'][i],13,650);
   }
  }
  fixLowSizing(n);
 }
}
function fixLowSizing(screen){
 const dimensions={'重点区域':[362,170],'主要动作':[362,48],'收支摘要':[362,66],'最近流水':[362,160],'金额':[362,58],'分类与账户':[362,120],'日期和备注':[362,100],'横向攻略':[362,130],'挑战与成就':[362,130],'内容区域':[362,116],'一级导航':[362,54]};
 for(const child of screen.children){
  if(child.type!=='FRAME')continue;
  const [width,height]=dimensions[child.name]??[362,116];
  if(child.name==='一级导航')for(const item of child.children)if(item.type==='FRAME'){
   item.layoutSizingHorizontal='FIXED';item.layoutSizingVertical='FIXED';item.resize(68,54);
  }
  child.layoutSizingHorizontal='FIXED';child.layoutSizingVertical='FIXED';child.resize(width,height);
 }
 screen.layoutSizingHorizontal='FIXED';screen.layoutSizingVertical='FIXED';screen.resize(WIDTH,HEIGHT);
}
async function componentizeTabs(page){
 const library=sectionAt(page,1),variants=new Map();
 const screens=page.children.filter(n=>n.type==='SECTION'&&[GROUPS[2],GROUPS[3]].includes(n.name)).flatMap(n=>n.children).filter(n=>n.type==='FRAME');
 const groups=new Map();
 for(const screen of screens){
  const nav=screen.findOne(n=>n.type==='FRAME'&&n.name==='nav');
  if(!nav)continue;
  for(const item of [...nav.children]){
   if(item.type!=='FRAME')continue;
   const tab=item.getSharedPluginData('zhaocaimiao3','destination');
   if(!TABS.includes(tab))continue;
   const selected=Array.isArray(item.fills)&&item.fills.length>0;
   const key=tab+'|'+selected;
   let c=variants.get(key)??library.findOne(n=>n.type==='COMPONENT'&&n.getSharedPluginData('zhaocaimiao3','tabVariant')===key);
   if(!c){
    const clone=item.clone();library.appendChild(clone);
    c=figma.createComponentFromNode(clone);c.name='状态='+(selected?'当前':'默认');c.setSharedPluginData('zhaocaimiao3','tabVariant',key);
    c.setSharedPluginData('zhaocaimiao3','destination','');
    c.layoutMode='VERTICAL';c.primaryAxisAlignItems='CENTER';c.counterAxisAlignItems='CENTER';c.itemSpacing=2;
    place(c,38+TABS.indexOf(tab)*215+(selected?88:0),190);
    const members=groups.get(tab)??[];members.push(c);groups.set(tab,members);
   }
   variants.set(key,c);
   const instance=c.createInstance(),index=nav.children.indexOf(item);
   instance.name='底栏 · '+tab;nav.insertChild(index,instance);place(instance,item.x,item.y);saveNav(instance,tab);
   item.remove();
  }
 }
 for(const [tab,components] of groups){
  if(components.length!==2)continue;
  try{const set=figma.combineAsVariants(components,library);set.name='底栏 / '+tab;}catch{}
 }
 return variants.size;
}
async function wire(page){
 const screens=page.children.filter(n=>n.type==='SECTION'&&GROUPS.includes(n.name)).flatMap(s=>s.children.filter(n=>n.type==='FRAME'));
 const lookup=Object.fromEntries(screens.filter(n=>n.getSharedPluginData('zhaocaimiao3','screen')).map(n=>[n.getSharedPluginData('zhaocaimiao3','screen'),n]));
 const low=Object.fromEntries(screens.filter(n=>n.getSharedPluginData('zhaocaimiao3','low')).map(n=>[n.getSharedPluginData('zhaocaimiao3','low'),n]));
 let clicks=0,drags=0;const missing=[],failures=[];
 const navigate=(destination,dir)=>({type:'NODE',destinationId:destination.id,navigation:'NAVIGATE',transition:dir?{type:'PUSH',direction:dir,matchLayers:false,duration:.26,easing:{type:'EASE_OUT'}}:null,preserveScrollPosition:false});
 const destination=(key,source)=>key==='BACK'?{type:'BACK'}:(source.getSharedPluginData('zhaocaimiao3','low')&&low[key]||lookup[key])?navigate(source.getSharedPluginData('zhaocaimiao3','low')&&low[key]||lookup[key]):null;
 for(const screen of screens){
  const id=screen.getSharedPluginData('zhaocaimiao3','screen')||screen.getSharedPluginData('zhaocaimiao3','low');
  if(!id)continue;
  for(const node of screen.findAll(n=>Boolean(n.getSharedPluginData('zhaocaimiao3','destination')||n.getSharedPluginData('zhaocaimiao3','drag')))){
   const target=node.getSharedPluginData('zhaocaimiao3','destination');
   const drag=node.getSharedPluginData('zhaocaimiao3','drag'),dir=node.getSharedPluginData('zhaocaimiao3','direction');
   const reactions=[];
   if(target&&target!==id){
    const action=destination(target,screen);
    if(action){reactions.push({trigger:{type:'ON_CLICK'},actions:[action]});}else missing.push(id+'→'+target);
   }
   if(drag){
    if(lookup[drag]){reactions.push({trigger:{type:'ON_DRAG'},actions:[navigate(lookup[drag],dir)]});}else missing.push(id+'⇢'+drag);
   }
   if(reactions.length){
    try{await node.setReactionsAsync(reactions);clicks+=reactions.filter(r=>r.trigger.type==='ON_CLICK').length;drags+=reactions.filter(r=>r.trigger.type==='ON_DRAG').length;}catch(e){failures.push([id,node.name,target,drag,e.message]);}
   }
  }
  if(screen.getSharedPluginData('zhaocaimiao3','low'))continue;
  const menus=TABS.includes(id)?TABS:PRIMARY.slice(0,5),index=menus.indexOf(id);
  const edges=index>=0?[[0,menus[index-1],'RIGHT'],[WIDTH-20,menus[index+1],'LEFT']]:(id.startsWith('entry')||id==='form-error')?[]:[[0,RETURN_SCREEN[id],'RIGHT']];
  for(const [x,target,dir] of edges){
   if(!target||!lookup[target])continue;
   let hit=screen.children.find(n=>n.name==='拖动 · '+dir);
   if(!hit){hit=frame(screen,'拖动 · '+dir,20,HEIGHT-182,'00000001');place(hit,x,78);}
   try{await hit.setReactionsAsync([{trigger:{type:'ON_DRAG'},actions:[navigate(lookup[target],dir)]}]);drags++;}catch(e){failures.push([id,hit.name,target,'',e.message]);hit.remove();}
  }
 }
 if(lookup.splash&&low.splash)page.flowStartingPoints=[{nodeId:lookup.splash.id,name:'高保真 · 首次使用'},{nodeId:lookup.home.id,name:'高保真 · 日常记账'},{nodeId:low.splash.id,name:'低保真 · 主流程'},...['budget-risk','home-empty','favorite-empty','form-error'].filter(id=>lookup[id]).map(id=>({nodeId:lookup[id].id,name:'状态演示 · '+lookup[id].name}))];
 return {high:Object.keys(lookup).length,low:Object.keys(low).length,clicks,drags,missing,failures};
}
function decodeAssets(images){
 const assets={};
 const table='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
 for(const [id,encoded] of Object.entries(images)){
  const bytes=[];let bits=0,chunk=0;
  for(const ch of encoded){const value=table.indexOf(ch);if(value<0)continue;bits+=6;chunk=(chunk<<6)|value;if(bits>=8){bits-=8;bytes.push((chunk>>bits)&255);}}
  try{assets[id]=figma.createImage(new Uint8Array(bytes)).hash;}catch{}
 }
 return assets;
}

async function installVisualSample(states,images){
 const page=figma.currentPage,assets=decodeAssets(images);
 const required=new Set(states.flatMap(s=>s.nodes.filter(n=>n.t==='asset').map(n=>n.asset)));
 if([...required].some(id=>!assets[id]))throw Error('插画导入失败，请检查离线安装包');
 const variables=await getVariables(),buttons=await buildComponents(page,variables);
 const section=figma.createSection();section.name='3.2 · 视觉样板 · 离线导入';
 const right=Math.max(0,...page.children.filter(n=>n.id!==section.id).map(n=>n.x+n.width));
 place(section,right+96,0);section.resizeWithoutConstraints(3820,2300);
 const screens={};
 for(const [index,state] of states.entries())screens[state.id]=await buildScreen(page,{...state,index},variables,buttons,assets,section);
 const photos={berry:'草莓烘焙师',matcha:'抹茶园丁',sailor:'海盐水手',taro:'芋紫观星员',peach:'蜜桃滑轮手',fortune:'朱红鼓手'};
 for(const [index,[id,name]] of Object.entries(photos).entries()){
  const c=figma.createComponent();section.appendChild(c);c.resize(206,240);c.name='黑猫装扮 / '+name;c.fills=[fill('fff7ed')];
  c.layoutMode='VERTICAL';c.counterAxisAlignItems='CENTER';c.itemSpacing=6;c.paddingTop=6;place(c,34+220*index,1950);
  const image=figma.createRectangle();c.appendChild(image);image.name='插画';image.resize(184,196);
  image.fills=[{type:'IMAGE',scaleMode:'FIT',imageHash:assets[id]}];
  await addText(c,name,15,750);
 }
 const original=Object.fromEntries(page.children.filter(n=>n.type==='SECTION'&&n.id!==section.id).flatMap(n=>n.children).filter(n=>n.type==='FRAME'&&n.getSharedPluginData('zhaocaimiao3','screen')).map(n=>[n.getSharedPluginData('zhaocaimiao3','screen'),n]));
 let links=0;
 for(const [id,screen] of Object.entries(screens))for(const node of screen.findAll(n=>Boolean(n.getSharedPluginData('zhaocaimiao3','destination')))){
  const dest=node.getSharedPluginData('zhaocaimiao3','destination'),target=screens[dest]??original[dest];
  if(dest!=='BACK'&&(!target||target.id===screen.id))continue;
  const animated=['story-pet','story-receipt','story-sailor','wardrobe-taro','house-lit'].includes(dest);
  const action=dest==='BACK'?{type:'BACK'}:{type:'NODE',destinationId:target.id,navigation:'NAVIGATE',transition:animated?{type:'SMART_ANIMATE',duration:.34,easing:{type:'EASE_OUT'}}:null,preserveScrollPosition:false};
  await node.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions:[action]}]);links++;
 }
 if(screens.splash)page.flowStartingPoints=[...page.flowStartingPoints,{nodeId:screens.splash.id,name:'3.2 样板 · 离线体验'}];
 return {section,links};
}
if(typeof __html__!=='undefined'){
 figma.showUI(__html__,{width:360,height:140});
 figma.ui.onmessage=async msg=>{
  if(msg.type!=='build')return;
  try{
   const result=await installVisualSample(msg.states,msg.images??{});
   figma.viewport.scrollAndZoomIntoView([result.section]);
   figma.ui.postMessage({text:`生成完成：${msg.states.length} 个样板画板与 ${result.links} 条点击连线。`});
  }catch(e){figma.ui.postMessage({text:'生成中断：'+e.message});}
 };
}
