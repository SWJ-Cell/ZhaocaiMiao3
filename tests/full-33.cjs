const {chromium}=require(process.env.PW||'playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 try{
  const p=await browser.newPage({viewport:{width:402,height:874},reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const click=name=>p.getByRole('button',{name,exact:true}).first().click();
  const action=id=>p.locator('[data-action="'+id+'"]').first().click();
  const store=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('zhaocaimiao.3.v1')));
  const field=(name,value)=>p.locator('[name="'+name+'"]').fill(value);
  const url=process.env.ZCM_URL||'http://127.0.0.1:3034/app/sample-33.html';
  await p.goto(url);await click('跳过引导');await click('使用示例，稍后设置');
  for(const key of ['budget','goal','planet','profile','home']){
   await p.locator('.nav [data-action="nav:'+key+'"]').click();
   assert.equal(await p.locator('#app').getAttribute('data-screen'),key);
  }
  await action('nav:book-tools');await action('nav:templates');await field('name','测试早餐');await field('amount','8.50');await click('保存模板');
  const template=(await store()).tools33.templates[0];assert.equal(template.amount,850);
  await action('full33:use:'+template.id);
  assert.equal(await p.locator('[data-form=entry] [name=value]').inputValue(),'8.50');
  await click('保存账单');assert.equal((await store()).bills.find(b=>b.memo==='测试早餐').cents,850);
  await click('返回账单');await action('nav:book-tools');await action('nav:split');await field('name','宿舍日用品');await field('amount','59.50');await field('people','4');await click('建立分摊');
  let split=(await store()).tools33.splits[0];assert.equal(split.cents,5950);assert.equal(split.people,4);
  await action('campus:person:'+split.id+':0');assert.equal((await store()).tools33.splits[0].paid,1);
  await action('campus:person:'+split.id+':0');assert.equal((await store()).tools33.splits[0].paid,0);
  await action('back');await action('nav:review');await p.getByText('本月支出最多的分类').waitFor();
  await action('back');await action('back');await action('nav:profile');await action('nav:themes');await action('full33:theme:apple');assert.equal(await p.locator('#app').getAttribute('data-theme'),'apple');
  await action('back');await action('nav:growth');await click('今日签到');assert.equal((await store()).coins,3);
  await action('back');await action('nav:help');await field('message','本地测试反馈');await click('保存反馈');assert.equal((await store()).tools33.feedback.at(-1),'本地测试反馈');
  await p.reload();assert.equal(await p.locator('#app').getAttribute('data-theme'),'apple');assert.equal((await store()).tools33.splits.length,1);
  assert.deepEqual(errors,[]);console.log('通过：五个主页、模板套用及真实入账、AA 分摊收款和撤销、消费复盘、主题、签到、反馈和重新加载');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
