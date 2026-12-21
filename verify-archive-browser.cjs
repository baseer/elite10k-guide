const fs=require('fs'),p=require('path'),assert=require('assert'),http=require('http');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.argv[2];let server;
const mime={'.js':'text/javascript','.json':'application/json','.css':'text/css','.html':'text/html','.png':'image/png','.svg':'image/svg+xml'};
(async()=>{
 if(!base){server=http.createServer((req,res)=>{let file=p.join(__dirname,decodeURIComponent(req.url.split('?')[0]));if(file.endsWith(p.sep))file+='index.html';try{res.setHeader('Content-Type',mime[p.extname(file)]||'application/octet-stream');res.end(fs.readFileSync(file));}catch{res.statusCode=404;res.end();}});await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));}
 const url=base||`http://127.0.0.1:${server.address().port}/`,browser=await chromium.launch({channel:'msedge',headless:true}),errors=[],checks=[];
 try{const page=await browser.newPage();page.on('pageerror',e=>errors.push(String(e)));
  for(const width of [1440,390]){
   await page.setViewportSize({width,height:1000});
   for(let n=64;n<=84;n++){
    if(n===83)continue;const version='2.'+n;await page.goto(new URL('combo/?version='+version,url).href);await page.waitForFunction(v=>window.ELITE_GUIDE?.version===v,version);
    assert.equal(await page.locator('[data-read-version]').count(),130);assert.equal(await page.locator('[data-read-version="3.48"] small').textContent(),'Installed');assert.equal(await page.locator('[data-read-version="2.82"] small').count(),0);await page.locator('#movement-info > summary').click();
    if(!await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)){await page.screenshot({path:p.join(process.env.SCREENSHOT_DIR,'archive-overflow.png'),fullPage:true});console.log(await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,elements:Array.from(document.querySelectorAll('main *')).filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,15).map(e=>({tag:e.tagName,cls:e.className,text:e.textContent.slice(0,80),right:e.getBoundingClientRect().right}))})));throw Error(version+' overflow at '+width);}
    const expected=n>=82?[8,15,38]:n>=75||n<68?[8,20,40]:n<=69?[.4,.6,.8]:[.4,1,1.5];
    assert.deepEqual(await page.evaluate(()=>Object.values(window.ComboRules.thresholds())),expected);
    if(n>=68&&n<=74){assert.equal(await page.locator('#angle-number').count(),0);assert((await page.locator('#lab-host').innerText()).includes('angular/area'));}
    else{
     await page.locator('#angle-number').fill('60');await page.locator('#angle-number').dispatchEvent('input');
     await page.locator('#side-speed-number').fill('1500');await page.locator('#side-speed-number').dispatchEvent('input');
     if(n>=78){await page.locator('#hidden-number').fill('100');await page.locator('#hidden-number').dispatchEvent('input');}
     await page.locator('#apply-movement-score').click();
     const result=await page.evaluate(()=>({score:Number(document.getElementById('score-number').value),damage:window.EliteCombo.math.calculate(300,'spectacular').movementExtra}));
     const anglePoints=n>=76?100*(1-Math.cos(Math.PI/6)):50,speedPoints=n>=82?3:4.5,bonus=n>=82?3:n>=78?1.35:1;
     assert(Math.abs(result.score-(anglePoints+speedPoints)*1.5*bonus)<1e-8,version+' explorer score');assert.equal(result.damage,n>=76?30:20);
    }
    if(n===84)assert((await page.locator('#content').innerText()).includes('Installed server only'));
    checks.push({width,version});
   }
   for(const section of ['overview','lightning','visuals','foundation','movement']){
    await page.goto(new URL(section+'/',url).href);await page.waitForFunction(()=>window.ELITE_GUIDE?.version==='3.48');assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),section+' overflow');checks.push({width,section,default:'3.48'});
   }
   await page.goto(new URL('lightning/?version=2.84&compare=2.82',url).href);await page.waitForFunction(()=>window.ELITE_GUIDE?.version==='2.84');assert((await page.locator('main').innerText()).includes('Lightning effect hue defaults'));
   if(process.env.SCREENSHOT_DIR){await page.screenshot({path:p.join(process.env.SCREENSHOT_DIR,`archive-lightning-${width}.png`),fullPage:true});await page.goto(new URL('combo/',url).href);await page.waitForFunction(()=>window.ELITE_GUIDE?.version==='3.48');await page.screenshot({path:p.join(process.env.SCREENSHOT_DIR,`archive-combo-${width}.png`),fullPage:true});}
  }
  await page.goto(new URL('combo/?version=2.63',url).href);await page.waitForFunction(()=>window.ELITE_GUIDE?.version==='2.63');assert.equal(await page.locator('#hidden-number').count(),0);assert.deepEqual(await page.evaluate(()=>Object.values(window.ComboRules.thresholds())),[8,20,40]);assert.deepEqual(errors,[]);
  const result={passed:true,url:base||'local HTTP preview',checks,historicalVersion:'2.63',pageErrors:errors};if(process.env.SCREENSHOT_DIR)fs.writeFileSync(p.join(process.env.SCREENSHOT_DIR,'archive-browser-verification.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server?.close());
