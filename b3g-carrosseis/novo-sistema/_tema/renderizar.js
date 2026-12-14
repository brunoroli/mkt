const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const f of process.argv.slice(2).map(f=>require('path').resolve(f))){await p.goto('file://'+f);await p.waitForFunction(()=>document.body.dataset.pronto==='1',{timeout:5000}).catch(()=>console.log('sem ajuste',f));await p.waitForTimeout(150);await p.screenshot({path:f.replace(/\.html$/,'.png')});}
await b.close()})()
