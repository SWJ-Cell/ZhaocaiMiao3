/* Campus routines share the same ledger as the full app. */
const quickCampus33=[
 ['lunch','食堂','食堂午饭',0,'校园卡'],
 ['tea','奶茶','买奶茶',2,'支付宝'],
 ['bus','公交','公交出行',1,'支付宝']
];
const quickCampusButtons33=()=>`<div class="campus-quick" aria-label="常用校园支出">${quickCampus33.map(([key,label,,cat])=>
 btn(stamp34({type:'out',cat})+'<span>'+label+'</span>','campus:quick:'+key,'campus-shortcut','entry')).join('')}</div>`;

const UTCdayCampus33=date=>Date.parse(date+'T00:00:00Z')/86400000;
function allowanceCampus33(){
 const [year,month,day]=today.split('-').map(Number);
 const cycleDay=toolsState33().allowanceDay??1;
 const started=day>=cycleDay;
 const start=localDate(new Date(year,month-(started?1:2),cycleDay));
 const next=localDate(new Date(year,month-(started?0:1),cycleDay));
 const days=UTCdayCampus33(next)-UTCdayCampus33(today);
 const spent=sum(data.bills.filter(b=>b.type==='out'&&b.date>=start&&b.date<=today));
 const balance=data.limit-spent;
 return {start,next,days,balance,daily:Math.floor(Math.max(balance,0)/days),cycleDay};
}
const dateCampus33=date=>date.slice(5).split('-').map(Number).join(' 月 ')+' 日';
function dailyBudgetCampus33(link=true){
 const plan=allowanceCampus33();
 return `<section class="campus-allowance" aria-label="生活费计划"><div><small>日均可用</small><strong data-campus-daily>${yuan(plan.daily)}</strong></div><div><strong>${plan.balance<0?'本期额度已用完':'距下次生活费 '+plan.days+' 天'}</strong><small>按计划 · ${dateCampus33(plan.next)}到账</small></div>${link?nav('调整','allowance-day','campus-plan-link'):''}</section>`;
}
function adjustmentCampus33(){
 if(data.hidden)return '';
 const plan=allowanceCampus33(),overages=data.limits.map((cap,i)=>({i,over:spending(i)-cap,cap}))
  .filter(item=>item.cap&&item.over>0).sort((a,b)=>b.over-a.over);
 if(!overages.length)return '';
 const {i,over:excess}=overages[0];
 return `<aside class="campus-advice"><strong>本月${categories.out[i]}超出 ${yuan(excess)}</strong><p>${plan.balance>0?'剩下 '+plan.days+' 天每天少花 '+yuan(Math.ceil(excess/plan.days))+'，可抵消这笔超额支出。':'本期生活费额度已用完，可以调整后续开销计划。'}</p></aside>`;
}
titles['allowance-day']='生活费计划';
screens['allowance-day']=()=>section33('生活费到账日','每月按这一天开始新的生活费计划。日均可用按本期预算和已记支出计算。','budget','lilac')+
 localForm33('allowance-day',label('每月到账日（1–28 日）',
 `<input name="day" type="number" min="1" max="28" value="${toolsState33().allowanceDay??1}" required>`),'保存到账日');

const milestonesCampus33=[
 [25,'旅行明信片','<path d="M7 7h34v28H7z" fill="#fff8ee"/><path d="M9 27l8-10 6 6 4-5 6 9M30 12h6v6h-6z" fill="#f9b7cb"/><path d="M12 31h16" fill="none"/>'],
 [50,'圆团旅行包','<path d="M16 13V9q0-3 8-3t8 3v4m-5 0v-3h-6v3" fill="none"/><rect x="8" y="13" width="32" height="25" rx="6" fill="#b6ddad"/><path d="M9 23q15 6 30 0" fill="none"/><rect x="20" y="22" width="8" height="6" rx="2" fill="#ffe484"/><path d="M14 38v3m20-3v3" fill="none"/>']
];
const travelCampus33=()=>data.goals.filter(goal=>goal.art==='travel').reduce((leading,goal)=>
 !leading||sum(goal.deposits)/goal.target>sum(leading.deposits)/leading.target?goal:leading,null);
const resultBeforeCampus33=screens.result;
screens.result=()=>{
 const travel=travelCampus33();
 return resultBeforeCampus33()+dailyBudgetCampus33(false)+
  (travel?nav('给旅行愿望存一笔','goalitem:'+travel.id,'p33-soft'):'');
};
const keepsakesCampus33=g=>g?milestonesCampus33.filter(([level])=>sum(g.deposits)*100>=g.target*level):[];
const souvenirCampus33=body=>`<svg viewBox="0 0 48 45" width="48" height="45" aria-hidden="true"><g stroke="#604080" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
const roomBeforeCampus33=screens.house;
screens.house=()=>{
 const room=roomBeforeCampus33(),goal=travelCampus33(),earned=keepsakesCampus33(goal);
 const props=earned.length?`<div class="campus-keepsakes" aria-label="旅行愿望纪念物">${earned.map(([level,name,art])=>
 `<span data-keepsake="${level}" title="${name}">${souvenirCampus33(art)}<span class="p33-sr">${name}</span></span>`).join('')}</div>`:'';
 return room.replace(/<\/section>(\s*<p class="p33-house-status")/,props+'</section>$1')+
 (goal?`<section class="campus-room-plan"><div><strong>${earned.length?`已摆放 ${earned.map(([,name])=>name).join('、')}`:'旅行纪念物'}</strong><p>旅行愿望达到 25% 和 50% 时，小屋会添上纪念物。</p></div>${nav('查看愿望','goalitem:'+goal.id,'p33-soft')}</section>`:'');
};
const goalBeforeCampus33=screens.goalitem;
screens.goalitem=id=>{
 const goal=data.goals.find(item=>item.id===id);
 const body=goalBeforeCampus33(id);
 if(goal?.art!=='travel')return body;
 const count=keepsakesCampus33(goal).length;
 return body+`<section class="campus-room-plan"><div><strong>小屋纪念物 · ${count}/2</strong><p>25% 解锁明信片，50% 解锁旅行包。</p></div>${nav('去小屋','house','p33-soft')}</section>`;
};

function validSplitCampus33(record){
 if(Object.hasOwn(record,'members')&&(!Array.isArray(record.members)||record.members.length!==record.people-1||
   !record.members.every(name=>typeof name==='string'&&name.length>0&&name.length<=18)))return false;
 if(Object.hasOwn(record,'paidMembers')&&(!Array.isArray(record.paidMembers)||!unique(record.paidMembers)||
   record.paidMembers.length!==record.paid||!record.paidMembers.every(i=>Number.isInteger(i)&&i>=0&&i<record.people-1)))return false;
 return !Object.hasOwn(record,'billId')||typeof record.billId==='string'&&record.billId.length<=60;
}
const paidCampus33=record=>record.paidMembers??Array.from({length:record.paid},(_,index)=>index);
const splitShareCampus33=(r,index)=>Math.floor(r.cents/r.people)+(index<r.cents%r.people?1:0);
function splitCardCampus33(record){
 const paid=paidCampus33(record),own=splitShareCampus33(record,0);
 const pending=record.cents-own-paid.reduce((sum,index)=>sum+splitShareCampus33(record,index+1),0);
 const names=record.members??Array.from({length:record.people-1},(_,i)=>'室友 '+(i+1));
 const settled=pending===0;
 const nudge=record.billId&&data.bills.some(b=>b.id===record.billId)
  ?nav('查看我的账单','bill:'+record.billId,'p33-text')
  :btn('补记本人份额','campus:split-ledger:'+record.id,'p33-soft');
 return `<section class="f33-splitrow campus-split-card" data-campus-split="${esc(record.id)}"><div class="line"><h3>${esc(record.name)}</h3><span class="campus-settlement ${settled?'settled':''}">${settled?'已结清':'待收款'}</span></div>
 <p>总计 ${yuan(record.cents)} · ${record.people} 人</p>
 <div class="campus-split-totals"><div><small>我实际应付</small><strong>${yuan(own)}</strong></div><div><small>仍待收</small><strong data-campus-pending>${yuan(pending)}</strong></div></div>
 <div class="campus-split-members">${names.map((name,index)=>{
  const yes=paid.includes(index),share=splitShareCampus33(record,index+1);
  return `<div class="line"><div><strong>${esc(name)}</strong><small>${yuan(share)} · ${yes?'已收':share?'待收':'无需收款'}</small></div>${share?btn(yes?'撤销收款':'标记已收','campus:person:'+record.id+':'+index,yes?'p33-text':'p33-soft'):''}</div>`;
 }).join('')}</div><div class="line">${nudge}${btn('移除分摊','campus:remove-split:'+record.id,'p33-text')}</div></section>`;
}
screens.split=()=>{
 const records=toolsState33().splits;
 return section33('宿舍聚餐 AA','只将本人份额计入预算。室友还款只改变待收状态。','split','sky')+
 localForm33('split',label('开销名称','<input name="name" maxlength="44" placeholder="如：宿舍周五聚餐" required>')+
 label('总金额',moneyField('amount'))+label('总人数（含本人）','<input name="people" type="number" min="2" max="30" value="4" required>')+
 label('室友姓名（可选，逗号分隔）','<input name="members" maxlength="550" placeholder="小陈、小周、小许">')+
 '<label class="campus-split-check"><input type="checkbox" name="ledger" checked> 本人份额记入餐饮账单</label>','建立分摊')+
 heading('分摊记录')+(records.length?records.map(splitCardCampus33).join(''):'<p class="f33-empty-line">还没有分摊记录。</p>');
};
function bookOwnSplitCampus33(record,book){
 if(record.billId&&book.bills.some(b=>b.id===record.billId))return;
 const id=newFullId33();
 record.billId=id;
 book.bills.unshift({id,type:'out',cat:0,cents:splitShareCampus33(record,0),
  memo:record.name+' · AA 本人份额',date:today,account:book.accounts[0],created:Date.now()});
}

const previousCampusAction33=only;
only=action=>{
 if(!action.startsWith('campus:')){previousCampusAction33(action);return;}
 const [,verb,id,member]=action.split(':');
 if(verb==='quick'){
  const quick=quickCampus33.find(item=>item[0]===id);
  if(quick){
   const [,,memo,cat,account]=quick;
   openEntry('',{memo,cat:categories.out[cat],account:data.accounts.includes(account)?account:data.accounts[0]});
   $('.modal [name=value]')?.focus({preventScroll:true});
  }
  return;
 }
 const record=toolsState33().splits.find(item=>item.id===id);
 if(!record)return;
 if(verb==='person'){
  const index=Number(member);
  if(!Number.isInteger(index)||index<0||index>=record.people-1||splitShareCampus33(record,index+1)<=0)return;
  const paid=paidCampus33(record),next=paid.includes(index)?paid.filter(i=>i!==index):[...paid,index];
  pushToolsRender33(state=>{
   const target=state.splits.find(item=>item.id===id);
   target.paidMembers=next;target.paid=next.length;
  },paid.includes(index)?'已撤销这笔收款':'已更新室友收款状态');
 }
 if(verb==='split-ledger')pushToolsRender33((state,book)=>
  bookOwnSplitCampus33(state.splits.find(item=>item.id===id),book),'本人份额已记入餐饮账单');
 if(verb==='remove-split'&&upTools33(state=>state.splits=state.splits.filter(item=>item.id!==id))){
  render(true);
  notify('已移除分摊，已记账单保留',()=>upTools33(state=>state.splits.push(record)));
 }
};
app.addEventListener('submit',event=>{
 const form=event.target,kind=form.dataset.f33Form;
 if(kind!=='split'&&kind!=='allowance-day')return;
 event.preventDefault();
 const values=new FormData(form);
 const error=message=>{form.querySelector('.error').textContent=message;};
 if(kind==='allowance-day'){
  const day=Number(values.get('day'));
  if(!Number.isInteger(day)||day<1||day>28)return error('请输入 1–28 日。');
  if(!upTools33(state=>state.allowanceDay=day))return error('保存失败。');
  back();notify('生活费计划已更新');return;
 }
 const name=String(values.get('name')??'').trim();
 const amount=cents(String(values.get('amount')??''));
 const people=Number(values.get('people'));
 const members=String(values.get('members')??'').split(/[,，、]+/).map(value=>value.trim()).filter(Boolean);
 if(!name||!int(amount)||!Number.isInteger(people)||people<2||people>30||amount<people){
  return error('请填写名称、金额和 2–30 人，每人至少分摊 0.01 元。');
 }
 if(members.length>people-1||members.some(person=>person.length>18))return error('室友姓名最多 18 字，人数须在分摊范围内。');
 if(!upTools33((state,book)=>{
  const record={id:newFullId33(),name,cents:amount,people,paid:0,paidMembers:[],
   members:Array.from({length:people-1},(_,i)=>members[i]??'室友 '+(i+1))};
  if(values.has('ledger'))bookOwnSplitCampus33(record,book);
  state.splits.unshift(record);
 }))return error('保存失败，请检查存储空间。');
 render(true);
 notify('分摊已建立');
});
render();
