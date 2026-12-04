/* Reference-led presentation. Keep ledger operations and navigation intact. */
const iv35=(body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 78" width="120" height="78" aria-hidden="true"><g stroke="#3b2452" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
const spark35='<path d="M9 14q4 8 12 10-8 2-12 11-2-9-9-11 7-2 9-10Zm99-7q2 7 8 9-6 2-8 9-1-7-8-9 7-2 8-9Z" fill="#ffe36c" stroke="none"/>';
const book35=iv35(spark35+'<path d="M22 58h76v13H25q-11 0-3-13Z" fill="#f5afd0"/><path d="M21 46h73v12H21q-7-6 0-12Z" fill="#bfb0ff"/><path d="M28 32h73v14H28q-9-5 0-14Z" fill="#a9e1ff"/><path d="M30 39h55M28 53h50m-44 11h40" fill="none" stroke="#fffdf6"/>');
const coinArt35=iv35(spark35+'<path d="M40 25q8 7 15 3 5-20 16-18 14 3 18 19 9 0 14-5-2 27-31 31-25 1-32-30Z" fill="#ffe36c"/><path d="M22 55q-5-11 10-20l18 2q13 7 10 16-2 14-22 15-14 0-16-13Z" fill="#ffbd7d"/><ellipse cx="39" cy="42" rx="17" ry="8" fill="#ffe36c"/><path d="M58 47q18 6 32-7M26 55q16 8 29-3" fill="none" stroke="#c07967"/>');
const noteArt35=iv35(spark35+'<path d="M29 10 90 14 86 72 79 65 72 72 67 65 59 71 53 64 46 70 40 64 31 70Z" fill="#fffdf6"/><path d="M44 24h28m-31 10h31m-33 10h16m7 8 5 6 12-13" fill="none" stroke="#a67bd0"/><path d="m74 43 23-21 7 7-25 21-8 2Z" fill="#ffe36c"/>');
const medalArt35=iv35(spark35+'<path d="m40 17 15 32-16 19 15-4 7 8 7-22 13 20 6-11 14 3-20-24 10-21Z" fill="#ffafcb"/><circle cx="65" cy="33" r="23" fill="#ffe36c"/><path d="m65 18 5 10 12 1-9 8 2 12-10-6-11 6 2-12-8-8 12-1Z" fill="#fff7ba"/>');
const campus35=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 105" width="360" height="105" aria-hidden="true"><g stroke="#49325a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M0 95q22-34 44-18 22-8 43 18 32-33 61-9 22-18 47-6 24-25 50-2 30-22 53-2 35-18 62 9v20H0Z" fill="#cfeea3" stroke="none"/><path d="M106 90V57h39V39l34-24 36 24v18h39v33Z" fill="#fff5ed"/><path d="M141 42 179 13l39 29M178 14V2m1 1 19 5-19 7" fill="#ffc18f"/><circle cx="179" cy="42" r="10" fill="#fffdf6"/><path d="M179 37v6l4 2m-17 45V65h27v25" fill="#deccf6"/><path d="M118 70h14v11h-14Zm110 0h14v11h-14Z" fill="#a9e1ff"/><path d="M35 87V57m290 31V56" fill="none"/><path d="M35 62q-22 5-23-11 1-11 13-11 1-14 15-11 10 3 11 13 17-2 17 11-2 16-33 9Zm290-1q-25 6-25-10 1-11 12-13 4-13 18-10 11 4 11 14 15-1 16 10 0 15-32 9Z" fill="#ffafcb"/><path d="M0 100q36-21 75-8 30-16 67 8 23-12 44-4 32-15 62 2 37-16 75-4 22-12 37 1v10H0Z" fill="#b8e285" stroke="none"/></g></svg>`;
const scenes35={home:noteArt35,budget:coinArt35,goal:coinArt35,planet:campus35,profile:medalArt35,search:noteArt35,bill:noteArt35,result:noteArt35,limits:coinArt35,category:coinArt35,report:book35,review:book35,setup:coinArt35,goalitem:coinArt35,newgoal:coinArt35,deposit:coinArt35,fulfilled:medalArt35,guides:book35,guide:book35,favorites:book35,challenges:medalArt35,challenge:medalArt35,achievements:medalArt35,growth:medalArt35,identity:medalArt35,settings:noteArt35,backup:book35,accounts:coinArt35,split:coinArt35,templates:noteArt35,themes:campus35,help:book35,'book-tools':noteArt35};
const beforeRows35=rowBills;
rowBills=list=>{
 const rows=beforeRows35(list);
 if(!list.length)return rows;
 let i=0;
 const sorted=order(list);
 return rows.replace(/<span class="badge">[^<]*<\/span>/g,()=>`<span class="badge ref35-row-sticker">${stamp34(sorted[i++])}</span>`);
};
titles.wardrobe='衣帽间';
const balanceCat35=()=>read33().wear==='berry'?cat33().replace('</svg>','<g transform="translate(50 118) scale(1.35)"><path d="M34 32q9 5 14 1 3-14 11-14 12 1 17 14 6 0 13-4-1 20-27 23-23-1-28-20Z" fill="#ffe36c" stroke="#3b2452" stroke-width="3.3" stroke-linejoin="round"/><path d="M45 41q15 7 34-3" fill="none" stroke="#cc8a43" stroke-width="2.3" stroke-linecap="round"/></g></svg>'):cat33(read33().wear);
screens.home=()=>{
 const used=spending(),daily=sum(data.bills.filter(b=>b.type==='out'&&b.date===today));
 const plan=allowanceCampus33();
 return `<section class="j34-balance ref35-balance campus-allowance campus-ledger-hero"><div><small>周期日均可用</small><strong class="campus-hero-value" data-campus-daily>${yuan(plan.daily)}</strong><p>距下次生活费 ${plan.days} 天 · ${dateCampus33(plan.next)}到账</p></div>
 <div class="campus-hero-foot"><small>本月可用 <strong data-j34-balance>${yuan(data.limit-used)}</strong></small><small>今日支出 ${yuan(daily)}</small>${nav('调整','allowance-day','campus-plan-link')}</div>
 <span class="ref35-balance-star">${sparkle33}</span>${balanceCat35()}</section>
 ${quickCampusButtons33()}
 <div class="j34-links">${btn('<span class="j34-ticket-icon">'+glyph33('entry',18)+'</span> 记一笔','entry','p33-cta','entry')}${nav('搜索账单','search','p33-soft')}${nav('消费日历','calendar','p33-soft')}${nav('更多工具','book-tools','p33-soft')}</div>
 <div class="ref35-ledger-title"><h2>最近账单</h2><div>${noteArt35}${cat33()}</div></div><div class="campus-receipt">${dailyRows34(order(data.bills).slice(0,12))||'<p class="f33-empty-line">还没有账单。</p>'}</div>`;
};
const beforeCalendar35=screens.calendar;
screens.calendar=()=>'<div class="ref35-calendar-copy"><p>每日开销一目了然</p></div>'+beforeCalendar35().replace('<section class="j34-calendar"','<div class="ref35-calendar-top">'+book35+cat33()+'</div><section class="j34-calendar"')+'<div class="ref35-campus-footer">'+campus35+'</div>';
screens.budget=()=>{
 const used=spending(),left=data.limit-used,pct=Math.max(0,Math.min(100,used/data.limit*100));
 const bill=result?.bill;
 return `<section class="j34-balance ref35-balance"><small>本月可用</small><strong class="amount">${yuan(left)}</strong><p>月度预算　${yuan(data.limit)}</p>${balanceCat35()}</section>
 ${dailyBudgetCampus33()}
 ${adjustmentCampus33()}
 <section class="ref35-budget-metrics"><div class="ref35-gauge"><svg width="116" height="116" viewBox="0 0 116 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="58" cy="58" r="47" fill="#fffafc" stroke="#e7d3f7" stroke-width="10"/><circle cx="58" cy="58" r="47" fill="none" stroke="#a483ea" stroke-width="10" stroke-dasharray="${(pct/100*2*Math.PI*47).toFixed(2)} 295.31" stroke-linecap="round" transform="rotate(-90 58 58)"/></svg><div><small>已支出</small><strong>${pct.toFixed(1)}%</strong></div></div><div>${lines([['已支出',yuan(used)],['剩余预算',yuan(left)]])}<small>${left<0?'本月已超预算':'按本月自然月统计'}</small></div></section>
 ${heading('分类明细',nav('编辑','limits','p33-soft'))}
 <div class="f33-bars">${categories.out.map((name,i)=>nav(`<div class="line"><span>${stamp34({type:'out',cat:i})}<strong>${name}</strong></span><small>${bill?.type==='out'&&bill.cat===i&&bill.date.startsWith(currentMonth)?'最近记入 '+yuan(bill.cents):risk(spending(i),data.limits[i])}</small></div><small>已支出 ${yuan(spending(i))} / 预算 ${yuan(data.limits[i])}</small>${meter(spending(i),data.limits[i])}`,'category:'+i,'f33-bar-row ref35-category')).join('')}</div>
 ${heading('支出趋势',nav('看报告','report','p33-soft'))}<div class="card">${reportBars()}</div>`;
};
screens.wardrobe=()=>{
 const p=read33(),d=lookDraft33(),w=sample33Outfits[d.wear],owned=p.owned.includes(d.wear);
 return `<section class="ref35-dressing"><div class="ref35-hanger" aria-hidden="true">${glyph33('wardrobe',45)}</div><div class="ref35-mirror-star">${sparkle33}</div>
 <div class="p33-mirror">${cat33(d.wear)}${d.charm?'<span class="p33-accessory">'+glyph33('favorite',20)+'</span>':''}</div>
 <div class="p33-wardcopy"><small>试衣镜</small><h2>${w.name}</h2></div></section>
 ${heading('装扮衣橱',pick33(favorites33?'显示全部':'只看收藏','filter','p33-text'))}
 <div class="p33-wardrail rail">${Object.entries(sample33Outfits).filter(([id])=>!favorites33||p.favorites.includes(id)).map(([id,v])=>`<article>${pick33(cat33(id)+`<strong>${v.name}</strong><small>${p.owned.includes(id)?'已拥有':v.price+' 元宝'}</small>`,'try:'+id,'p33-fit-card '+v.tone+(id===d.wear?' chosen':''))}</article>`).join('')||'<p>收藏的装扮会出现在这里。</p>'}</div>
 <div class="ref35-ward-actions">${owned?pick33('保存穿搭','wear','p33-cta'):pick33('解锁 · '+w.price+' 元宝','unlock','p33-cta')}${pick33(p.favorites.includes(d.wear)?'取消收藏':'收藏装扮','favorite','p33-soft')}${nav('去小屋','house','p33-soft')}</div>
 ${heading('混搭配饰')}<div class="p33-mini-choices">${pick33('不戴配饰','charm:',d.charm?'p33-soft':'p33-selected')}${p.owned.map(id=>pick33(sample33Outfits[id].accessory,'charm:'+id,d.charm===id?'p33-selected':'p33-soft')).join('')}</div>`;
};
const originalHouse35=screens.house;
screens.house=()=>{
 const p=read33(),html=originalHouse35();
 if(p.room!=='sun')return html;
 return html.replace(roomSvg33('sun'),artNode33(art33.referenceRoom,'柠檬窗边 · 阁楼')).replace('p33-room sun','p33-room sun ref35-house');
};
const preRender35=render;
render=(keep=false)=>{
 preRender35(keep);
 app.classList.add('reference35');
 const main=$('main');if(!main)return;
 const sticker=scenes35[active],lead=$('.f33-pagelead')??$('.f33-planet-cover')??$('.f33-goal-top');
 if(lead&&sticker&&!lead.querySelector('.ref35-scene')){
  const art=document.createElement('div');art.className='ref35-scene';art.setAttribute('aria-hidden','true');art.innerHTML=sticker;lead.append(art);
 }
 const title=$('.head h1');
 if(title&&active==='home'){
  title.innerHTML='招财喵<small>我的大学消费账单</small>';
  const reminder=document.createElement('button');
  reminder.className='ref35-head-control';reminder.dataset.action='nav:settings';reminder.dataset.nav='settings';
  reminder.setAttribute('aria-label','提醒与设置');reminder.innerHTML=glyph33('reminder',25);
  title.parentElement.append(reminder);
 }
 if(title&&['house','wardrobe'].includes(active))title.classList.add('ref35-screen-chip');
};
const preEntry35=renderEntry;
renderEntry=()=>{
 preEntry35();
 const sheet=$('.modal form');
 if(!sheet||sheet.querySelector('.ref35-ticket-deco'))return;
 const head=sheet.firstElementChild;
 if(head){
  const art=document.createElement('div');art.className='ref35-ticket-deco';art.innerHTML=cat33();head.append(art);
 }
 const amount=sheet.querySelector('input[name=value]')?.closest('label'),memo=sheet.querySelector('input[name=memo]')?.closest('label');
 if(amount&&memo){sheet.insertBefore(memo,amount);}
};
