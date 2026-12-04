/* Entire in-app surface, using the 3.0 ledger and the A33 visual language. */
const fullNames33={budget:'预算',goal:'攒钱',planet:'省钱星球',search:'搜索账单',calendar:'消费日历',report:'月度报告',bill:'账单详情',limits:'预算分配',category:'分类预算',newgoal:'新建愿望',goalitem:'愿望详情',deposit:'存入愿望',fulfilled:'愿望达成',guides:'校园攻略',guide:'攻略详情',favorites:'我的收藏',challenges:'省钱挑战',challenge:'挑战详情',achievements:'成就图鉴',identity:'个人资料',accounts:'账户管理',settings:'提醒与隐私',backup:'备份与恢复',split:'AA 分摊',templates:'账单模板',review:'消费复盘',themes:'主题设置',growth:'成长记录',help:'帮助与反馈'};
Object.assign(titles,fullNames33);
const original33Screens={...screens};
const action33=(label,verb,style='p33-soft',dest='')=>btn(label,'full33:'+verb,style,dest);
const section33=(label,copy,icon,tone='lilac')=>`<div class="f33-pagelead ${tone}"><div>${label?'<h2>'+label+'</h2>':''}${copy?'<p>'+copy+'</p>':''}</div>${glyph33(icon,46)}</div>`;
const insight33=(label,value,detail='')=>`<div class="f33-insight"><small>${label}</small><strong>${value}</strong>${detail?'<span>'+detail+'</span>':''}</div>`;
const route33=(label,id,icon)=>nav(glyph33(icon,28)+'<span>'+label+'</span>',id,'p33-tool');
const symbolFor33=['entry','calendar','favorite','report','wallet','budget'];
const textCurrency33=n=>yuan(n);
const ratio33=(a,b)=>b?Math.round(a/b*100):0;
art=(scene='gold')=>cat33(({gold:'lantern',budget:'leaf',travel:'racer',gadget:'night',entry:'campus',goal:'night',canteen:'berry',books:'campus',shop:'racer',house:'leaf'})[scene]??'mochi');

screens.budget=()=>{
 const used=spending(),left=data.limit-used,percent=ratio33(used,data.limit);
 return `<section class="f33-budget-head"><div><small>本月可用</small><p class="amount">${yuan(left)}</p><p>${left<0?'已超出预算':('日均可用 '+yuan(Math.floor(left/remainingDays())))}</p></div><div class="f33-budget-ring"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96" aria-hidden="true"><circle cx="48" cy="48" r="39" fill="#f9f4ff" stroke="#e6dbff" stroke-width="8"/><circle cx="48" cy="48" r="39" fill="none" stroke="#7956b9" stroke-width="8" stroke-dasharray="${(2*Math.PI*39*Math.min(100,Math.max(0,percent))/100).toFixed(2)} 245.05" stroke-linecap="round" transform="rotate(-90 48 48)"/></svg><strong>${percent}%</strong><small>已用预算</small></div>${meter(used,data.limit)}</section>
 <div class="f33-insights">${insight33('月度生活费',yuan(data.limit))}${insight33('已支出',yuan(used))}</div>
 ${heading('分类预算',nav('编辑','limits','p33-soft'))}
 <div class="f33-bars">${categories.out.map((name,i)=>nav(`<div class="line"><span>${glyph33(symbolFor33[i],23)} <strong>${name}</strong></span><small>${risk(spending(i),data.limits[i])}</small></div>${meter(spending(i),data.limits[i])}<small>${yuan(spending(i))} / ${yuan(data.limits[i])}</small>`,'category:'+i,'f33-bar-row')).join('')}</div>
 ${heading('支出趋势',nav('看报告','report','p33-soft'))}<div class="card">${reportBars()}</div>`;
};
function fullGoalCard33(g,i){
 const saved=sum(g.deposits);
 return `<article class="f33-ticket ${i%2?'sky':'lilac'}">${cat33(g.art==='gadget'?'night':'racer')}<h3>${esc(g.name)}</h3><p><strong>${yuan(saved)}</strong> / ${yuan(g.target)}</p>${meter(saved,g.target)}${nav('查看愿望','goalitem:'+g.id,'p33-soft')}</article>`;
}
screens.goal=()=>`<section class="f33-goal-top"><div><small>愿望累计存入</small><h2 class="amount">${yuan(data.goals.reduce((v,g)=>v+sum(g.deposits),0))}</h2></div>${nav('＋ 新建愿望','newgoal','p33-cta')}</section>${heading('愿望车票')}<div class="rail f33-tickets">${data.goals.map(fullGoalCard33).join('')||'<p>还没有愿望，先写下一个目标。</p>'}</div>${nav('看看攒钱挑战','challenges','p33-soft')}`;
const guideArt33={canteen:'berry',books:'campus',shop:'racer'};
function fullGuide33(t,i){
 return `<article class="f33-guide ${['berry','apple','sky'][i%3]}"><div><small>${t[2]}</small><h3>${t[1]}</h3>${nav('读攻略','guide:'+t[0],'p33-soft')}</div>${cat33(guideArt33[t[0]])}</article>`;
}
function fullChallenge33(c){
 const done=data.rewarded.includes(c[0]),joined=data.joined[c[0]];
 return `<article class="f33-challenge"><div class="f33-medal">${glyph33('checkin',38)}</div><div><small>${done?'已完成':joined?'进行中':'奖励 '+c[3]+' 元宝'}</small><h3>${c[1]}</h3><p>${c[2]}</p>${nav('查看挑战','challenge:'+c[0],'p33-soft')}</div></article>`;
}
screens.planet=()=>`<section class="f33-planet-cover"><div><small>校园开销互助站</small><h2>省钱星球</h2><p>一起把生活费花在想要的地方。</p></div>${cat33('leaf')}</section>
 <div class="p33-tools">${route33('猫咪小屋','house','home')}${route33('AA 分摊','split','split')}${route33('今日签到','growth','checkin')}</div>
 ${heading('校园攻略',nav('全部','guides','p33-soft'))}<div class="rail f33-planet-rail">${tips.map(fullGuide33).join('')}</div>
 ${heading('省钱挑战',nav('全部','challenges','p33-soft'))}<div class="rail f33-planet-rail">${challenges.map(fullChallenge33).join('')}</div>`;
screens.guides=()=>section33('校园攻略','食堂、学习和采购，按主题找办法。','report','apple')+`<div class="stack">${tips.map(fullGuide33).join('')}</div>`;
screens.favorites=()=>section33('攻略书签','已收藏的校园攻略集中在这里。','favorite','berry')+(data.favorites.length?`<div class="stack">${tips.filter(t=>data.favorites.includes(t[0])).map(fullGuide33).join('')}</div>`:`<div class="f33-empty">${cat33()}<p>还没有收藏的攻略。</p>${nav('浏览校园攻略','guides','p33-cta')}</div>`);
screens.challenges=()=>section33('挑战任务','完成条件后，可以领取虚拟元宝。','checkin','lemon')+`<div class="stack">${challenges.map(fullChallenge33).join('')}</div>`;
screens.achievements=()=>{
 const achievements=[['第一笔','entry',data.bills.some(b=>b.created)],['收藏家','favorite',data.favorites.length>0],['挑战达人','checkin',data.rewarded.length>0],...([25,50,100].map(n=>['愿望 '+n+'%','savings',data.goals.some(g=>sum(g.deposits)/g.target>=n/100)]))];
 return section33('成就图鉴',`已解锁 ${achievements.filter(x=>x[2]).length} / ${achievements.length}`,'checkin','peach')+`<div class="f33-achievements">${achievements.map(([name,icon,on])=>`<div class="f33-badge ${on?'earned':''}">${glyph33(icon,40)}<strong>${name}</strong><small>${on?'已解锁':'尚未解锁'}</small></div>`).join('')}</div>`;
};
const pagePresentation33={
 setup:['设定生活费','每月预算与第一个愿望', 'budget','lemon'],
 search:['查找流水','备注、收支类型和分类支持组合查询。','entry','sky'],
 calendar:['日历账本','切换月份，选日期查看该日流水。','calendar','sky'],
 report:['周期报告','收入、支出与分类构成均来自账本。','report','lilac'],
 bill:['账单凭条','核对备注、付款账户和日期。','entry','lemon'],
 limits:['分配生活费','调整分类额度，合计需在总预算以内。','budget','apple'],
 category:['分类余额','查进度和该分类的最近支出。','budget','apple'],
 newgoal:['写下愿望','填写金额和每周计划。','savings','lilac'],
 goalitem:['愿望进度','查看目标、预计完成时间和存入记录。','savings','lilac'],
 deposit:['存入金额','这笔会追加到对应愿望的存入记录。','savings','sky'],
 fulfilled:['愿望达成','每一笔积攒，都已经记录。','savings','lemon'],
 guide:['校园锦囊','收藏后可以从「我的收藏」回来。','report','peach'],
 challenge:['挑战详情','完成任务要求后可领取奖励。','checkin','lemon'],
 identity:['资料名片','编辑昵称和头像贴纸。','home','berry'],
 accounts:['支付账户','管理本地账本使用的付款账户。','wallet','sky'],
 settings:['提醒和隐私','查看金额可见性，设定提醒时间。','reminder','lilac'],
 backup:['账本备份','导出 JSON，也可从文件恢复。','wallet','apple'],
 result:['记账成功','本次变更已保存，可立即撤销。','entry','apple']
};
for(const [id,spec] of Object.entries(pagePresentation33)){
 const old=original33Screens[id];
 screens[id]=(...args)=>section33(...spec)+old(...args);
}
const baseHomeFull33=screens.home;
screens.home=()=>baseHomeFull33().replace('<div class="p33-tools">','<div class="f33-quick-links">'+nav('账单模板','templates','p33-soft')+nav('消费复盘','review','p33-soft')+nav('AA 分摊','split','p33-soft')+'</div><div class="p33-tools">');
const baseProfileFull33=screens.profile;
screens.profile=()=>baseProfileFull33()+`<div class="list">${menu('成长记录','growth')}${menu('主题设置','themes')}${menu('帮助与反馈','help')}</div>`;
const toolsDefaults33=()=>({theme:'classic',splits:[],templates:[],checkins:[],feedback:[]});
const toolsState33=()=>data.tools33??toolsDefaults33();
const upTools33=change=>commit(d=>{d.tools33??=toolsDefaults33();change(d.tools33,d);});
const checkTools33=typeof valid==='function'?valid:null;
valid=d=>checkTools33(d)&&(!Object.hasOwn(d,'tools33')||isTools33(d.tools33));
function isTools33(t){
 const max=Array.isArray;
 return t&&['classic','lilac','apple','berry'].includes(t.theme)
 &&max(t.splits)&&t.splits.length<=100&&t.splits.every(x=>x&&typeof x.name==='string'&&x.name.length<=44&&typeof x.id==='string'&&Number.isSafeInteger(x.cents)&&x.cents>0&&Number.isInteger(x.people)&&x.people>=2&&x.people<=30&&Number.isInteger(x.paid)&&x.paid>=0&&x.paid<=x.people-1)
 &&max(t.templates)&&t.templates.length<=32&&t.templates.every(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&x.name.length<=24&&Number.isInteger(x.amount)&&x.amount>=100&&x.amount<=999999999&&Number.isInteger(x.cat)&&x.cat>=0&&x.cat<categories.out.length)
 &&max(t.checkins)&&t.checkins.length<=2000&&t.checkins.every(x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x))&&new Set(t.checkins).size===t.checkins.length
 &&max(t.feedback)&&t.feedback.length<=100&&t.feedback.every(x=>typeof x==='string'&&x.length<=400);
}
if(Object.hasOwn(data,'tools33')&&!isTools33(data.tools33))delete data.tools33;
const newFullId33=()=>globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36).slice(2);
const localForm33=(id,fields,label)=>`<form class="form f33-form" data-f33-form="${id}">${fields}<span class="error" role="alert"></span><button class="p33-cta" type="submit">${label}</button></form>`;
screens.split=()=>{
 const t=toolsState33();
 return section33('宿舍开销 · AA','按人数均分，尾数按分分配。分摊和账单单独记录。','split','sky')+
 localForm33('split',label('开销名称',input('name','',44))+label('总金额',moneyField('amount'))+label('总人数（含付款人）','<input name="people" type="number" min="2" max="30" value="4" required>'),'建立分摊')+
 heading('分摊记录')+(t.splits.length?t.splits.map(x=>{
  const share=Math.floor(x.cents/x.people),remainder=x.cents%x.people,payer=share+(remainder?1:0),due=x.cents-payer;
  return `<div class="f33-splitrow"><h3>${esc(x.name)}</h3><p>总计 ${textCurrency33(x.cents)} · ${x.people} 人 · 他人应付 ${textCurrency33(due)}</p><p>每人 ${textCurrency33(share)}${remainder?'；'+remainder+' 人多付 ¥0.01':''} · 已收 ${x.paid}/${x.people-1}</p>${action33('记录一人已付','paid:'+x.id)}${x.paid?action33('撤销一人','unpaid:'+x.id,'p33-text'):''}${action33('删除','deleteSplit:'+x.id,'p33-text')}</div>`;
 }).join(''):'<p class="f33-empty-line">还没有分摊记录。</p>');
};
screens.templates=()=>{
 const t=toolsState33();
 return section33('常用账单','套用后进入记账弹层，确认保存才入账。','entry','lemon')+
 (t.templates.length?t.templates.map(x=>`<div class="f33-template row"><div><strong>${esc(x.name)}</strong><small>${categories.out[x.cat]} · ${textCurrency33(x.amount)}</small></div>${action33('套用','use:'+x.id,'p33-soft','entry')}${action33('删除','deleteTemplate:'+x.id,'p33-text')}</div>`).join(''):'<p class="f33-empty-line">还没有保存的模板。</p>')+
 heading('新建模板')+localForm33('template',label('模板名称',input('name','',24))+label('常用金额',moneyField('amount'))+label('支出分类',`<select name="category">${options(categories.out)}</select>`),'保存模板');
};
screens.review=()=>{
 const rows=monthBills().filter(b=>b.type==='out'), amounts=categories.out.map((n,i)=>[n,sum(rows.filter(b=>b.cat===i))]).sort((a,b)=>b[1]-a[1]);
 return section33('消费复盘','按月回看高频开销与主要类别。','report','lilac')+period()+
 `<div class="f33-insights">${insight33('支出笔数',rows.length+' 笔')}${insight33('笔均金额',rows.length?textCurrency33(Math.round(spending()/rows.length)):textCurrency33(0))}</div>`+
 (rows.length?`<div class="f33-summary"><small>本月支出最多的分类</small><h2>${amounts[0][0]}</h2><p>${textCurrency33(amounts[0][1])} · 占 ${ratio33(amounts[0][1],spending())}%</p></div>`: '<p class="f33-empty-line">本月暂无支出可复盘。</p>')+nav('查看月度报告','report','p33-soft');
};
const variantsTheme33=[['classic','奶油柠檬'],['lilac','梦幻蓝紫'],['apple','青苹果绿'],['berry','草莓粉']];
screens.themes=()=>section33('主题贴纸','选择后立即应用并保存。','favorite','berry')+`<div class="rail f33-theme-rail">${variantsTheme33.map(([id,name])=>`<article class="f33-theme-chip ${id==='classic'?'lemon':id}">${glyph33('home',55)}${action33((toolsState33().theme===id?'当前 · ':'')+name,'theme:'+id)}</article>`).join('')}</div>`;
screens.growth=()=>{
 const checkins=toolsState33().checkins,checked=checkins.includes(today);
 return section33('圆团成长日记','同一天可签到一次，获得 3 枚虚拟元宝。','checkin','lemon')+`<div class="f33-insights">${insight33('累计签到',checkins.length+' 天')}${insight33('虚拟元宝',data.coins+' 枚')}</div>`+
 (checked?'<strong class="p33-stamp">今天已签到</strong>':action33('今日签到','checkin','p33-cta'))+heading('近期记录')+
 (checkins.length?`<div class="card">${lines([...checkins].sort().reverse().slice(0,8).map(d=>[d,'已签到 · +3 元宝']))}</div>`:'<p class="f33-empty-line">还没有签到。</p>');
};
screens.help=()=>section33('使用帮助','账本及反馈都保存在当前浏览器。','report','sky')+
 `<div class="f33-help"><details open><summary>如何撤销刚保存的账单？</summary><p>保存结果页点击「撤销本次」。删除账单后可使用临时撤销按钮。</p></details><details><summary>如何迁移账本？</summary><p>从「备份与恢复」导出 JSON，在另一设备选择同一文件恢复。</p></details><details><summary>体验记录会入账吗？</summary><p>引导中的模拟记录不会写入本地账本。</p></details></div>`+
 localForm33('feedback',label('记录反馈（仅本地）','<textarea name="message" maxlength="400" required rows="3"></textarea>'),'保存反馈')+
 (toolsState33().feedback.length?`<div class="card"><strong>最近保存</strong><p>${esc(toolsState33().feedback.at(-1))}</p></div>`:'');
function pushToolsRender33(change,notice){
 if(upTools33(change)){render(true);if(notice)notify(notice);}
}
const olderOnlyFull33=only;
only=action=>{
 if(!action.startsWith('full33:')){olderOnlyFull33(action);return;}
 const [,verb,id]=action.split(':'),t=toolsState33();
 if(verb==='theme'&&variantsTheme33.some(x=>x[0]===id))pushToolsRender33(o=>o.theme=id,'主题已更新');
 if(verb==='checkin'){
  if(t.checkins.includes(today)){notify('今天已经签到');return;}
  if(upTools33((o,d)=>{o.checkins.push(today);d.coins+=3;})){render(true);celebrate33();notify('签到成功 · +3 元宝');}
 }
 if(verb==='use'){
  const tpl=t.templates.find(x=>x.id===id);if(!tpl)return;
  openEntry();const editor=$('.modal form');
  const value=editor.elements.namedItem('value'),memo=editor.elements.namedItem('memo'),category=editor.elements.namedItem('cat');
  for(const [el,v] of [[value,(tpl.amount/100).toFixed(2)],[memo,tpl.name],[category,categories.out[tpl.cat]]])if(el){el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}
 }
 if(verb==='paid'||verb==='unpaid'){
  const record=t.splits.find(x=>x.id===id),next=record?.paid+(verb==='paid'?1:-1);
  if(!record||next<0||next>=record.people){notify('收款人数已达边界');return;}
  pushToolsRender33(o=>o.splits.find(x=>x.id===id).paid=next,'已更新收款人数');
 }
 if(verb==='deleteSplit'||verb==='deleteTemplate'){
  const key=verb==='deleteSplit'?'splits':'templates',record=t[key].find(x=>x.id===id);
  if(record&&upTools33(o=>o[key]=o[key].filter(x=>x.id!==id))){render(true);notify('已删除',()=>upTools33(o=>o[key].push(record)));}
 }
};
app.addEventListener('submit',e=>{
 const form=e.target,kind=form.dataset.f33Form;
 if(!kind)return;
 e.preventDefault();const f=new FormData(form),name=String(f.get('name')??'').trim(),amount=cents(String(f.get('amount')??''));
 const error=message=>form.querySelector('.error').textContent=message;
 let change;
 if(kind==='split'){
  const people=Number(f.get('people'));
  if(!name||!Number.isSafeInteger(amount)||amount<1||!Number.isInteger(people)||people<2||people>30)return error('请输入有效名称、金额和 2–30 人。');
  change=o=>o.splits.unshift({id:newFullId33(),name,cents:amount,people,paid:0});
 }
 if(kind==='template'){
  const cat=categories.out.indexOf(String(f.get('category')));
  if(!name||!Number.isSafeInteger(amount)||amount<100||cat<0)return error('请输入有效名称、分类和至少 1 元的金额。');
  change=o=>o.templates.unshift({id:newFullId33(),name,amount,cat});
 }
 if(kind==='feedback'){
  const message=String(f.get('message')??'').trim();
  if(!message)return error('请填写反馈内容。');
  change=o=>o.feedback.push(message);
 }
 if(change&&upTools33(change)){render(true);notify(kind==='feedback'?'已记录在本地':'已保存');}
 else error('未能保存，请检查数量上限或本地存储。');
});
const renderBeforeFull33=render;
render=(keep=false)=>{renderBeforeFull33(keep);app.dataset.theme=toolsState33().theme;};
const currentCaptures33=__UI_CAPTURE__.sample33;
const allBase33=__UI_CAPTURE__.states.filter(st=>!currentCaptures33.some(n=>n.id===st.id)&&!['splash','guide1','guide2','guide3'].includes(st.id)).map(st=>({...st,go(){
 __UI_CAPTURE__.reset();draft33=null;favorites33=false;st.go();
}}));
const allNew33=Object.keys(fullNames33).filter(id=>!allBase33.some(x=>x.id===id)&&!currentCaptures33.some(x=>x.id===id))
 .map(id=>frame33(id,fullNames33[id]));
const localCapture33={
 split:()=>{data.tools33.splits=[{id:'example',name:'宿舍清洁用品',cents:5950,people:4,paid:1}];},
 templates:()=>{data.tools33.templates=[{id:'example',name:'食堂午餐',amount:1250,cat:0}];},
 growth:()=>{data.tools33.checkins=[today];data.coins=3;}
};
__UI_CAPTURE__.full33=[...currentCaptures33,...allBase33,...allNew33].map(st=>({...st,go(){
 st.go();
 if(localCapture33[st.id]){
  data.tools33=toolsDefaults33();localCapture33[st.id]();render();
 }
 wireCapture(st.id);
 if(st.id==='home')$('.p33-ledger-cat')?.setAttribute('data-preview','kitten');
}}));
render();
