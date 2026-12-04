/* 3.3 phase two, following the approved A reference. */
const sample33Tones=['berry','sky','apple','lilac','peach','lemon'];
const sample33Rooms={sun:'柠檬窗边',dream:'晴空阁楼'};
const sample33Outfits=Object.fromEntries(art33.variants.map(([id,name,_,color],i)=>[id,{name,color,tone:sample33Tones[i],price:i<2?0:i*10,accessory:['莓果别针','云朵徽章','叶片胸针','星星吊坠','铅笔发夹','小灯笼'][i]}]));
const sample33Initial=()=>({wear:'berry',charm:'',owned:['berry','racer'],favorites:[],room:'sun',lamps:{},notes:0,reduced:false});
const new33=()=>({pet:0,receipt:false,coin:false,wear:'night',room:'sun'});
let story33=new33(),draft33=null,favorites33=false;
const motionQuery33=matchMedia('(prefers-reduced-motion: reduce)');
const read33=()=>data.look33??sample33Initial();
const save33=change=>commit(d=>{d.look33??=sample33Initial();change(d.look33,d);});
const validBase33=valid;
valid=d=>validBase33(d)&&(!Object.hasOwn(d,'look33')||check33(d.look33));
function check33(o){
 const wardrobe=Object.keys(sample33Outfits);
 return o&&Array.isArray(o.owned)&&o.owned.every(i=>wardrobe.includes(i))&&o.owned.includes(o.wear)
  &&(!o.charm||o.owned.includes(o.charm))&&Array.isArray(o.favorites)&&o.favorites.every(i=>wardrobe.includes(i))
  &&Object.keys(sample33Rooms).includes(o.room)&&o.lamps&&typeof o.lamps==='object'&&!Array.isArray(o.lamps)
  &&Object.entries(o.lamps).every(([k,v])=>Object.hasOwn(sample33Rooms,k)&&typeof v==='boolean')
  &&Number.isSafeInteger(o.notes)&&o.notes>=0&&typeof o.reduced==='boolean';
}
if(Object.hasOwn(data,'look33')&&!check33(data.look33))delete data.look33;
const pick33=(label,action,style='p33-soft',target='')=>btn(label,'s33:'+action,style,target);
const choice33=(label,action,selected,style='p33-soft')=>
 pick33(label,action,selected?'p33-selected':style).replace('<button ','<button aria-pressed="'+selected+'" ');
const glyph33=(id,size=28)=>art33.icons[id]?.replace(/ width="36" height="36"/,` width="${size}" height="${size}"`)??'';
function artNode33(markup,id){
 return markup.replace('<svg ',`<svg class="s33-art" data-name="${id}" aria-hidden="true" `);
}
const costumeBoxes33={
 berry:'101 5 326 485',racer:'612 41 322 467',leaf:'1067 54 401 436',
 night:'40 522 426 471',campus:'596 547 336 446',lantern:'1067 537 387 463'
};
const costumesUrl33=URL.createObjectURL(new Blob([
 Uint8Array.from(atob(art33.wardrobe),c=>c.charCodeAt(0))
],{type:'image/webp'}));
const cat33=(id='mochi')=>costumeBoxes33[id]
 ?`<svg class="s33-art s33-costume" data-name="${id}" aria-hidden="true" viewBox="${costumeBoxes33[id]}" width="256" height="256"><image href="${costumesUrl33}" width="1536" height="1024"/></svg>`
 :artNode33(art33.ip.mochi,id);
const roomSvg33=room=>artNode33(art33.rooms[room],room==='dream'?'手绘观星阁楼':'手绘柠檬窗边');
const label33=id=>sample33Outfits[id]?.name??'圆团';
const coin33=`<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#ffe36c" stroke="#39294f" stroke-width="2.7"/><path d="M13 15q2 1 4 1 3-8 7 0 3 0 5-2-1 11-8 11-7 0-8-10Z" fill="#fff9e3" stroke="#39294f" stroke-width="1.7"/><path d="M10 13q1-2 3-3" stroke="#fffdf6" stroke-width="2" stroke-linecap="round"/></svg>`;
const sparkle33=`<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path d="M14 2Q15 12 26 14 15 16 14 26 12 16 2 14 12 12 14 2Z" fill="#fffdf6" stroke="#39294f" stroke-width="1.8"/></svg>`;
function celebrate33(host=$('main')){
 if(!host||read33().reduced||motionQuery33.matches)return;
 const burst=document.createElement('div');burst.className='p33-burst';burst.ariaHidden='true';
 for(let j=0;j<8;j++){const piece=document.createElement('i');piece.style.setProperty('--turn',j*45+'deg');piece.innerHTML=j%2?coin33:sparkle33;burst.append(piece);}
 host.append(burst);setTimeout(()=>burst.remove(),650);
}
const destinations33=['guide1','guide2','guide3','guide4','guide5','guide6'];
intros.splice(0,intros.length,'splash',...destinations33,'setup');
function storyHeader33(i){
 return `<div class="p33-storytop"><span class="p33-mark">招财喵</span><nav class="p33-dots" aria-label="引导进度">${destinations33.map((x,j)=>j===i?`<span aria-current="step" aria-label="第 ${j+1} 幕"></span>`:nav(`<span class="p33-sr">第 ${j+1} 幕</span>`,x,'p33-dot')).join('')}</nav>${nav('跳过引导','setup','p33-text')}</div>`;
}
function chapter33(i,title,hint,scene,foot=''){
 return `<div class="p33-chapter p33-chapter-${i}">${storyHeader33(i)}<div class="p33-chapter-title"><small>0${i+1} / 06</small><h1>${title}</h1><p>${hint}</p></div>${scene}
 <div class="p33-storyfoot">${nav('‹ 上一步',i===0?'splash':destinations33[i-1],'p33-soft')}${foot||nav('继续 ›',destinations33[i+1],'p33-cta')}</div></div>`;
}
const title33={splash:'招财喵 · 品牌启动',guide1:'01 · 与圆团相遇',guide2:'02 · 体验记账',guide3:'03 · 投一枚金币',guide4:'04 · 试穿',guide5:'05 · 选择小屋',guide6:'06 · 带圆团出发',home:'账单',wardrobe:'衣帽间',house:'猫咪小屋',profile:'我的'};
const coverMascotUrl33=URL.createObjectURL(new Blob([
 Uint8Array.from(atob(art33.coverMascot),c=>c.charCodeAt(0))
],{type:'image/webp'}));
function storefront33(){
 return `<div class="p33-splash p33-cover p33-campus-cover">
 <header class="p33-cover-brand"><div class="p33-cover-lockup"><i aria-hidden="true"></i><h1>招财喵</h1><i aria-hidden="true"></i></div><p>大学生的记账与攒钱手账</p></header>
 <div class="p33-cover-art" aria-hidden="true">
  ${art33.coverScene.replace('<svg ','<svg class="p33-cover-scene" ')}
  <svg class="p33-cover-cat" viewBox="70 26 273 295" width="273" height="295"><image href="${coverMascotUrl33}" width="1536" height="1024"/></svg>
  <span class="p33-floatcoin">${coin33}</span>
  <span class="p33-spark a">${sparkle33}</span>
 </div>
 <div class="p33-cover-entry">${nav('拆开喵星来信','guide1','p33-cta')}${nav('跳过引导','setup','p33-text')}</div>
 </div>`;
}
screens.splash=storefront33;
screens.guide1=()=>chapter33(0,'窗台来了一只猫','点一下圆团，它会向你打招呼。',
 `<div class="p33-meet-scene"><span class="p33-windowarch"></span>${pick33(cat33()+'<span class="p33-sr">摸摸圆团</span>','pet','p33-pet '+(story33.pet?'p33-petted':''))}<span class="p33-speech">${story33.pet?'喵！很高兴认识你。':'你好，我叫圆团！'}</span></div>`);
screens.guide2=()=>chapter33(1,'今天喝了什么？','试着记一笔草莓牛奶，体验记录会留在引导里。',
 `<div class="p33-demo-receipt"><div class="p33-receipt-top">${glyph33('entry',40)}<div><h2>草莓牛奶</h2><small>食堂小卖部 · 餐饮</small></div><strong>¥6.50</strong></div>
 <div class="p33-receipt-bottom">${story33.receipt?'<strong class="p33-stamp">已记好</strong>':pick33('记下这笔','receipt','p33-cta')}</div></div><div class="p33-receipt-cat">${cat33('berry')}</div>`);
screens.guide3=()=>chapter33(2,'把愿望装进口袋','把这枚金币拖进愿望罐，也可以点击金币存入。',
 `<div class="p33-savings-scene"><span class="p33-speech">${story33.coin?'体验愿望 +1 金币':'毕业旅行基金'}</span><div class="p33-jar" data-coin-target>${glyph33('savings',113)}${story33.coin?'<strong>1 枚</strong>':'<small>还没有存入</small>'}</div>
 ${story33.coin?'<div class="p33-coin-used">已存入体验愿望</div>':`<button class="p33-coin-drag" data-coin-control aria-label="存入体验金币" data-action="s33:coin">${coin33}</button>`}</div>`);
screens.guide4=()=>chapter33(3,'挑一套出门的衣服','先试穿，出发时会保留你的选择。',
 `<div class="p33-fitting-stage ${sample33Outfits[story33.wear].tone}">${cat33(story33.wear)}<strong>${label33(story33.wear)}</strong></div><div class="p33-mini-choices">${['berry','racer','night'].map(i=>choice33(label33(i),'demoWear:'+i,story33.wear===i)).join('')}</div>`);
screens.guide5=()=>chapter33(4,'圆团住在哪里？','翻看两种小屋，选好后可以随时切换。',
 `<div class="p33-room-choose rail">${Object.entries(sample33Rooms).map(([id,name])=>`<article>${choice33(roomSvg33(id)+`<span>${id===story33.room?'已选 · ':''}${name}</span>`,'demoRoom:'+id,story33.room===id,'p33-room-option') .replace('class="','class="p33-room-option ')}</article>`).join('')}</div>`);
screens.guide6=()=>chapter33(5,'带圆团去记账','体验账单和金币已留在引导中。选中的衣服和房间会跟你一起出发。',
 `<div class="p33-trip-scene">${sparkle33}${cat33(story33.wear)}<div><strong>${label33(story33.wear)}</strong><span>${sample33Rooms[story33.room]}</span></div></div>`,
 pick33('带圆团出发','finish','p33-cta','setup'));
screens.home=()=>{
 const spend=spending(),left=data.limit-spend,pct=Math.min(100,Math.max(0,spend/data.limit*100));
 const items=[['entry','搜索账单','search'],['calendar','消费日历','calendar'],['report','月度报告','report']];
 return `<section class="p33-ledger"><div class="p33-ledger-content"><p>本月可用</p><strong class="amount">${yuan(left)}</strong><div class="p33-budget-track"><span style="width:${pct}%"></span></div><small>已用 ${yuan(spend)} / ${yuan(data.limit)}</small></div>
 <div class="p33-ledger-cat">${cat33(read33().wear)}</div><div class="p33-add-row">${btn(glyph33('entry',21)+' 记一笔','entry','p33-cta','entry')}</div></section>
 <div class="p33-tools">${items.map(([icon,label,target])=>nav(glyph33(icon,26)+label,target,'p33-tool')).join('')}</div>
 ${heading('最近账单')}${rowBills(order(data.bills).slice(0,8))}`;
};
function lookDraft33(){const p=read33();return draft33??{wear:p.wear,charm:p.charm};}
screens.wardrobe=()=>{
 const p=read33(),d=lookDraft33(),w=sample33Outfits[d.wear],unlocked=p.owned.includes(d.wear);
 return `<section class="p33-wardhero ${w.tone}"><div class="p33-mirror">${cat33(d.wear)}${d.charm?'<span class="p33-accessory">'+glyph33('favorite',20)+'</span>':''}</div><div class="p33-wardcopy"><small>试衣镜</small><h2>${w.name}</h2><p>${d.charm?sample33Outfits[d.charm].accessory:'可搭配已拥有的配饰'}</p>
 ${pick33(p.favorites.includes(d.wear)?'取消收藏':'收藏装扮','favorite','p33-soft')}</div></section>
 <div class="p33-inline">${unlocked?pick33('保存穿搭','wear','p33-cta'):pick33('解锁 · '+w.price+' 元宝','unlock','p33-cta')}${nav('去小屋','house','p33-soft')}<small>元宝 ${data.coins}</small></div>
 ${heading('装扮衣橱',pick33(favorites33?'显示全部':'只看收藏','filter','p33-text'))}
 <div class="p33-wardrail rail">${Object.entries(sample33Outfits).filter(([id])=>!favorites33||p.favorites.includes(id)).map(([id,v])=>`<article>${pick33(cat33(id)+`<strong>${v.name}</strong><small>${p.owned.includes(id)?'已拥有':v.price+' 元宝'}</small>`,'try:'+id,'p33-fit-card '+v.tone+(id===d.wear?' chosen':''))}</article>`).join('')||'<p>收藏的装扮会出现在这里。</p>'}</div>
 ${heading('混搭配饰')}<div class="p33-mini-choices">${pick33('不戴配饰','charm:',d.charm?'p33-soft':'p33-selected')}${p.owned.map(id=>pick33(sample33Outfits[id].accessory,'charm:'+id,d.charm===id?'p33-selected':'p33-soft')).join('')}</div>`;
};
screens.house=()=>{
 const p=read33(),on=Boolean(p.lamps[p.room]);
 return `<div class="p33-housetitle"><div><p>圆团的住处</p><h2>${sample33Rooms[p.room]}</h2></div><span>元宝 ${data.coins}</span></div>
 <section class="p33-room ${p.room} ${on?'lit':''}">${roomSvg33(p.room)}<button type="button" class="p33-roomcat" data-action="s33:room-pet" aria-label="摸摸小屋里的圆团">${cat33(p.wear)}</button>
 ${pick33('<span class="p33-sr">'+(on?'关星灯':'开星灯')+'</span>','lamp','p33-lamp')}${pick33('<span class="p33-sr">翻阅小屋手账</span>','notebook','p33-notebook')}</section>
 <p class="p33-house-status" role="status">${on?'星灯亮着':'星灯关着'} · ${p.notes?'翻阅手账 '+p.notes+' 次':'试试星灯和桌上的手账'}</p>
 <div class="p33-inline">${Object.entries(sample33Rooms).map(([id,label])=>pick33(label,'room:'+id,p.room===id?'p33-selected':'p33-soft')).join('')}${nav('衣帽间','wardrobe','p33-cta')}</div>
 <div class="list">${menu('成就图鉴','achievements')}${menu('省钱挑战','challenges')}</div>`;
};
screens.profile=()=>{
 const p=read33();return `<div class="p33-passport"><div><small>手账主人</small><h2>${esc(data.nickname)}</h2>${nav('编辑资料','identity','p33-soft')}</div>${cat33(p.wear)}<span class="p33-passport-star">${sparkle33}</span></div>
 <div class="p33-profile-meta"><div><strong>${p.owned.length}</strong><small>已拥有装扮</small></div><div><strong>${data.rewarded.length}</strong><small>挑战成就</small></div><div><strong>${p.favorites.length}</strong><small>装扮收藏</small></div></div>
 <div class="p33-tools profile-tools">${nav(glyph33('wardrobe')+'衣帽间','wardrobe','p33-tool')}${nav(glyph33('home')+'猫咪小屋','house','p33-tool')}${nav(glyph33('report')+'数据报告','report','p33-tool')}</div>
 <div class="list">${menu('账户管理','accounts')}${menu('我的收藏','favorites')}${menu('成就图鉴','achievements')}${menu('提醒与隐私','settings')}${menu('备份与恢复','backup')}${pick33((p.reduced?'开启':'减少')+'动态效果','motion','p33-soft')}</div>`;
};
titles['house-notebook']='小屋手账';
screens['house-notebook']=()=>{
 const p=read33();
 return `<section class="hero lilac"><small>${sample33Rooms[p.room]}</small><h2>圆团的小屋手账</h2><p>已翻阅 ${p.notes} 次</p></section><section class="card"><h3>今天的小屋</h3><p>${p.lamps[p.room]?'星灯亮着':'星灯关着'} · 正穿着${label33(p.wear)}</p>${btn('回到小屋','back','p33-cta')}</section>`;
};
function refreshWardrobe33(){
 const rail=$('.p33-wardrail, .p33-room-choose'),left=rail?.scrollLeft??0;
 const focused=document.activeElement?.dataset?.action;
 render(true);
 const next=$('.p33-wardrail, .p33-room-choose');
 if(next)next.scrollLeft=left;
 if(focused)app.querySelector('[data-action="'+CSS.escape(focused)+'"]')?.focus({preventScroll:true});
}
const catPages33=new Set(['house','wardrobe']);
function sameNavigationLevel33(current,next){
 return catPages33.has(current)&&catPages33.has(next);
}
const backBefore33=back;
back=()=>{
 if(!entry&&active==='wardrobe')draft33=null;
 backBefore33();
};
const baseOnly33=only;
only=action=>{
 if(!action.startsWith('s33:')){if(active==='wardrobe'&&action.startsWith('nav:'))draft33=null;baseOnly33(action);return;}
 const [,verb,id='']=action.split(':'),p=read33(),d=lookDraft33(),wear=sample33Outfits[d.wear];
 const update=(change,celebrate=false)=>{if(save33(change)){refreshWardrobe33();if(celebrate)celebrate33();}};
 if(verb==='pet'){story33.pet++;render(true);celebrate33();}
 if(verb==='receipt'){story33.receipt=true;render(true);celebrate33();}
 if(verb==='coin'&&!story33.coin){story33.coin=true;render(true);celebrate33();}
 if(verb==='demoWear'){story33.wear=id;render(true);}
 if(verb==='demoRoom'){story33.room=id;refreshWardrobe33();}
 if(verb==='finish'&&save33(state=>{state.wear=story33.wear;state.room=story33.room;if(!state.owned.includes(story33.wear))state.owned.push(story33.wear);})){show('setup');celebrate33();}
 if(verb==='try'){draft33={...d,wear:id};refreshWardrobe33();}
 if(verb==='charm'){draft33={...d,charm:id};refreshWardrobe33();}
 if(verb==='filter'){favorites33=!favorites33;refreshWardrobe33();}
 if(verb==='favorite')update(s=>{s.favorites=s.favorites.includes(d.wear)?s.favorites.filter(x=>x!==d.wear):[...s.favorites,d.wear];},true);
 if(verb==='wear'&&p.owned.includes(d.wear)){update(s=>{s.wear=d.wear;s.charm=d.charm;},true);notify('穿搭已保存，去小屋也会穿着这一套');}
 if(verb==='unlock'){
  if(p.owned.includes(d.wear))return;
  if(data.coins<wear.price){notify('元宝不足，可通过省钱挑战获得');return;}
  update((s,book)=>{s.owned.push(d.wear);book.coins-=wear.price;},true);
 }
 if(verb==='room')update(s=>s.room=id);
 if(verb==='lamp')update(s=>s.lamps[s.room]=!s.lamps[s.room],!p.lamps[p.room]);
 if(verb==='notebook'&&save33(s=>s.notes+=1))show('house-notebook');
 if(verb==='motion')update(s=>s.reduced=!s.reduced);
};
const baseRender33=render;
render=(keep=false)=>{
 baseRender33(keep);
 app.classList.add('sample33');app.classList.toggle('p33-reduced',read33().reduced);
 if(active==='home')$('.head .quiet')?.remove();
 const nav33={home:'entry',budget:'budget',goal:'savings',planet:'checkin',profile:'wallet'};
 for(const tabButton of app.querySelectorAll('.nav button')){
  const key=tabButton.dataset.nav,svg=tabButton.querySelector('svg');if(svg&&nav33[key])svg.outerHTML=glyph33(nav33[key],24);
 }
};
let coinDrag33=null;
app.addEventListener('pointerdown',e=>{
 const control=e.target.closest('[data-coin-control]');if(!control)return;
 e.stopImmediatePropagation();coinDrag33={control,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
 control.setPointerCapture(e.pointerId);
},true);
app.addEventListener('pointermove',e=>{
 const drag=coinDrag33;if(!drag||drag.id!==e.pointerId)return;
 const x=e.clientX-drag.x,y=e.clientY-drag.y;
 if(Math.hypot(x,y)>8)drag.moved=true;
 if(drag.moved)drag.control.style.transform=`translate(${x}px,${y}px)`;
});
function drop33(e){
 const drag=coinDrag33;if(!drag||drag.id!==e.pointerId)return;coinDrag33=null;
 drag.control.style.transform='';
 if(!drag.moved||e.type==='pointercancel')return;
 suppressClick=true;setTimeout(()=>suppressClick=false,120);
 const box=$('[data-coin-target]')?.getBoundingClientRect();
 if(box&&e.clientX>=box.left&&e.clientX<=box.right&&e.clientY>=box.top&&e.clientY<=box.bottom){only('s33:coin');}
}
app.addEventListener('pointerup',drop33);app.addEventListener('pointercancel',drop33);
const resetBase33=__UI_CAPTURE__.reset;
const frame33=(id,label,base=id,change=()=>{})=>({id,label,go(){
 resetBase33();story33=new33();draft33=null;favorites33=false;active=base;
 change();render();
 const links={'s33:pet':'story-pet','s33:receipt':'story-receipt','s33:coin':'story-coin','s33:finish':'setup','s33:try:night':'wardrobe-night','s33:try:berry':'wardrobe','s33:lamp':id==='house-lit'?'house':'house-lit'};
 for(const el of app.querySelectorAll('[data-action]'))if(links[el.dataset.action]&&links[el.dataset.action]!==id)el.dataset.nav=links[el.dataset.action];
 const coin=$('[data-coin-control]');if(coin){coin.dataset.drag='story-coin';coin.dataset.direction='TOP';}
}});
__UI_CAPTURE__.sample33=[
 ...Object.entries(title33).map(([id,label])=>frame33(id,label)),
 frame33('story-pet','相遇 · 圆团回应','guide1',()=>story33.pet=1),
 frame33('story-receipt','记账 · 已记好','guide2',()=>story33.receipt=true),
 frame33('story-coin','攒钱 · 金币存入','guide3',()=>story33.coin=true),
 frame33('wardrobe-night','衣帽间 · 星酥试穿','wardrobe',()=>draft33={wear:'night',charm:'berry'}),
 frame33('house-lit','小屋 · 亮灯','house',()=>data.look33={...sample33Initial(),lamps:{sun:true}}),
 frame33('setup','引导 · 初始设置','setup'),
 frame33('entry','账单 · 记一笔','home',()=>openEntry()),
 frame33('result','账单 · 保存结果','result'),
];
render();
