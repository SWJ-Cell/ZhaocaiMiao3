const {chromium}=require('playwright');
const assert=require('node:assert/strict');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 try {
  const page=await browser.newPage({viewport:{width:402,height:874}});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  const control=key=>page.locator(`[data-action="${key}"]`).first();
  const click=key=>control(key).click();
  const inspect=predicate=>page.evaluate(expression=>Boolean(
   document.getAnimations().find(animation=>animation.id===expression)
  ),predicate);
  await page.goto(process.env.ZCM_URL||'http://127.0.0.1:3036/app/');
  await page.waitForFunction(()=>document.getAnimations().some(a=>a.animationName==='zcm-coin-float'));
  await click('nav:setup');
  await page.getByRole('button',{name:'使用示例，稍后设置'}).click();
  await page.waitForFunction(()=>document.getAnimations().some(a=>a.animationName==='zcm-idle-breath'));
  assert.equal(await page.locator('.ref35-balance .zcm-eyes').evaluate(el=>getComputedStyle(el).animationIterationCount),'infinite');
  assert.equal(await page.locator('[data-j34-balance]').evaluate(el=>getComputedStyle(el).animationName),'none');
  const paused=await page.evaluate(()=>{
   Object.defineProperty(document,'hidden',{configurable:true,value:true});
   document.dispatchEvent(new Event('visibilitychange'));
   const state=getComputedStyle(document.querySelector('.ref35-balance>.s33-art')).animationPlayState;
   delete document.hidden;
   document.dispatchEvent(new Event('visibilitychange'));
   return state;
  });
  assert.equal(paused,'paused');
  await click('nav:budget');
  await page.waitForFunction(()=>document.getAnimations().some(animation=>animation.id==='nav-indicator'));
  assert.ok(await inspect('page-exit'));
  assert.ok(await inspect('page-enter'));
  await click('nav:profile');
  await click('nav:wardrobe');
  await page.waitForFunction(()=>document.querySelector('.j34-page-out'));
  assert.equal(await page.locator('.j34-page-out').getAttribute('aria-hidden'),'true');
  assert.equal(await page.locator('.j34-page-out.is-above').count(),0);
  const entry=await page.evaluate(()=>document.getAnimations().find(animation=>animation.id==='page-enter').effect.getKeyframes());
  assert.equal(entry[0].transform,'translate3d(44px, 0px, 0px)');
  assert.equal(entry[0].opacity,'0');
  assert.equal(entry.at(-1).opacity,'1');
  await click('s33:try:racer');
  assert.ok(await inspect('costume-swap'));
  await click('s33:try:berry');
  assert.equal(await page.locator('.p33-mirror .s33-art').getAttribute('data-name'),'berry');
  await click('s33:wear');
  await click('nav:house');
  await click('s33:room-pet');
  assert.ok(await inspect('pet-greeting'));
  assert.match(await page.locator('.j34-pet-reply').innerText(),/喵/);
  await click('s33:lamp');
  assert.ok(await inspect('lamp-glow'));
  assert.equal(await page.locator('.p33-lamp').evaluate(el=>getComputedStyle(el,'::after').animationName),'zcm-lamp-glow');
  await click('back');
  assert.equal(await page.locator('#app').getAttribute('data-screen'),'profile');
  await page.waitForFunction(()=>document.querySelector('.j34-page-out.is-above'));
  assert.equal(await page.locator('main').count(),1);
  await click('s33:motion');
  await click('nav:house');
  await click('s33:room-pet');
  assert.equal(await page.locator('.j34-pet-reply').count(),1);
  assert.equal(await page.locator('.p33-roomcat .s33-art').evaluate(el=>getComputedStyle(el).animationName),'none');
  for(const animation of ['pet-greeting','page-enter','page-exit','lamp-glow'])assert.equal(await inspect(animation),false);
  await click('back');
  await click('s33:motion');
  await page.emulateMedia({reducedMotion:'reduce'});
  await click('nav:house');
  await click('s33:lamp');
  assert.equal(await inspect('lamp-swing'),false);
  assert.deepEqual(errors,[]);
  console.log('Passed motion, rapid selection, return routing and both reduced motion settings.');
 } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
