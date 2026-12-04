/* Approved receipt, sticker calendar and wardrobe interaction pass. */
const dateText34=d=>d.slice(5).replace(/^0/,'').replace('-0','-').replace('-',' 月 ')+' 日';
const motion34=()=>!read33().reduced&&!motionQuery33.matches;
const stickerPaths34=[
 '<path d="M5 16h26q-2 13-13 13T5 16Z" fill="#ffafcb"/><path d="M8 16q0-5 5-5 1-5 6-4 5 0 5 5 4 0 4 4" fill="#ffe36c"/><path d="M14 5l2-2m7 3 2-3" fill="none"/>',
 '<rect x="5" y="8" width="26" height="19" rx="5" fill="#a9e1ff"/><path d="M7 13h22v7H7z" fill="#fffdf6"/><path d="M18 13v7M9 27v3m18-3v3" fill="none"/>',
 '<path d="M10 11h16l-3 18H13Z" fill="#ffc18f"/><path d="M8 8h20v4H8zM20 8l4-5" fill="#fffdf6"/><path d="M15 22h1m4 2h1" fill="none"/>',
 '<path d="M4 9q7-3 14 2 7-5 14-2v17q-7-3-14 2-7-5-14-2Z" fill="#bfb0ff"/><path d="M18 11v17M8 15l6 1m8 0 6-1" fill="none"/>',
 '<path d="M6 12h24l-2 17H8Z" fill="#ffafcb"/><path d="M12 14V9a6 6 0 0 1 12 0v5" fill="none"/>',
 '<rect x="6" y="9" width="24" height="18" rx="5" fill="#bceb8d"/><path d="M15 18h6m-3-3v6" fill="none"/>'
];
const stamp34=b=>b.type==='in'?glyph33('wallet',23):`<svg class="j34-sticker" xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 36 36" aria-hidden="true"><g stroke="#39294f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${stickerPaths34[b.cat]??stickerPaths34[5]}</g></svg>`;
function dailyRows34(list){
 const groups=new Map();
 for(const b of order(list)){if(!groups.has(b.date))groups.set(b.date,[]);groups.get(b.date).push(b);}
 return [...groups].map(([date,rows])=>`<section class="j34-day-group"><div class="j34-day-heading"><strong>${dateText34(date)}</strong><small>${rows.length} 笔 · 支出 ${yuan(sum(rows.filter(b=>b.type==='out')))}</small></div>${rowBills(rows)}</section>`).join('');
}
screens.home=()=>{
 const used=spending(),daily=sum(data.bills.filter(b=>b.type==='out'&&b.date===today));
 return `<section class="j34-balance"><small>本月可用</small><strong class="amount" data-j34-balance>${yuan(data.limit-used)}</strong><p>今日支出 ${yuan(daily)}</p>${cat33(read33().wear)}</section>
 <section class="j34-quick"><div><strong>快速记账</strong><small>花了什么，随手记下</small></div>${btn('<span class="j34-ticket-icon">'+glyph33('entry',24)+'</span> 记一笔','entry','p33-cta','entry')}</section>
 <div class="j34-links">${nav('搜索账单','search','p33-soft')}${nav('消费日历','calendar','p33-soft')}${nav('更多工具','book-tools','p33-soft')}</div>
 ${heading('最近账单')}${dailyRows34(order(data.bills).slice(0,12))||'<p class="f33-empty-line">还没有账单。</p>'}`;
};
titles['book-tools']='账本工具';
screens['book-tools']=()=>section33('账本工具','把常用操作集中在一起。','wallet','lilac')+
 `<div class="list">${menu('账单模板','templates')}${menu('消费复盘','review')}${menu('AA 分摊','split')}${menu('月度报告','report')}</div>`;
screens.calendar=()=>{
 const [y,m]=month.split('-').map(Number),offset=(new Date(y,m-1,1).getDay()+6)%7,days=new Date(y,m,0).getDate();
 const byDate=new Map();
 for(const bill of monthBills()){if(!byDate.has(bill.date))byDate.set(bill.date,[]);byDate.get(bill.date).push(bill);}
 const selected=byDate.get(day)??[];
 return `${period()}<section class="j34-calendar" aria-label="贴纸日历">${'一二三四五六日'.split('').map(x=>'<small>'+x+'</small>').join('')}${'<span></span>'.repeat(offset)}
 ${Array.from({length:days},(_,i)=>{
  const date=month+'-'+String(i+1).padStart(2,'0'),items=byDate.get(date)??[];
  const largest=[...items].sort((a,b)=>(b.type==='out')-(a.type==='out')||b.cents-a.cents)[0];
  const hint=items.length?`${items.length} 笔 · 支出 ${yuan(sum(items.filter(b=>b.type==='out')))}`:'没有账单';
  return `<button type="button" class="j34-date ${date===day?'is-selected':''}" data-action="day:${date}" aria-pressed="${date===day}" aria-label="${esc(date+' '+hint)}" title="${esc(hint)}"><span>${i+1}</span>${largest?stamp34(largest):''}${items.length>1?'<small>+'+(items.length-1)+'</small>':''}</button>`;
 }).join('')}</section><div class="j34-selected">${dailyRows34(selected)||`<div class="f33-empty-line">${dateText34(day)} · 暂无账单</div>`}</div>`;
};
const previousSearch34=screens.search;
screens.search=()=>previousSearch34().replace(/<label>收支类型<select id="filter">[\s\S]*?<\/select><\/label>/,
 '<div class="j34-segments" role="group" aria-label="收支类型">'+[['all','全部'],['out','支出'],['in','收入']].map(([id,text])=>btn(text,'j34:filter:'+id,id===filter?'is-current':'').replace('<button ', '<button aria-pressed="'+(id===filter)+'" ')).join('')+'</div>');
const previousBudget34=screens.budget;
screens.budget=()=>{
 const bill=result?.bill;
 const html=previousBudget34();
 if(!bill||bill.type!=='out'||!bill.date.startsWith(currentMonth))return html;
 return html.replace('<div class="f33-insights">','<p class="j34-budget-update">'+esc(categories.out[bill.cat])+' · 最近记入 '+yuan(bill.cents)+'</p><div class="f33-insights">');
};
const resultBefore34=screens.result;
screens.result=()=>resultBefore34()+btn('在日历中查看','j34:calendar','p33-soft','calendar');
const onlyBefore34=only;
let pending34=null,lastSaved34=null,previousScreen34='',animFrame34=0;
app.addEventListener('submit',e=>{
 if(e.target.dataset.form!=='entry')return;
 const amountInput=e.target.elements.namedItem('value');
 pending34={before:data.limit-spending(),box:amountInput?.getBoundingClientRect()};
 const current=pending34;setTimeout(()=>{if(pending34===current)pending34=null;},0);
},true);
function fly34(label,origin,target){
 if(!origin||!target||!motion34()||!target.getBoundingClientRect().width)return;
 const end=target.getBoundingClientRect(),tile=document.createElement('div');
 tile.className='j34-fly';tile.textContent=label;tile.setAttribute('aria-hidden','true');
 Object.assign(tile.style,{left:origin.left+'px',top:origin.top+'px',width:Math.max(72,Math.min(origin.width,164))+'px'});
 document.body.append(tile);
 const animation=tile.animate([{transform:'translate(0,0) scale(.92)',opacity:.96},{transform:`translate(${end.left-origin.left}px,${end.top-origin.top}px) scale(.83)`,opacity:.15}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'});
 animation.finished.then(()=>tile.remove(),()=>tile.remove());
}
function roll34(before,after,el){
 if(!el||!motion34()||data.hidden||before===after)return;
 cancelAnimationFrame(animFrame34);
 const start=performance.now();
 const step=now=>{
  if(!el.isConnected)return;
  const t=Math.min(1,(now-start)/560);
  el.textContent=yuan(Math.round(before+(after-before)*(1-(1-t)**3)));
  if(t<1)animFrame34=requestAnimationFrame(step);
 };
 animFrame34=requestAnimationFrame(step);
}
only=action=>{
 if(action.startsWith('j34:filter:')){filter=action.split(':').at(-1);render(true);return;}
 if(action==='j34:calendar'){
  const date=result?.bill.date??today;show('calendar');
  month=date.slice(0,7);day=date;render();return;
 }
 const before=active,origin=$('.hero .amount')?.getBoundingClientRect();
 onlyBefore34(action);
 if(before==='result'&&active==='home'&&lastSaved34&&result?.bill.id===lastSaved34.id){
  const entryRow=app.querySelector('[data-bill="'+CSS.escape(lastSaved34.id)+'"]');
  if(entryRow){fly34(yuan(result.bill.cents),origin,entryRow);entryRow.classList.add('j34-landed');}
  roll34(lastSaved34.before,data.limit-spending(),$('[data-j34-balance]'));
  lastSaved34=null;
 }
};
let entryOrigin34;
const originalOpen34=openEntry;
openEntry=(id,preset)=>{
 const trigger=document.activeElement?.closest('button');
 entryOrigin34=trigger?.getBoundingClientRect();
 try{originalOpen34(id,preset);}finally{entryOrigin34=null;}
};
const drawEntry34=renderEntry;
renderEntry=()=>{
 const existing=$('.modal-wrap');drawEntry34();
 const sheet=$('.modal');if(!sheet)return;
 sheet.classList.add('j34-receipt');
 if(!existing&&motion34()){
  const box=sheet.getBoundingClientRect(),origin=entryOrigin34;
  const center=origin?Math.min(box.width,Math.max(0,origin.left+origin.width/2-box.left)):box.width/2;
  sheet.animate([{clipPath:`inset(72% ${Math.max(0,box.width-center-28)}px 0 ${Math.max(0,center-28)}px round 18px)`,opacity:.7},{clipPath:'inset(0 round 24px 24px 0 0)',opacity:1}],{duration:310,easing:'cubic-bezier(.2,.8,.2,1)'});
 }
};
const renderBeforeMotion34=render;
render=(keep=false)=>{
 renderBeforeMotion34(keep);
 if(active==='result'&&pending34&&result?.bill&&previousScreen34!=='result'){
  lastSaved34={id:result.bill.id,before:pending34.before};
  fly34(yuan(result.bill.cents),pending34.box,$('.hero .amount'));
 }
 if(active==='calendar'&&previousScreen34==='result'&&motion34())$('.j34-date.is-selected .j34-sticker')?.animate([{transform:'scale(.5) rotate(-12deg)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:360});
 previousScreen34=active;
};
let previewWear34=null;
function hoverWear34(button){
 if(!button||active!=='wardrobe')return;
 const id=button.dataset.action.split(':').at(-1);
 if(!Object.hasOwn(sample33Outfits,id)||id===lookDraft33().wear)return;
 const mirror=$('.p33-mirror .s33-art');if(!mirror)return;
 const title=$('.p33-wardcopy h2'),label=$('.p33-wardcopy small');
 if(!previewWear34)previewWear34={original:mirror.outerHTML,title:title?.textContent,label:label?.textContent};
 mirror.outerHTML=cat33(id);
 if(title)title.textContent=label33(id);
 if(label)label.textContent='悬停预览';
 $('.p33-mirror').classList.add('j34-ward-preview');
 if(motion34())$('.p33-mirror .s33-art')?.animate([{transform:'translateY(5px) rotate(-3deg) scale(.96)'},{transform:'translateY(-3px) rotate(2deg)'},{transform:'none'}],{duration:330});
}
function endWear34(){
 if(!previewWear34)return;
 const mirror=$('.p33-mirror .s33-art');
 if(mirror&&$('.p33-mirror.j34-ward-preview')){
  mirror.outerHTML=previewWear34.original;
  const title=$('.p33-wardcopy h2'),label=$('.p33-wardcopy small');
  if(title)title.textContent=previewWear34.title;
  if(label)label.textContent=previewWear34.label;
 }
 $('.p33-mirror')?.classList.remove('j34-ward-preview');previewWear34=null;
}
app.addEventListener('pointerover',e=>{
 if(e.pointerType!=='mouse'||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 const b=e.target.closest('.p33-fit-card');if(b&&!b.contains(e.relatedTarget))hoverWear34(b);
});
app.addEventListener('pointerout',e=>{const b=e.target.closest('.p33-fit-card');if(b&&!b.contains(e.relatedTarget))endWear34();});
app.addEventListener('click',e=>{if(e.target.closest('.p33-fit-card'))endWear34();},true);
__UI_CAPTURE__.full33.push(frame33('book-tools','账本工具'));

const motionEase34='cubic-bezier(.22,.78,.27,1)';
function move34(node,name,frames,options){
 if(!node||!motion34()||typeof node.animate!=='function')return;
 for(const running of node.getAnimations())if(running.id===name)running.cancel();
 const motion=node.animate(frames,options);
 motion.id=name;
 return motion;
}

let exitStyles34;
let pendingPage34=null;
let activePage34=null;

function snapshotPage34(){
 const shell=app.cloneNode(false);
 shell.classList.add('j34-exit-app');
 const children=[...app.children].filter(node=>node.matches('.head,main,.nav'));
 const scroll=children.flatMap(node=>[node,...node.querySelectorAll('.rail')])
  .filter(node=>node.scrollTop||node.scrollLeft)
  .map(node=>[node,node.scrollTop,node.scrollLeft]);
 return {shell,children,scroll};
}

function pageStyles34(){
 if(exitStyles34)return exitStyles34;
 exitStyles34=new CSSStyleSheet();
 const source=[...document.head.querySelectorAll('style')].map(node=>node.textContent).join('\n');
 exitStyles34.replaceSync(source+'\n.j34-exit-app{height:100%!important;width:100%;max-width:none!important;margin:0!important}.j34-exit-app *{animation:none!important;transition:none!important}');
 return exitStyles34;
}

function dismissPage34(){
 if(pendingPage34){
  cancelAnimationFrame(pendingPage34);
  pendingPage34=null;
 }
 const transition=activePage34;
 if(!transition)return;
 activePage34=null;
 for(const animation of transition.animations)animation?.cancel();
 transition.host?.remove();
 app.classList.remove('j34-page-transition');
}

function playTab34(primary,previousTab){
 if(primary>=0&&previousTab>=0){
  const selected=$(".nav [aria-current='page']");
  const highlight=document.createElement('span');
  highlight.className='j34-nav-indicator';
  highlight.ariaHidden='true';
  selected?.prepend(highlight);
  const distance=(previousTab-primary)*(selected?.offsetWidth??0);
  move34(highlight,'nav-indicator',[
   {transform:`translateX(${distance}px) scaleX(.93)`},{transform:'translateX(0)'}
  ],{duration:290,easing:motionEase34});
  move34(selected?.querySelector('svg'),'nav-bounce',[
   {transform:'translateY(0) scale(.93)'},{transform:'translateY(-5px) scale(1.08)',offset:.47},{transform:'none'}
  ],{duration:330,easing:motionEase34});
 }
}

function playPages34(snapshot,reverse,tabSwitch,guide,primary,previousTab){
 if(!motion34())return;
 const host=document.createElement('div');
 host.className='j34-page-out'+(reverse&&!tabSwitch?' is-above':'');
 host.inert=true;
 host.setAttribute('aria-hidden','true');
 const root=host.attachShadow({mode:'closed'});
 root.adoptedStyleSheets=[pageStyles34()];
 snapshot.shell.append(...snapshot.children);
 if(tabSwitch)snapshot.shell.querySelector('.nav')?.style.setProperty('visibility','hidden');
 root.append(snapshot.shell);
 app.append(host);
 for(const [node,y,x] of snapshot.scroll){node.scrollTop=y;node.scrollLeft=x;}
 app.classList.add('j34-page-transition');
 const duration=tabSwitch?300:guide?370:340;
 const options={duration,fill:'both'};
 const sign=reverse?-1:1;
 const distance=tabSwitch?26:guide?58:44;
 const slide=x=>`translate3d(${x}px,0,0)`;
 const depart=-sign*(tabSwitch?14:guide?24:20);
 // Let the old surface start moving before the destination becomes readable.
 // Small travel and a shared overlap keep the view anchored to the phone.
 const animations=[
  move34(host,'page-exit',[
   {transform:slide(0),opacity:1,easing:'cubic-bezier(.35,0,.52,1)'},
   {transform:slide(depart*.6),opacity:.54,offset:.23,easing:'cubic-bezier(.2,.08,.4,1)'},
   {transform:slide(depart),opacity:0,offset:.45},
   {transform:slide(depart),opacity:0}
  ],options)
 ];
 for(const surface of app.querySelectorAll(':scope > .head, :scope > main')){
  animations.push(move34(surface,'page-enter',[
   {transform:slide(sign*distance),opacity:0,easing:'cubic-bezier(.4,0,.6,1)'},
   {transform:slide(sign*distance*.76),opacity:.04,offset:.23,easing:'cubic-bezier(.2,.29,.25,1)'},
   {transform:slide(sign*distance*.17),opacity:.9,offset:.62,easing:'ease-out'},
   {transform:slide(0),opacity:1}
  ],options));
 }
 const transition={host,animations};
 activePage34=transition;
 Promise.allSettled(animations.filter(Boolean).map(animation=>animation.finished)).then(()=>{
  if(activePage34===transition)dismissPage34();
 });
 if(tabSwitch)playTab34(primary,previousTab);
}

const transitionRender34=render;
render=(keep=false)=>{
 const prior=app.dataset.screen;
 const direction=from;
 const primary=tabs.indexOf(active),previousTab=tabs.indexOf(prior);
 const tabSwitch=primary>=0&&previousTab>=0;
 const fromGuide=intros.indexOf(prior),toGuide=intros.indexOf(active);
 const guide=fromGuide>=0&&toGuide>=0;
 const changing=prior&&prior!==active;
 const enabled=changing&&motion34()&&typeof globalThis.CSSStyleSheet?.prototype?.replaceSync==='function';
 if(changing||activePage34)dismissPage34();
 const snapshot=enabled?snapshotPage34():null;
 transitionRender34(keep);
 if(!snapshot)return;
 $('main')?.classList.remove('enter');
 const reverse=tabSwitch?primary<previousTab:guide?toGuide<fromGuide:direction<0;
 pendingPage34=requestAnimationFrame(()=>{
  pendingPage34=null;
  playPages34(snapshot,reverse,tabSwitch,guide,primary,previousTab);
 });
};
// Finish a moving page once a swipe has locked. Ordinary taps retain their
// hit target between pointerdown and click.
app.addEventListener('pointermove',()=>{
 if(gesture?.locked)dismissPage34();
});

function mirrorChange34(previous){
 const mirror=$('.p33-mirror');
 const next=mirror?.querySelector('.s33-art');
 if(!next||!motion34())return;
 if(previous){
  previous.classList.remove('s33-art','s33-costume');
  previous.classList.add('j34-outgoing-look');
  mirror.prepend(previous);
  const fade=move34(previous,'outgoing-look',[
   {opacity:.65,transform:'scale(1)'},{opacity:0,transform:'translateX(-7px) scale(.91)'}
  ],{duration:185,easing:'ease-out'});
  if(fade)fade.finished.then(()=>previous.remove(),()=>previous.remove());
  else previous.remove();
 }
 move34(next,'costume-swap',[
  {opacity:.23,transform:'translateY(9px) scale(.91) rotate(-3deg)'},
  {opacity:1,transform:'translateY(-5px) scale(1.04)',offset:.58},
  {opacity:1,transform:'none'}
 ],{duration:380,easing:motionEase34});
 const light=document.createElement('span');
 light.className='j34-mirror-light';
 light.ariaHidden='true';
 mirror.append(light);
 move34(light,'mirror-shine',[
  {opacity:0,transform:'translateX(-135%) skewX(-22deg)'},
  {opacity:.67,offset:.42},{opacity:0,transform:'translateX(135%) skewX(-22deg)'}
 ],{duration:440,easing:motionEase34})?.finished.then(()=>light.remove(),()=>light.remove());
}

function roomReaction34(){
 const room=$('.p33-room');
 const pet=room?.querySelector('.p33-roomcat');
 if(!pet)return;
 room.querySelector('.j34-pet-reply')?.remove();
 const reply=document.createElement('span');
 reply.className='j34-pet-reply';
 reply.setAttribute('role','status');
 reply.textContent=room.classList.contains('lit')?'喵！星灯真暖和。':'喵～摸摸头。';
 room.append(reply);
 move34(pet?.querySelector('.s33-art'),'pet-greeting',[
  {transform:'scale(1)'},{transform:'translateY(-7px) rotate(-5deg) scale(1.04)'},{transform:'rotate(2deg)'},{transform:'none'}
 ],{duration:490,easing:motionEase34});
 move34(reply,'pet-reply',[
  {opacity:0,transform:'translate(-50%,7px) scale(.9)'},{opacity:1,transform:'translate(-50%,0) scale(1)'}
 ],{duration:210,easing:motionEase34});
 setTimeout(()=>reply.remove(),2200);
}

const motionAction34=only;
only=action=>{
 const prior=active;
 const selected=prior==='wardrobe'?lookDraft33().wear:story33.wear;
 const previous=prior==='wardrobe'&&action.startsWith('s33:try:')&&motion34()
  ?$('.p33-mirror .s33-art')?.cloneNode(true):null;
 if(action==='s33:room-pet'){roomReaction34();return;}
 motionAction34(action);
 if(!motion34()||active!==prior)return;
 if(prior==='wardrobe'&&action.startsWith('s33:try:')&&lookDraft33().wear!==selected)mirrorChange34(previous);
 if(prior==='guide4'&&action.startsWith('s33:demoWear:')&&story33.wear!==selected){
  move34($('.p33-fitting-stage .s33-art'),'guide-costume',[
   {opacity:.38,transform:'translateY(10px) scale(.91)'},{transform:'translateY(-4px) scale(1.04)'},{opacity:1,transform:'none'}
  ],{duration:360,easing:motionEase34});
 }
 if(action==='s33:lamp'){
  const lamp=$('.p33-lamp');
  move34(lamp,'lamp-swing',[
   {transform:'rotate(-10deg)'},{transform:'rotate(8deg)'},{transform:'rotate(-4deg)'},{transform:'none'}
  ],{duration:450,easing:motionEase34});
  if($('.p33-room')?.classList.contains('lit'))move34(lamp,'lamp-glow',[
   {boxShadow:'0 0 0 0 #ffe182b3'},{boxShadow:'0 0 28px 17px #ffd86a00'}
  ],{duration:650,easing:'ease-out'});
 }
 if(action.startsWith('s33:room:'))move34($('.p33-room'),'room-arrival',[
  {opacity:.62,transform:'translateY(8px) scale(.98)'},{opacity:1,transform:'none'}
 ],{duration:310,easing:motionEase34});
 if(action==='full33:checkin')move34($('.p33-stamp'),'checkin-stamp',[
  {opacity:.36,transform:'translateY(-9px) rotate(-9deg) scale(1.25)'},{transform:'rotate(3deg) scale(.96)'},{opacity:1,transform:'none'}
 ],{duration:420,easing:motionEase34});
};

function pauseAmbient34(){
 app.toggleAttribute('data-ambient-paused',document.hidden);
}
document.addEventListener('visibilitychange',pauseAmbient34);
pauseAmbient34();

render();
