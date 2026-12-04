/* 3.2 视觉样板。继续使用 3.0 的导航、账本、预算和备份。 */
const collection32=[
 {id:'berry',name:'草莓烘焙师',color:'berry',price:0,accessory:'莓果胸针'},
 {id:'matcha',name:'抹茶园丁',color:'matcha',price:0,accessory:'叶片挂件'},
 {id:'sailor',name:'海盐水手',color:'salt',price:10,accessory:'贝壳别针'},
 {id:'taro',name:'芋紫观星员',color:'taro',price:20,accessory:'星星吊坠'},
 {id:'peach',name:'蜜桃滑轮手',color:'peach',price:30,accessory:'轮滑徽章'},
 {id:'fortune',name:'朱红鼓手',color:'fortune',price:40,accessory:'元宝挂件'},
];
const rooms32=[
 {id:'window',name:'奶油窗边',tone:'peach',object:'台灯',on:'台灯亮起了',off:'台灯关上了'},
 {id:'moon',name:'海盐观星屋',tone:'salt',object:'星星灯',on:'星星灯亮起了',off:'星星灯熄灭了'},
 {id:'garden',name:'抹茶植物房',tone:'matcha',object:'小花盆',on:'幼苗开花了',off:'花瓣收拢了'},
];
const defaultLook32=()=>({wear:'berry',charm:'',room:'window',unlocked:['berry','matcha'],faves:[],lights:{},visits:0});
const validBase32=valid;
valid=value=>validBase32(value)&&(!Object.hasOwn(value,'look32')||validLook32(value.look32));
function validLook32(state){
 const outfits32=collection32.map(c=>c.id),roomIds=rooms32.map(r=>r.id);
 return state&&Array.isArray(state.unlocked)&&state.unlocked.every(id=>outfits32.includes(id))
 &&Array.isArray(state.faves)&&state.faves.every(id=>outfits32.includes(id))
 &&state.unlocked.includes(state.wear)&&(!state.charm||state.unlocked.includes(state.charm))
 &&roomIds.includes(state.room)&&state.lights&&typeof state.lights==='object'&&!Array.isArray(state.lights)
 &&Object.entries(state.lights).every(([id,on])=>roomIds.includes(id)&&typeof on==='boolean')&&int(state.visits);
}
if(Object.hasOwn(data,'look32')&&!validLook32(data.look32))delete data.look32;
function personalize32(d){
 const initial=defaultLook32();
 if(d.owned.includes('violet'))initial.unlocked.push('taro');
 initial.wear={classic:'berry',sprout:'matcha',violet:'taro'}[d.outfit]??'berry';
 return {...initial,...d.look32};
}
const look32=()=>personalize32(data);
const demo32={pet:0,bill:false,look:'taro',charm:'',room:'moon'};
let try32=null,filter32=false;
const findOutfit32=id=>collection32.find(o=>o.id===id)??collection32[0];
const findRoom32=id=>rooms32.find(r=>r.id===id)??rooms32[0];
const ill32=(id,alt='')=>`<img class="cat32" src="assets/sample-32/${id}.webp" data-asset="${id}" alt="${alt}">`;
const swatch32=(id,tone='')=>`<span class="swatch32 ${tone}" aria-hidden="true">${({berry:'♥',matcha:'❋',sailor:'✧',taro:'✦',peach:'◆',fortune:'●'})[id]}</span>`;
const sampleButton=(label,action,style='soft',destination='')=>btn(label,'sample32:'+action,style,destination);
const introParts32=[
 {title:'一封喵星来信',desc:'窗台上，一只黑猫带着一本空白手账，等你把它翻开。',tone:'berry',art:'berry'},
 {title:'今天的草莓牛奶',desc:'替小猫记下 6.50 元，看看一笔开销如何进入手账。',tone:'matcha',art:'matcha'},
 {title:'穿喜欢的衣服回家',desc:'选一套试穿，再给小猫挑一个住处。',tone:'taro',art:'taro'},
];
function intro32(i){
 const p=introParts32[i],next=i===2?'setup':'guide'+(i+2);
 const interaction=i===0?sampleButton(demo32.pet?'小猫蹭了蹭你的手':'摸摸小猫','pet','soft'):
  i===1?sampleButton(demo32.bill?'体验账单已记好 · 支出 ¥6.50':'记一笔 · ¥6.50','demoBill','soft'):
  `<div class="options32" aria-label="试穿">${['taro','sailor','peach'].map(id=>sampleButton(findOutfit32(id).name,'demoLook:'+id,demo32.look===id?'chosen32':'soft')).join('')}</div>
  <div class="options32" aria-label="选择小屋">${rooms32.map(r=>sampleButton(r.name,'demoRoom:'+r.id,demo32.room===r.id?'chosen32':'soft')).join('')}</div>`;
 return `<div class="story32"><div class="line storytop32"><span>招财喵手账</span>${nav('跳过引导','setup','quiet')}</div>
 <div class="storyart32 ${p.tone}"><span class="halo32"></span><span class="orbit32 orbit-left32">✦</span><span class="orbit32 orbit-right32">✧</span>
 ${i===2?`<span class="storyroom32 tag">${findRoom32(demo32.room).name}</span>`:''}${ill32(i===2?demo32.look:p.art,i===2?findOutfit32(demo32.look).name:p.title)}</div>
 <div class="storycopy32"><p class="steps32">${['01 来信','02 记账','03 回家'].map((s,j)=>`<span class="${j===i?'current32':''}">${s}</span>`).join('')}</p>
 <h1>${p.title}</h1><p>${p.desc}</p></div>
 <div class="storyactions32">${interaction}${i===1?'<small>体验记录单独保存于引导过程中。</small>':''}</div>
 <div class="line storyfoot32">${nav('上一步',i===0?'splash':'guide'+i,'soft')}${i===2?sampleButton('带小猫回家','finishStory','primary','setup'):nav('下一步',next,'primary')}</div></div>`;
}
screens.home=()=>{
 const daily=data.bills.filter(x=>x.date===today),wear=findOutfit32(look32().wear);
 return `<section class="ledger32"><div class="ledgerline32"><div><span>今天的手账</span><p>${Number(today.slice(5,7))} 月 · 可用预算</p></div></div>
 <div class="amount">${yuan(data.limit-spending())}</div>
 ${ill32(wear.id,wear.name)}
 ${btn('＋ 记一笔','entry','primary','entry')}
 <div class="ledgerseam32"><span>今日支出 <b>${yuan(sum(daily.filter(x=>x.type==='out')))}</b></span><span>今日收入 <b>${yuan(sum(daily.filter(x=>x.type==='in')))}</b></span></div></section>
 <div class="shortcuts32">${[['⌕','搜索账单','search'],['▦','消费日历','calendar'],['▥','月度报告','report']].map(([g,l,t])=>nav(`<span aria-hidden="true">${g}</span>${l}`,t,'shortcut32')).join('')}</div>
 ${heading('最近账单')}${rowBills(order(data.bills).slice(0,8))}`;
};
screens.splash=()=>`<div class="launch32 berry"><span class="orbit32 orbit-left32">✦</span><span class="orbit32 orbit-right32">✧</span>${ill32('fortune','朱红鼓手')}</div><h1>招财喵</h1><p>今天，也给生活攒一点喜欢。</p><div class="links">${nav('拆开喵星来信','guide1','primary')}${nav('跳过引导','setup','quiet')}</div>`;
for(let i=0;i<3;i++)screens['guide'+(i+1)]=()=>intro32(i);
const roomStage32=(room,wear,light,charm)=>`<div class="roomstage32 ${room.tone} ${light?'lit32':''}">
 <div class="window32"><span class="star32">✧</span><span class="star32">✦</span><span class="star32">✧</span></div><div class="floor32"></div><div class="rug32"></div>
 <div aria-hidden="true" class="furniture32 ${room.id}"><span></span></div>${ill32(wear.id,wear.name)}${charm?swatch32(charm,'charm32'):''}
 </div>`;
screens.house=()=>{
 const p=look32(),room=findRoom32(p.room),wear=findOutfit32(p.wear),light=Boolean(p.lights[room.id]);
 return `<div class="line roomtitle32"><div><h2>${room.name}</h2><small>${light?room.on:room.off}</small></div><span class="coin32">元宝 ${data.coins}</span></div>
 ${roomStage32(room,wear,light,p.charm)}
 <div class="grid">${sampleButton(light?'收起'+room.object:'互动 · '+room.object,'furniture','primary')}${nav('去衣帽间','wardrobe','soft')}</div>
 ${heading('切换房间')}<div class="options32">${rooms32.map(r=>sampleButton(r.name,'room:'+r.id,r.id===room.id?'chosen32':'soft')).join('')}</div>
 <div class="list">${menu('成就图鉴','achievements')}${menu('省钱挑战','challenges')}</div>`;
};
screens.wardrobe=()=>{
 const p=look32(),draft=try32??{wear:p.wear,charm:p.charm},wear=findOutfit32(draft.wear),unlocked=p.unlocked.includes(wear.id);
 const cards=(filter32?collection32.filter(c=>p.faves.includes(c.id)):collection32);
 return `<div class="fitting32 ${wear.color}"><div class="fittingcopy32"><span class="tag">试衣镜</span><h2>${wear.name}</h2><p>${draft.charm?'已搭配 '+findOutfit32(draft.charm).accessory:'未搭配饰品'}</p></div>${ill32(wear.id,wear.name)}${draft.charm?swatch32(draft.charm,'charm32'):''}</div>
 <div class="ward-actions32">${unlocked?sampleButton('保存穿搭','wear','primary'):sampleButton('解锁 · '+wear.price+' 元宝','unlock','primary')}${sampleButton(p.faves.includes(wear.id)?'取消收藏':'收藏','favorite','soft')}${nav('去小屋','house','soft')}</div>
 ${heading('衣橱',sampleButton(filter32?'查看全部':'只看收藏','filter','quiet'))}
 ${cards.length?`<div class="costumes32">${cards.map(c=>`<button class="lookcard32 ${c.color}" data-action="sample32:try:${c.id}" aria-pressed="${wear.id===c.id}">${ill32(c.id,'')}<strong>${c.name}</strong><small>${p.unlocked.includes(c.id)?'已拥有':c.price+' 元宝'}</small></button>`).join('')}</div>`:'<p class="empty">还没有收藏的装扮。</p>'}
 ${heading('混搭配饰')}<div class="options32"><div class="options32">${sampleButton('不戴饰品','charm:',!draft.charm?'chosen32':'soft')}${collection32.filter(c=>p.unlocked.includes(c.id)).map(c=>sampleButton(c.accessory,'charm:'+c.id,draft.charm===c.id?'chosen32':'soft')).join('')}</div></div>`;
};
screens.profile=()=>{
 const p=look32(),wear=findOutfit32(p.wear);
 return `<section class="profile32 ${wear.color}"><span class="tag">我的手账</span><h2>${esc(data.nickname)}</h2><p>穿着${wear.name}的招财喵</p>${nav('编辑资料','identity','soft')}${ill32(wear.id,wear.name)}</section>
 <div class="grid profilemetrics32"><div class="card"><strong>${p.unlocked.length}</strong><small>已解锁装扮</small></div><div class="card"><strong>${data.rewarded.length}</strong><small>已完成挑战</small></div></div>
 <div class="grid profilelinks32">${nav('衣帽间','wardrobe','soft')}${nav('猫咪小屋','house','soft')}</div>
 <div class="list">${menu('账户管理','accounts')}${menu('我的收藏','favorites')}${menu('成就图鉴','achievements')}${menu('提醒与隐私','settings')}${menu('备份与恢复','backup')}</div>`;
};
titles.wardrobe='猫咪衣帽间';
const sampleRender32=render;
render=(keep=false)=>{
 sampleRender32(keep);
 if(active==='home'){
  $('header .quiet')?.replaceWith(Object.assign(document.createElement('span'),{className:'date32',textContent:`${Number(today.slice(5,7))} 月 ${Number(today.slice(-2))} 日`}));
 }
};
function celebrate32(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const box=document.createElement('div');box.className='celebrate32';box.setAttribute('aria-hidden','true');
 for(let i=0;i<15;i++){const s=document.createElement('i');s.textContent=i%2?'✦':'•';s.style.setProperty('--angle',i*24+'deg');s.style.setProperty('--distance',70+i%4*20+'px');s.style.setProperty('--piece',['#d54e67','#7870ae','#397957','#c05b26','#edaa33'][i%5]);box.append(s);}
 app.append(box);setTimeout(()=>box.remove(),750);
}
function apply32(change){
 const success=commit(d=>{d.look32=personalize32(d);change(d.look32,d);});
 if(success){try32=null;render(true);}return success;
}
const originalOnly32=only;
only=action=>{
 if(!action.startsWith('sample32:')){if(action.startsWith('nav:')&&active==='wardrobe')try32=null;originalOnly32(action);return;}
 const [,verb,id='']=action.split(':'),p=look32(),draft=try32??{wear:p.wear,charm:p.charm},outfit=findOutfit32(draft.wear);
 if(verb==='pet'){demo32.pet++;render();celebrate32();}
 if(verb==='demoBill'){demo32.bill=true;render();celebrate32();}
 if(verb==='demoLook'){demo32.look=id;render();}
 if(verb==='demoRoom'){demo32.room=id;render();}
 if(verb==='finishStory'&&apply32(state=>{state.wear=demo32.look;state.room=demo32.room;if(!state.unlocked.includes(state.wear))state.unlocked.push(state.wear);})){show('setup');celebrate32();}
 if(verb==='try'){try32={...draft,wear:id};render(true);}
 if(verb==='charm'){try32={...draft,charm:id};render(true);}
 if(verb==='filter'){filter32=!filter32;render(true);}
 if(verb==='favorite'&&apply32(state=>{state.faves=state.faves.includes(outfit.id)?state.faves.filter(x=>x!==outfit.id):[...state.faves,outfit.id];})){try32=draft;render(true);notify(p.faves.includes(outfit.id)?'已取消收藏':'已收藏装扮');}
 if(verb==='unlock'){
  if(p.unlocked.includes(outfit.id))return;
  if(data.coins<outfit.price){notify('元宝不足，可在省钱星球完成挑战');return;}
  if(apply32((state,d)=>{state.unlocked.push(outfit.id);d.coins-=outfit.price;})){try32=draft;render(true);celebrate32();notify('装扮已解锁');}
 }
 if(verb==='wear'&&p.unlocked.includes(draft.wear)&&apply32(state=>{state.wear=draft.wear;state.charm=draft.charm;})){celebrate32();notify('已保存穿搭');}
 if(verb==='room')apply32(state=>{state.room=id;});
 if(verb==='furniture'&&apply32(state=>{state.lights[state.room]=!state.lights[state.room];state.visits++;})){if(!p.lights[p.room])celebrate32();}
};
app.addEventListener('pointermove',e=>{
 if(!active.startsWith('guide')||!intros.includes(active)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const pane=$('.storyart32'),rect=pane?.getBoundingClientRect();if(!rect)return;
 pane.style.setProperty('--px',Math.max(-12,Math.min(12,(e.clientX-rect.x-rect.width/2)/12))+'px');
 pane.style.setProperty('--py',Math.max(-10,Math.min(10,(e.clientY-rect.y-rect.height/2)/14))+'px');
});
const oldCapture32=window.__UI_CAPTURE__.reset;
window.__UI_CAPTURE__.reset=()=>{try32=null;filter32=false;Object.assign(demo32,{pet:0,bill:false,look:'taro',charm:'',room:'moon'});oldCapture32();};
const sampleStates32=['splash','guide1','guide2','guide3','home','wardrobe','house','profile'];
const sampleFrame32=(id,label,base,change=()=>{})=>({id,label,go(){
 const old=window.__UI_CAPTURE__.states.find(s=>s.id===base);
 old.go();change();render();
 const choices={
  'sample32:pet':'story-pet',
  'sample32:demoBill':'story-receipt',
  'sample32:demoLook:sailor':id==='story-sailor'?'guide3':'story-sailor',
  'sample32:demoRoom:moon':'story-sailor',
  'sample32:try:taro':'wardrobe-taro',
  'sample32:try:berry':'wardrobe',
  'sample32:favorite':'wardrobe-taro',
  'sample32:room:moon':'house-lit',
  'sample32:furniture':id==='house-lit'?'house':'house-lit'
 };
 for(const el of $$32('[data-action]')){
  const target=choices[el.dataset.action];
  if(target&&target!==id)el.dataset.nav=target;
 }
}});
const $$32=selector=>Array.from(app.querySelectorAll(selector));
window.__UI_CAPTURE__.sample=[
 ...sampleStates32.map(id=>sampleFrame32(id,titles[id],id)),
 sampleFrame32('story-pet','引导 · 小猫回应','guide1',()=>{demo32.pet=1;}),
 sampleFrame32('story-receipt','引导 · 体验账单','guide2',()=>{demo32.bill=true;}),
 sampleFrame32('story-sailor','引导 · 海盐试穿','guide3',()=>{demo32.look='sailor';demo32.room='moon';}),
 sampleFrame32('wardrobe-taro','衣帽间 · 观星试穿','wardrobe',()=>{try32={wear:'taro',charm:'matcha'};}),
 sampleFrame32('house-lit','小屋 · 星星灯亮起','house',()=>{data.look32={...defaultLook32(),room:'moon',lights:{moon:true}};}),
];
render();
