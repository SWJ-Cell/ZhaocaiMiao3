const {chromium}=require(process.env.PW||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:402,height:874},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.ZCM_URL||'http://127.0.0.1:3034/app/');
  await page.evaluate(()=>document.fonts.ready);
  const dump=fs.readFileSync('ui.template.html','utf8').split('function dumpFrame(app) {')[1].split('window.captureApp=')[0];
  await page.addScriptTag({content:'function dumpFrame(app) {'+dump.replace("el.classList.contains('art')?'插画 · 标准黑猫':'导航图标'","el.dataset.name||'图标'")});
  const frames=await page.evaluate(()=>__UI_CAPTURE__.full33.map(({id,label})=>({id,label})));
  const destination=process.env.ZCM_CAPTURE_DIR||'/tmp/zcm33-audit';
  fs.mkdirSync(destination,{recursive:true});const result=[];
  const ids=new Set(frames.map(f=>f.id));
  assert.equal(ids.size,frames.length);
  for(const [index,frame] of frames.entries()){
   const state=await page.evaluate(id=>{
    __UI_CAPTURE__.full33.find(s=>s.id===id).go();
    const root=document.querySelector('#app'),main=document.querySelector('main');
    return {nodes:dumpFrame(root),width:main.scrollWidth,height:main.clientHeight,scroll:main.scrollHeight};
   },frame.id);
   assert.equal(state.width,402,frame.id+' overflowing horizontally');
   for(const node of state.nodes){
    for(const target of [node.t==='button'?node.n:node.nav,node.drag].filter(Boolean))assert.ok(target==='BACK'||ids.has(target),frame.id+' missing '+target);
   }
   await page.screenshot({path:path.join(destination,frame.id+'.png')});
   result.push({...frame,index,...state});
  }
  assert.deepEqual(errors,[]);
  fs.writeFileSync(path.join(destination,'capture.json'),JSON.stringify(result));
  console.log(`${frames.length} 张 402 × 874 截图，未发现横向溢出、脚本异常或未知导航目标。`);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
