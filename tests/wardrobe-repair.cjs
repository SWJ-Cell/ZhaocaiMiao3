const {chromium}=require('playwright');
const assert=require('node:assert/strict');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 try{
  for(const isMobile of [false,true]){
   const page=await browser.newPage({viewport:{width:402,height:874},isMobile,hasTouch:isMobile});
   const errors=[];
   page.on('pageerror',error=>errors.push(error.message));
   const control=action=>page.locator(`[data-action="${action}"]`).first();
   const tap=action=>isMobile?control(action).tap():control(action).click();
   const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('zhaocaimiao.3.v1')).look33);
   const shown=selector=>page.locator(`${selector} .s33-costume`).getAttribute('data-name');
   await page.goto(process.env.ZCM_URL||'http://127.0.0.1:3036/app/');
   await tap('nav:guide1');
   await tap('nav:guide2');
   await tap('nav:guide3');
   await tap('nav:guide4');
   for(const look of ['berry','racer','night','racer']){
    await tap('s33:demoWear:'+look);
    assert.equal(await shown('.p33-fitting-stage'),look);
    assert.equal(await control('s33:demoWear:'+look).getAttribute('aria-pressed'),'true');
   }
   await tap('nav:guide5');
   await tap('s33:demoRoom:dream');
   assert.equal(await control('s33:demoRoom:dream').getAttribute('aria-pressed'),'true');
   await tap('nav:guide6');
   assert.match(await page.locator('.p33-trip-scene').innerText(),/晴空阁楼/);
   assert.equal(await shown('.p33-trip-scene'),'racer');
   await tap('s33:finish');
   await page.getByRole('button',{name:'使用示例，稍后设置',exact:true}).click();
   await tap('nav:profile');
   await tap('nav:wardrobe');
   for(const look of ['berry','racer','leaf','night','campus','lantern']){
    await tap('s33:try:'+look);
    assert.equal(await shown('.p33-mirror'),look);
   }
   await tap('s33:try:berry');
   await tap('s33:favorite');
   await tap('s33:filter');
   assert.equal(await page.locator('.p33-fit-card').count(),1);
   await tap('s33:filter');
   await tap('s33:charm:racer');
   assert.equal(await page.locator('.p33-accessory').count(),1);
   await tap('s33:wear');
   assert.equal((await read()).wear,'berry');
   assert.equal((await read()).charm,'racer');
   await tap('nav:house');
   assert.equal(await shown('.p33-roomcat'),'berry');
   await tap('s33:room:sun');
   await tap('s33:lamp');
   assert.equal(await page.locator('.p33-room.lit').count(),1);
   await tap('s33:notebook');
   assert.match(await page.locator('#app').innerText(),/已翻阅 1 次/);
   await tap('back');
   assert.equal(await page.locator('.p33-room.lit').count(),1);
   await tap('s33:room:dream');
   assert.equal(await page.locator('.p33-room.dream').count(),1);
   assert.equal(await page.locator('.p33-room.lit').count(),0);
   await tap('s33:room:sun');
   assert.equal(await page.locator('.p33-room.lit').count(),1);
   await tap('back');
   assert.equal(await page.locator('#app').getAttribute('data-screen'),'profile');

   await tap('nav:planet');
   await tap('nav:house');
   await tap('nav:wardrobe');
   await tap('s33:try:night');
   assert.equal(await shown('.p33-mirror'),'night');
   if(isMobile){
    const pointer=await page.context().newCDPSession(page);
    await pointer.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:8,y:270}]});
    for(const x of [30,60,105,145]){
     await pointer.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:270}]});
    }
    await pointer.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await pointer.detach();
   }else{
    await page.mouse.move(8,270);
    await page.mouse.down();
    await page.mouse.move(145,270,{steps:8});
    await page.mouse.up();
   }
   assert.equal(await page.locator('#app').getAttribute('data-screen'),'planet');
   await page.locator('main').evaluate(main=>Promise.all(main.getAnimations().map(animation=>animation.finished)));
   await control('nav:house').press('Enter');
   await control('nav:wardrobe').press('Enter');
   assert.equal(await shown('.p33-mirror'),'berry');
   assert.deepEqual(errors,[]);
   await page.close();
  }
  console.log('Passed wardrobe and room flow with mouse and emulated touch.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
