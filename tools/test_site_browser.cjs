/* Browser QA for real subject pages and live tools, rather than isolated DOM mocks.
 * Run: python3 -m http.server 8765 &; node tools/test_site_browser.cjs
 * Requires: npm install --no-save playwright-core; uses preinstalled Google Chrome
 */
"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {chromium}=require("playwright-core");
const root=path.resolve(__dirname,".."),artifacts=path.join(root,"browser-artifacts");
fs.mkdirSync(artifacts,{recursive:true});
const origin=process.env.SITE_TEST_ORIGIN||"http://127.0.0.1:8765";
const courses=["math","science","ela","critical-thinking"];
async function goto(page,route,selector){
 const response=await page.goto(origin+route,{waitUntil:"domcontentloaded",timeout:30000});
 if(response)assert.equal(response.status(),200,"HTTP error at "+route); // hash-only navigation has no HTTP response
 await page.locator(selector).first().waitFor({state:"visible",timeout:20000});
}
async function checkAtlasHeader(page){
 await goto(page,"/social-studies/","#tabs [data-id=modern-world]");
 const tabs=page.locator("#tabs");
 assert.deepEqual(await tabs.locator("button").evaluateAll(buttons=>buttons.map(b=>b.dataset.id)),
  ["world","early-humans","mesopotamia","egypt","greece","rome","middle-ages","modern-world"]);
 assert.equal(await page.locator("header.top a[href*=computer-class]").count(),0);
 assert.ok(await tabs.evaluate(nav=>{
  const box=nav.getBoundingClientRect();
  return Array.from(nav.children).every(button=>{
   const r=button.getBoundingClientRect();
   return r.left>=box.left-1 && r.right<=Math.min(innerWidth,box.right)+1 && r.top>=box.top-1 && r.bottom<=box.bottom+1;
  });
 }),"Every unit fits in the header without horizontal scrolling");
 await tabs.locator("[data-id=modern-world]").click();
 assert.equal(await tabs.locator('[aria-current="true"]').getAttribute("data-id"),"modern-world");
}
async function checkNileSettlement(page){
 const viewport=page.viewportSize();
 const width=viewport.width;
 if(width===1280)await page.setViewportSize({width,height:900});
 await page.locator('#tabs [data-id="egypt"]').click();
 const menu=page.locator("#lab-menu");
 await menu.locator("summary").click();
 await checkNoHorizontalOverflow(page,"Atlas labs menu");
 await page.screenshot({path:path.join(artifacts,"atlas-labs-"+width+".png")});
 await page.keyboard.press("Escape");
 assert.equal(await menu.getAttribute("open"),null);
 assert.equal(await page.locator("#tabs [aria-current=true]").getAttribute("data-id"),"egypt");
 await menu.locator("summary").click();
 await menu.locator('a[href="nile-settlement.html"]').click();
 await page.locator('#map [data-site=A][aria-pressed=true]').waitFor();
 await checkNoHorizontalOverflow(page,"Nile village sites");
 assert.ok(await page.locator("#map").evaluate(map=>{
  const frame=map.getBoundingClientRect();
  return [...map.querySelectorAll("button")].every(pin=>{
   const r=pin.getBoundingClientRect();
   return r.left>=frame.left && r.right<=frame.right && r.top>=frame.top && r.bottom<=frame.bottom;
  });
 }),"All three village markers should fit inside the map");
 await capture(page,"nile-map-"+width);
 await page.locator("[data-level=high]").click();
 assert.equal(await page.locator("#homes").innerText(),"Flooded");
 await page.locator("#keep").click();
 assert.ok(await page.locator("#keep").isDisabled());
 await page.locator("[data-site=B]").click();
 assert.equal(await page.locator("#homes").innerText(),"Dry");
 await page.locator("[data-level=low]").click();
 assert.equal(await page.locator("#fields").innerText(),"1 of 4");
 await page.locator("[data-site=C]").click();
 assert.equal(await page.locator("#fields").innerText(),"0 of 4");
 await page.locator("#keep").click();
 await page.locator("#jump").click();
 await page.locator("#choice").selectOption("B");
 const argument="I would build on the ridge. A high flood reaches the homes at A and a low flood misses all four fields at C. I would accept a longer walk.";
 await page.locator("#reason").fill(argument);
 await page.reload();
 assert.equal(await page.locator("#reason").inputValue(),argument);
 assert.equal(await page.locator("#choice").inputValue(),"B");
 assert.equal(await page.locator("#observations li").count(),2);
 const submit=page.locator('#decision button[type="submit"]');
 const [file]=await Promise.all([page.waitForEvent("download"),submit.click()]);
 assert.equal(file.suggestedFilename(),"nile-settlement.txt");
 const work=fs.readFileSync(await file.path(),"utf8");
 for(const detail of ["B · High Ridge","Low Bank · High flood","Boat Landing · Low flood",argument])assert.ok(work.includes(detail));
 await page.locator("#observations button").first().click();
 await submit.click();
 assert.match(await page.locator("#result").innerText(),/two different flood heights/);
 await page.goto(origin+"/social-studies/#egypt-l1");
 await page.locator('#sheet a[href="nile-settlement.html"]').click();
 assert.ok(await page.locator("#keep").isDisabled());
 page.once("dialog",dialog=>dialog.accept());
 await page.locator("#clear").click();
 await page.reload();
 assert.equal(await page.locator("#observations li").count(),0);
 assert.equal(await page.locator("#reason").inputValue(),"");
 await page.setViewportSize(viewport);
}
async function checkEgyptPortrait(page){
 const viewport=page.viewportSize();
 const width=viewport.width;
 if(width===1280)await page.setViewportSize({width,height:900});
 await goto(page,"/social-studies/","#lab-menu summary");
 await page.locator("#lab-menu summary").click();
 await page.locator('#lab-menu a[href="egypt-art-studio.html"]').click();
 const painting=page.locator(".painting img");
 await painting.evaluate(img=>img.decode());
 assert.equal(await painting.evaluate(img=>img.naturalWidth),960);
 await page.evaluate(()=>document.fonts.ready);
 await capture(page,"egypt-art-study-"+width);
 await checkNoHorizontalOverflow(page,"Study the painting");
 assert.ok(await page.locator(".painting").evaluate(frame=>{
  const bounds=frame.getBoundingClientRect();
  return [...frame.querySelectorAll("button")].every(marker=>{
   const box=marker.getBoundingClientRect();
   return box.left>=bounds.left && box.right<=bounds.right && box.top>=bounds.top && box.bottom<=bounds.bottom;
  });
 }),"The painting should contain every detail button");
 await page.locator("#markers button").first().click();
 await page.locator("#zoom").click();
 assert.ok(await page.locator("#markers").isHidden());
 await page.locator("#zoom").click();
 const options=page.locator("#options button");
 await options.first().click();
 assert.match(await page.locator("#feedback").innerText(),/Look again/);
 for(const index of [1,0,2,1]){
  await options.nth(index).click();
  await page.locator("#next").click();
 }
 const pad=page.locator("#drawing");
 await pad.waitFor();
 await checkNoHorizontalOverflow(page,"Portrait grid");
 await capture(page,"egypt-art-draw-"+width);
 await page.locator("#colours button").filter({hasText:"Blue"}).click();
 assert.match(await page.locator("#meaning").innerText(),/New life/);
 await page.locator("#grid").click();
 assert.equal(await page.locator(".hair").isVisible(),false);
 const centre=()=>pad.evaluate(c=>Array.from(c.getContext("2d").getImageData(c.width/2,c.height/2,1,1).data));
 if(width===390)await pad.tap();
 else await pad.click();
 assert.ok((await centre())[3]>0,"A tap should leave ink");
 await page.locator("#undo").click();
 assert.equal((await centre())[3],0);
 await page.locator("#redo").click();
 await page.locator("[data-tool=line]").click();
 await pad.evaluate(c=>c.scrollIntoView({block:"center"}));
 const box=await pad.boundingBox();
 await page.mouse.move(box.x+box.width*.2,box.y+box.height*.75);
 await page.mouse.down();
 await page.mouse.move(box.x+box.width*.8,box.y+box.height*.75,{steps:6});
 await page.mouse.up();
 const ink=await pad.evaluate(c=>c.toDataURL());
 await page.reload();
 assert.equal(await pad.evaluate(c=>c.toDataURL()),ink,"Portrait must survive reload");
 await page.locator("[data-go=label]").click();
 await page.locator("#subject").fill("My coach");
 await page.locator("#choices").fill("I painted a small dog beside my coach. I used blue for new life.");
 await page.locator("#purpose").fill("The full eye makes it easy to recognize. The fish show the lively marsh Nebamun hoped to enjoy again.");
 await page.reload();
 assert.equal(await page.locator("#subject").inputValue(),"My coach");
 await checkNoHorizontalOverflow(page,"Portrait gallery label");
 await capture(page,"egypt-art-label-"+width);
 const [file]=await Promise.all([page.waitForEvent("download"),page.locator("#gallery button[type=submit]").click()]);
 assert.equal(file.suggestedFilename(),"egyptian-portrait.png");
 const image=fs.readFileSync(await file.path());
 assert.equal(image.toString("ascii",1,4),"PNG");
 assert.equal(image.readUInt32BE(16),1870);
 assert.ok(image.readUInt32BE(20)>=1360);
 await file.saveAs(path.join(artifacts,"egypt-art-handin-"+width+".png"));
 page.once("dialog",dialog=>dialog.accept());
 await page.locator("#reset").click();
 await page.goto(origin+"/social-studies/#egypt-l5");
 await page.locator('#sheet a[href="egypt-art-studio.html"]').click();
 await page.locator("[data-step=draw]").click();
 assert.equal((await centre())[3],0,"New artists should have a blank grid");
 await page.setViewportSize(viewport);
}
async function checkHouse12(page){
 const viewport=page.viewportSize();
 const width=viewport.width;
 if(width===1280)await page.setViewportSize({width,height:900});
 await goto(page,"/social-studies/","#lab-menu summary");
 await page.locator("#lab-menu summary").click();
 await page.locator('#lab-menu a[href="house-12.html"]').click();
 const cells=page.locator("#grid button"),options=page.locator("#options button");
 await cells.last().waitFor();
 await page.waitForLoadState("load");
 await page.evaluate(()=>document.fonts.ready);
 assert.equal(await cells.count(),6);
 assert.equal(await page.locator("#report").isVisible(),false);
 await checkNoHorizontalOverflow(page,"House 12 grid");
 await capture(page,"house-12-site-"+width);
 if(width===390){
  await cells.first().tap();
 }else{
  const box=await cells.first().boundingBox();
  for(const fraction of [.4,.6]){
   await page.mouse.move(box.x+.18*box.width,box.y+fraction*box.height);
   await page.mouse.down();
   await page.mouse.move(box.x+.82*box.width,box.y+fraction*box.height,{steps:8});
   await page.mouse.up();
  }
 }
 assert.match(await page.locator("#object").innerText(),/Storage jar/);
 await options.first().click();
 assert.match(await page.locator("#feedback").innerText(),/interpretation/);
 assert.equal(await page.locator("#entries li").count(),0);
 await options.last().click();
 await page.locator("#note-A1").fill("Grain could also be wages.");
 await cells.nth(1).press("Enter");
 await options.first().click();
 await cells.nth(2).click();
 await options.last().click();
 await page.locator("#next").click();
 await page.locator("#first").selectOption({index:2});
 await page.locator("#clue").selectOption("B1");
 await page.locator("#prediction button").click();
 await page.reload();
 assert.match(await page.locator("#early").innerText(),/scribe/);
 assert.match(await page.locator("#entries").innerText(),/Grain could also be wages/);
 assert.equal(await page.locator("#grid .filed").count(),3);
 assert.equal(await page.locator("#report").isVisible(),false);
 for(const i of [3,4,5]){
  await cells.nth(i).click();
  await options.nth(i===5 ? 1 : 0).click();
 }
 await page.locator("#next").click();
 assert.equal(await page.locator("#entries li").count(),6);
 assert.match(await page.locator("#report").innerText(),/loose soil/);
 await page.locator("#final").selectOption({index:3});
 await page.locator("#reason").fill("A1 and A1");
 await page.locator("#alternative").fill("A scribe could have kept the record. I would look for a signed list.");
 const submit=page.locator("#case button");
 await submit.click();
 assert.match(await page.locator("#result").innerText(),/two different/);
 await page.locator("#reason").fill("A1 could be grain pay. C2 links the grain to painters. The new evidence changed my mind.");
 await page.reload();
 await checkNoHorizontalOverflow(page,"House 12 report");
 await capture(page,"house-12-report-"+width);
 const [file]=await Promise.all([page.waitForEvent("download"),submit.click()]);
 assert.equal(file.suggestedFilename(),"house-12-report.txt");
 const report=fs.readFileSync(await file.path(),"utf8");
 for(const phrase of ["First theory","Wooden palette","Grain could also be wages.","Fish bones","Limestone flake","Loose beads","Pottery fragment","A family of skilled workers","changed my mind","signed list"])assert.ok(report.includes(phrase),phrase);
 page.once("dialog",dialog=>dialog.accept());
 await page.locator("#reset").click();
 await page.goto(origin+"/social-studies/#egypt-l7");
 await page.locator('#sheet a[href="house-12.html"]').click();
 await cells.last().waitFor();
 assert.equal(await page.locator("#grid .open").count(),0);
 assert.equal(await page.locator("#reason").inputValue(),"");
 await page.setViewportSize(viewport);
}
async function checkEgyptWorkbooks(page){
 const viewport=page.viewportSize(),width=viewport.width;
 if(width===1280)await page.setViewportSize({width,height:900});
 const el=s=>page.locator(s);
 const click=s=>el(s).click();
 const fill=(s,v)=>el(s).fill(v);
 const select=(s,n)=>el(s).selectOption({index:n});
 async function open(file){
  await goto(page,"/social-studies/","#lab-menu summary");
  await click("#lab-menu summary");
  await click('#lab-menu a[href="'+file+'"]');
  await el("#download").waitFor();
  await page.waitForLoadState("load");
  await page.evaluate(()=>document.fonts.ready);
 }
 async function shot(name){
  await checkNoHorizontalOverflow(page,name);
  await capture(page,"improved-"+name+"-"+width);
 }
 async function download(name,phrases){
  const [file]=await Promise.all([page.waitForEvent("download"),click("#download")]);
  assert.equal(file.suggestedFilename(),name+".txt");
  const report=fs.readFileSync(await file.path(),"utf8");
  for(const phrase of phrases)assert.ok(report.includes(phrase),phrase);
 }
 async function reset(){
  page.once("dialog",dialog=>dialog.accept());
  await Promise.all([page.waitForEvent("load"),click("#clear")]);
  assert.equal(await el("input:checked").count(),0);
  assert.match(await el("#status").innerText(),/0 of 4/);
 }
 await open("egypt-pharaoh-report-cards.html");
 await shot("cards");
 assert.ok(await el("#review-evidence").isDisabled());
 const notes=["Her ships brought incense trees.","He built a new capital.","He signed a treaty.","She learned Egyptian."];
 for(let i=0;i<4;i++){
  assert.ok(await el("#ruler-info img").evaluate(async img=>{await img.decode();return img.naturalWidth>500}));
  for(let j=0;j<4;j++)await click("#g"+i+"-"+j+"-"+(j===1?4:j));
  await click("#review-evidence");
  assert.ok(await el("#evidence").isVisible());
  await fill("#best-"+i,notes[i]);
  if(i===0) {
   await page.reload();
   assert.ok(await el("#g0-1-4").isChecked());
   assert.equal(await el("#best-0").inputValue(),notes[0]);
   await download("pharaoh-report-cards-draft",[notes[0],"Defence ?","unfinished"]);
  }
  await click("#next-ruler");
 }
 await click("#spin0-0");
 await el("#spin-questions button").first().click();
 assert.match(await el("#spin-questions .feedback").first().innerText(),/reason/);
 const why=["The king wanted credit.","The long delay casts doubt on revenge.","Known to have leaves room for uncertainty."];
 for(let i=0;i<3;i++){
  await click("#spin"+i+"-"+(i===2?0:1));
  await fill("#why-"+i,why[i]);
  await el("#spin-questions button").nth(i).click();
  assert.match(await el("#spin-questions .feedback").nth(i).innerText(),/matches/);
 }
 await fill("#both","Both sides give different details.");
 await click("[data-go=case]:visible");
 assert.equal(await el("#comparison dd").count(),16);
 assert.match(await el("#comparison").innerText(),/incense trees/);
 await fill("#highest","Her trade changed my mind.");
 await fill("#gap","I would look for army records.");
 await select("#case-options",2);
 await fill("#case-text","His new capital was abandoned and the temples reopened.");
 await shot("comparison");
 await click("[data-go=voice]");
 await select("#voice",1);
 for(const [i,line] of ["I sent ships to Punt.","I had a temple built.","I deserve to be remembered.","Look at my monuments."].entries()){
  await fill("#line-"+(i+1),line);
  if(i<3)await select("#kind-"+(i+1),i<2?1:2);
 }
 await fill("#distinction","A wish is different from an event.");
 await page.reload();
 await shot("voice");
 await download("pharaoh-report-cards",[...notes,...why,"army records","new capital","[Fact] I sent","[Opinion] I deserve","A wish"]);
 await reset();
 assert.equal(await el("#best-0").inputValue(),"");
 await open("egypt-trade-desk.html");
 await shot("trade");
 await click("[data-trade-task]");
 await el('[data-map-partner="0"]').press("Enter");
 await click("[data-trade-task]");
 await click("[data-partner-choice='4']");
 const plans=[["cedar",1,1],["bronze",2,2],["incense",4,3],["lapis",3,6]];
 for(const [name,p,r] of plans){
  await select("#"+name+"-partner",p);
  await select("#"+name+"-route",r);
  await fill("#"+name+"-return","Grain");
 }
 for(const id of ["cedar","incense","lapis"])await click("#priority-"+id);
 assert.equal(await el("[data-priority]:checked").count(),2);
 assert.match(await el("#dispatch").innerText(),/Uncheck one/);
 await fill("#mission-reason","The temple needs both.");
 await click("[data-check-mission]");
 assert.match(await el("[data-mission-feedback]").innerText(),/other traders/);
 await fill("#trade-reason","The stone passed through Mesopotamia.");
 await click("[data-check-mission]");
 assert.match(await el("[data-mission-feedback]").innerText(),/ready/);
 await page.reload();
 assert.equal(await el("[data-priority]:checked").count(),2);
 assert.match(await el("[data-order]").innerText(),/Request 2 of 5/);
 assert.match(await el("[data-order]").innerText(),/That fits/);
 await click("#mission-panel [data-go=punt]");
 for(const [n,id] of ["a","b","c"].entries())await select("#clue-"+id,n+1);
 await select("#punt-confidence",1);
 await click("[data-check-punt]");
 assert.match(await el("[data-punt-feedback]").innerText(),/pinpoint/);
 await select("#punt-confidence",2);
 await fill("#punt-reason","The baboons give us a region.");
 await click("[data-check-punt]");
 assert.equal(await el("#punt-panel .feedback.good").count(),4);
 await click("[data-go=wreck]:visible");
 await select("#place-copper",1);
 await click("[data-check-cargo]");
 assert.match(await el("#hint-copper").innerText(),/island/);
 for(const [id,n,use] of [["copper",3,"Bronze"],["ebony",4,"Furniture"],["pottery",1,"Carrying oil"],["scarab",2,"Jewellery"]]){
  await select("#place-"+id,n);
  await fill("#use-"+id,use);
 }
 await click("[data-check-cargo]");
 assert.match(await el("[data-cargo-feedback]").innerText(),/4 of 4/);
 assert.match(await el("#hint-scarab").innerText(),/owned the ship/);
 await shot("wreck");
 await fill("#cargo","The cargo links distant places.");
 await fill("#compare","A king could ask for gold without receiving it.");
 await page.reload();
 assert.equal(await el("#use-pottery").inputValue(),"Carrying oil");
 await click("[data-go=ideas]");
 await select("#innovation",2);
 await fill("#reasons","My alarm and the school timetable.");
 await fill("#rival","The calendar tells me which day.");
 await fill("#borrowed","They kept using horses.");
 await download("royal-trade-desk",["Cedar · Send now","Lapis · Waiting","passed through Mesopotamia","baboons","Carrying oil","Royal link — Egypt","without receiving","school timetable","calendar","horses"]);
 await reset();
 assert.equal(await el("#compare").inputValue(),"");
 assert.match(await el("[data-order]").innerText(),/find a supplier/);
 await page.setViewportSize(viewport);
}
async function checkMatterAndOrigins(page){
 const viewport=page.viewportSize(),width=viewport.width;
 if(width===1280)await page.setViewportSize({width,height:900});
 const el=s=>page.locator(s);
 const click=s=>el(s).click();
 const fill=(s,v)=>el(s).fill(v);
 async function picture(name,s){
  await page.evaluate(()=>document.fonts.ready);
  await checkNoHorizontalOverflow(page,name);
  assert.ok(await el(s).evaluate(x=>x.scrollWidth<=x.clientWidth+4),name+" should fit");
  await el(s).screenshot({path:path.join(artifacts,"field-"+name+"-"+width+".png"),animations:"disabled"});
 }
 async function file(s,name,phrases){
  const [download]=await Promise.all([page.waitForEvent("download"),click(s)]);
  assert.equal(download.suggestedFilename(),name);
  const contents=fs.readFileSync(await download.path(),"utf8");
  for(const p of phrases)assert.ok(contents.includes(p),name+" must include "+p);
 }
 async function clear(s){
  page.once("dialog",d=>d.accept());await click(s);
 }
 await goto(page,"/science/#matter/viscosity/ramp-lab","#vl-record");
 for(let i=0;i<4;i++){
  await click(`#ramp-lab [data-pair="${i}"]`);
  await click("#vl-record");
 }
 await click("#vl-record");
 assert.equal(await el("#vl-trials tr").count(),4);
 assert.match(await el("#vl-progress").innerText(),/4 of 4/);
 await fill("#vl-evidence","The warm syrup moved more quickly.");
 await fill("#vl-method","Use equal amounts on an identical ramp.");
 assert.ok(await el("#ramp-lab .tablewrap").evaluate(x=>x.scrollWidth<=x.clientWidth+1),"Read both fluids without scrolling");
 await picture("ramp","#ltool");
 await click("#vl-to-notes");
 assert.ok(await el("#fr-graph").isDisabled());
 await fill("#fr-0-1","0");
 assert.match(await el("#fr-result-0").innerText(),/positive/);
 for(const [i,pair] of [[2,3],[5,5],[5,7],[9,11],[17,23]].entries()){
  await fill("#fr-"+i+"-1",String(pair[0]));
  await fill("#fr-"+i+"-2",String(pair[1]));
 }
 await fill("#fr-claim","Water travelled at 8 cm/s in our test.");
 await page.reload();
 await el("#fr-claim").waitFor();
 assert.equal(await el("#vl-trials tr").count(),4);
 assert.match(await el("#fr-result-0").innerText(),/2.5 s · 8 cm\/s/);
 assert.match(await el("#fr-result-4").innerText(),/Viscosity #1/);
 await picture("notebook","#flow-notebook");
 await file("#fr-graph","flow-rate-graph.svg",["Flow rate (cm/s)","Honey","Water 8"]);
 await file("#fr-report","flow-rate-measurements.txt",["Average 2.5 s","Water travelled","Honey"]);
 await file("#vl-download","viscosity-investigation.txt",["warm syrup","equal amounts","Vegetable oil"]);
 await clear("#fr-clear");
 assert.equal(await el("#vl-trials tr").count(),4);
 await clear("#vl-clear");
 await goto(page,"/science/#matter/water/lake-lab","#wl-record");
 await click('#lake-lab [data-season="3"]');
 assert.match(await el("#wl-season").innerText(),/imaginary winter/);
 await click('#lake-lab [data-season="2"]');
 for(let i=0;i<5;i++){
  await click(`#lake-lab [data-sample="${i}"]`);
  await click("#wl-record");
 }
 await click("#wl-record");
 assert.equal(await el("#wl-trials tr").count(),5);
 assert.equal(await el("#wl-temp-value").innerText(),"0°C");
 await fill("#wl-answer","The densest sample was at four degrees.");
 await fill("#wl-what","More ice could form at the surface.");
 await page.reload();
 await el("#wl-record").waitFor();
 assert.match(await el("#wl-progress").innerText(),/5 of 5/);
 assert.ok(await el(".lake-depths").evaluate(x=>x.scrollWidth<=x.clientWidth+1),"See the whole winter lake without scrolling");
 await picture("lake","#ltool");
 await file("#wl-download","lake-density-investigation.txt",["liquid 4°C, density index 1.0000","ice 0°C, density index 0.9200","four degrees","More ice"]);
 await clear("#wl-clear");
 await goto(page,"/social-studies/","#lab-menu summary");
 await click("#lab-menu summary");
 await click('#lab-menu a[href="greece-troy-casefile.html"]');
 await el("#layers button").last().waitFor();
 await fill("#first","A photograph shows what Sophia wore.");
 await click("#witness summary");
 await fill("#trust","Sophia was in Athens.");
 await el("#layers button").nth(3).click();
 assert.match(await el("#stratum").innerText(),/gold hoard/i);
 await el("#war").selectOption("VI");
 await el("#gold").selectOption("II");
 await click("#dates");
 assert.match(await el("#date-feedback").innerText(),/before 1200/);
 await el("#war").selectOption("VIIa");
 await click("#dates");
 assert.match(await el("#date-feedback").innerText(),/1,100/);
 await fill("#dating","The gold predates the proposed conflict.");
 for(const [i,v] of ["supported","not","contradicted"].entries())await el("#c"+(i+1)).selectOption(v);
 await click("#check");
 await fill("#response","A settlement can be real without a wooden horse.");
 await page.reload();
 await el("#layers button").last().waitFor();
 assert.match(await el("#stratum").innerText(),/gold hoard/i);
 await click("#dates");
 await click("#check");
 await picture("troy","main");
 await file("#download","troy-evidence-verdict.txt",["in Athens","Troy VIIa","predates","without a wooden horse"]);
 await click("#clear");
 await click('footer a[href="rome-evidence-desk.html"]');
 await el("#claims button").last().waitFor();
 await click("#reveal summary");
 await fill("#revision","The story was still popular during the Renaissance.");
 await click("#download");
 assert.match(await el("#handin").innerText(),/two claims/);
 await el("#claims button").nth(1).click();
 await el("#verdict-1").selectOption("Supported");
 await fill("#why-1","Post holes point to a settlement.");
 await el("#claims button").nth(7).click();
 await el("#verdict-7").selectOption("Possible");
 await fill("#why-7","The wall does not name anyone.");
 await click("#test");
 assert.match(await el("#comment").innerText(),/cannot name/);
 await fill("#year","726");
 await fill("#response","The huts and wall support the date range but do not name Romulus.");
 await page.reload();
 await el("#test").waitFor();
 assert.equal(await el("#recap li").count(),2);
 assert.equal(await el("#why-7").inputValue(),"The wall does not name anyone.");
 await click("#date-check");
 assert.match(await el("#date-result").innerText(),/726 years/);
 await click("#test");
 await picture("rome","main");
 await file("#download","rome-evidence-verdict.txt",["Post holes point","does not name anyone","Renaissance","name Romulus"]);
 await clear("#clear");
 await page.reload();
 assert.equal(await el("#response").inputValue(),"");
 assert.equal(await el("#recap li").count(),0);
 await page.setViewportSize(viewport);
}
async function checkFieldActivities(page){
 const initial=page.viewportSize(),{width}=initial;
 if(width===1280)await page.setViewportSize({width,height:900});
 const el=s=>page.locator(s);
 const click=s=>el(s).click();
 const fill=(s,text)=>el(s).fill(text);
 const select=(s,v)=>el(s).selectOption(v);
 const reset=async s=>{page.once("dialog",d=>d.accept());await click(s)};
 const picture=async(id,s)=>{
  await page.evaluate(()=>document.fonts.ready);
  await checkNoHorizontalOverflow(page,id);
  assert.ok(await el(s).evaluate(x=>x.scrollWidth<=x.clientWidth+4),id+" should fit");
  await el(s).screenshot({path:path.join(artifacts,"lab5-"+id+"-"+width+".png"),animations:"disabled"});
 };
 async function download(s,filename,phrases){
  const [d]=await Promise.all([page.waitForEvent("download"),click(s)]);
  assert.equal(d.suggestedFilename(),filename);
  const content=fs.readFileSync(await d.path(),"utf8");
  for(const phrase of phrases)assert.ok(content.includes(phrase),filename+" must contain "+phrase+" in "+content);
 }
 await goto(page,"/science/#earth/e11-quakes/eq-case","#eq-test");
 await click("#eq-ring1");
 await select("#eq-x",{label:"F"});await select("#eq-y",{label:"8"});
 assert.match(await el("#eq-guide").innerText(),/F8/);
 await click("#eq-test");
 assert.match(await el("#eq-guide").innerText(),/all three station/);
 await click("#eq-ring2");await click("#eq-test");
 assert.match(await el("#eq-guide").innerText(),/C is too close/);
 const box=await el("#eq-map svg").boundingBox();
 await el("#eq-map svg").click({position:{x:box.width*252/492,y:box.height*84/396}});
 await click("#eq-test");
 assert.match(await el("#eq-guide").innerText(),/F2 fits/);
 await fill("#eq-proof","C rules out F8.");
 await fill("#eq-depth","30");await fill("#eq-distance","40");await click("#eq-record");
 await page.reload();
 await el("#eq-guide").waitFor();
 assert.match(await el("#eq-result").innerText(),/1 of 3/);
 assert.match(await el("#eq-trials").innerText(),/50.0 km/);
 await picture("quake","#eq-case");
 await download("#eq-download","earthquake-origins-investigation.txt",["First check: F8","Current pin: F2","C rules out F8","50.0 km"]);
 await reset("#eq-erase");await page.reload();
 assert.equal(await el("#eq-proof").inputValue(),"");
 await goto(page,"/science/#light/u3t2-refraction/rr-case","#rr-test");
 await click('[data-direction="away"]');
 assert.match(await el("#rr-result").innerText(),/Revise/);
 for(const [i,decision] of ["toward","toward","toward","away","reflect"].entries()){
  await click('[data-ray="'+i+'"]');await click('[data-direction="'+decision+'"]');
 }
 await fill("#rr-compare","Glass bends this incoming ray more.");
 await click("#rr-test");
 assert.match(await el("#rr-hint").innerText(),/Increase/);
 await fill("#rr-dial","55");await click("#rr-test");await click("#rr-record");
 await page.reload();
 await el("#rr-result").waitFor();
 assert.match(await el("#rr-progress").innerText(),/5 of 5/);
 assert.match(await el("#rr-hint").innerText(),/On target/);
 await picture("ray","#rr-case");
 await download("#rr-download","refraction-investigation.txt",["first Away from the normal","Glass bends","target reached","45°"]);
 await reset("#rr-erase");
 await goto(page,"/science/#earth/e5-drift/wed-case","#wed-board svg");
 const put=async(i,n)=>{await click('[data-piece="'+i+'"]');await el('#wed-board [data-slot="'+n+'"]').press("Enter")};
 await put(0,2);await click("#wed-test");
 assert.match(await el("#wed-fit").innerText(),/another look/);
 await click("#wed-undo");
 for(let i=0;i<6;i++)await put(i,i);
 await click("#wed-test");
 await fill("#wed-note","Fossils and glacial evidence helped.");
 await fill("#wed-distance","0");
 await select("#wed-answer-rocks","rocks");
 await page.reload();
 await el("#wed-fit").waitFor();
 assert.match(await el("#wed-fit").innerText(),/All six/);
 assert.equal(await el("#wed-distance").inputValue(),"0");
 assert.equal(await el("#wed-answer-rocks").inputValue(),"rocks");
 await picture("drift","#wed-case");
 await download("#wed-download","continental-drift-evidence.txt",["Pieces matched: 6 of 6","Fossils and glacial"]);
 await reset("#wed-erase");
 await goto(page,"/social-studies/","#lab-menu summary");await click("#lab-menu summary");
 await click('#lab-menu a[href="greece-assembly.html"]');
 await el("[data-seat]").first().waitFor();
 assert.equal(await el("[data-seat]").count(),26);
 await fill("#size","8");await el("#size").press("Tab");
 await click("#reveal");
 assert.match(await el("#prompt").innerText(),/Record a ballot/);
 for(const [i,v] of [0,1,1,1,1,0,1,2].entries()){
  await click('[data-seat="'+i+'"]');await click('[data-vote="'+v+'"]');
 }
 await click("#reveal");await click('[data-seat="1"]');
 assert.match(await el("#eligibility").innerText(),/Melitta.*Excluded/);
 await fill("#class-note","The inclusive vote changes the result.");
 await page.reload();
 await el("#tally").waitFor();
 assert.match(await el("#old-seats").innerText(),/3 of 8/);
 assert.match(await el("#all-seats").innerText(),/8 of 8/);
 await picture("assembly","main");
 await download("#vote-report","athens-class-vote.txt",["Assembly 2 · Everyone 2","Assembly 0 · Everyone 5","inclusive vote"]);
 await click("#solo-tab");await click("#record");
 await select("#case","1");await click("#record");
 await fill("#reason","Citizens voted directly but most residents could not take part. For the grain question, traders and women had interests in the choices even though their voices were excluded.");
 await download("#download","assembly-investigation.txt",["Imported grain","Public building","traders and women"]);
 await reset("#reset");await click("#live-tab");await reset("#clear-vote");
 await click('footer a[href="rome-republic-power-map.html"]');
 const buttons=el("#situations button"),offices=el("#offices button");
 await buttons.last().waitFor();
 await offices.nth(2).click();
 assert.match(await el("#advice").innerText(),/Reconsider/);
 for(const [n,k] of [0,3,1,2,0,4,2,1].entries()){
  await buttons.nth(n).click();await offices.nth(k).click();
  if(n===1)await click("#block");
  if(n===4)await click("#allow");
  await fill("#rule-"+n,"My decision involved "+await offices.nth(k).innerText());
 }
 await fill("#veto","The cost can be a delay.");
 await fill("#laws","Public laws could still be unfair.");
 await fill("#explain","Only some residents could vote.");
 await buttons.nth(1).click();await page.reload();
 assert.match(await el("#progress").innerText(),/8 of 8/);
 assert.match(await el("#outcome").innerText(),/blocked/);
 await picture("republic","main");
 await download("#download","roman-republic.txt",["proposal is blocked","go forward for a decision","Only some residents"]);
 await reset("#clear");await page.reload();
 assert.equal(await el("#rule-1").inputValue(),"");
 await page.setViewportSize(initial);
}
async function checkFrostLake(page,phone=false){
 const old=page.viewportSize(),width=old.width;
 const at=s=>page.locator(s).first(),click=s=>at(s).click(),fill=(s,t)=>at(s).fill(t);
 if(!phone)await page.setViewportSize({width,height:900});
 const photo=async label=>{
  await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
  await checkNoHorizontalOverflow(page,"Frost Lake "+label);
  if(await at("#panel").isVisible())assert.ok(await at("#panel").evaluate(el=>el.scrollWidth<=el.clientWidth+3),label);
  await capture(page,"frost-"+label+"-"+width);
 };
 const arrive=async()=>{
  await at("#action:not([hidden])").waitFor({timeout:18000});
  await click("#action");await at("#panel[open]").waitFor();
 };
 const boat=async()=>{
  await click('[data-ball="1"]');await click("#cargo");await photo("boat");
  assert.match(await at("#floatState").innerText(),/^1 weight · 41 g/);
  await click("#max");assert.match(await at("#trial").innerText(),/held 2/);
  await at("#width").selectOption("5");await click("#max");assert.match(await at("#trial").innerText(),/held 4/);
 };
 await goto(page,"/science/",'.sz-hero a[href="matter-density-fluids-lab.html"]');
 await photo("science");
 await click('.sz-hero a[href="labs.html"]');await fill("#lab-search","Frost Lake");await photo("lablist");
 assert.equal(await at("#unit-matter .unit-meta").innerText(),"Available · 1 activity");
 if(!phone)await page.emulateMedia({reducedMotion:"no-preference"});
 await click('a[href="matter-density-fluids-lab.html"]');await at("#pin[style]").waitFor();
 await photo("dock");await click("#journal");await photo("map");await click("#back");
 if(phone){
  await goto(page,"/science/labs.html","#lab-search");
  await goto(page,"/science/matter-density-fluids-lab.html#boat","[data-ball]");
  await boat();await photo("result");await click("#record");
  await fill("#entry3","The larger hull could take two more weights.");
  await page.reload();await at("#journal").waitFor();await click("#journal");await click("#book");
  assert.match(await at("#entry3").inputValue(),/larger hull/);
  assert.match(await at("#body").innerText(),/48 cm³/);
  await click("#map");await click('[data-travel="1"]');await arrive();
  await click("#measure");await click("#measure");await photo("solid");
  await click("#leave");await click("#journal");await click('[data-travel="3"]');await arrive();
  await click("#push");await click('[data-gas="1"]');await click('[data-temp="2"]');await photo("ice");
  return;
 }
 await click("#guide");await arrive();await click('[data-guess="1"]');
 for(let j=0;j<3;j++)await click("#spread");
 await photo("dye");await click("#balloon");await click('[data-bath="0"]');await click('[data-bath="1"]');await photo("balloon");
 await click('[data-heatanswer="0"]');assert.match(await at("#feedback").innerText(),/sealed/);
 await click('[data-heatanswer="1"]');await fill("#entry1","The mass stayed the same.");await click("#next");await arrive();
 for(const [i,[end,vol,rho,side,id]] of [["54","12","2.70","Sink","A"],["60","25","0.24","Float","B"],["59","7","8.96","Sink","C"],["61","15","1.18","Sink","D"]].entries()){
  await click("#measure");await click("#measure");
  if(i===0){
   await photo("solid");await fill("#end","53");await click("#verify");assert.match(await at("#feedback").innerText(),/dashed/);
  }
  await fill("#end",end);await fill("#vol",vol);await fill("#rho",rho);await at("#float").selectOption(side);await at("#material").selectOption(id);await click("#verify");
  await click(i===3?"#finish":"#another");
 }
 await photo("table");await click("#next");await arrive();
 await click('[data-pour="2"]');assert.match(await at("#feedback").innerText(),/highest/);
 for(let j=0;j<5;j++)await click('[data-pour="'+j+'"]');
 for(let j=0;j<4;j++)await click('[data-drop="'+j+'"]');
 await photo("layers");await click("#shape");await boat();await click("#boatDone");await click("#next");await arrive();
 await click("#push");await photo("press");await click('[data-gas="1"]');
 for(let j=0;j<3;j++)await click('[data-temp="'+j+'"]');
 await photo("ice");await click('[data-densest="2"]');await click("#next");await arrive();
 await fill("#estimate","56");await click("#go");await photo("sailing");
 await click('[data-lane="2"]');assert.match(await at("#warning").innerText(),/Ice ahead/);
 for(let j of [0,2,1,0])await click('[data-lane="'+j+'"]');
 await at("#finishTrip").waitFor();await photo("delivery");await click("#finishTrip");await photo("report");
 await page.emulateMedia({reducedMotion:"reduce"});
 const [file]=await Promise.all([page.waitForEvent("download"),click("#download")]);
 const log=fs.readFileSync(await file.path(),"utf8");
 for(const word of ["4 of 4","The mass stayed the same","Copper","2.70","4 weights","honey","Delivered 4"])assert.ok(log.includes(word),word);
 await click("#back");await click("#pause");page.once("dialog",d=>d.accept());await click("#reset");
 await page.waitForFunction(()=>document.querySelector("#objective")?.textContent.includes("0/4"));
 await page.setViewportSize(old);
}


async function checkOxygenRun(page,phone=false){
 const old=page.viewportSize(),width=old.width;
 if(!phone)await page.setViewportSize({width:1280,height:900});
 const at=s=>page.locator(s).first(),click=s=>at(s).click(),pick=i=>click('[data-pick="'+i+'"]');
 const photo=async name=>{
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await checkNoHorizontalOverflow(page,"Oxygen Run "+name);
  if(await at("#panel").isVisible())assert.ok(await at("#panel").evaluate(e=>e.scrollWidth<=e.clientWidth+2));
  await capture(page,"oxygen-"+name+"-"+width);
 };
 const time=async v=>at("#time").evaluate((e,i)=>{e.value=String(i);e.dispatchEvent(new Event("input",{bubbles:true}))},v);
 const targets=async()=>{
  await at(".pick").waitFor();
  assert.ok(await page.evaluate(()=>{
   const bottom=document.getElementById("task").getBoundingClientRect().top;
   return [...document.querySelectorAll(".pick>span")].every(b=>{
    const r=b.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.bottom<bottom+1;
   });
  }),"Every control fits above the question.");
 };
 await goto(page,"/science/",'.sz-hero a[href="oxygen-run.html"]');
 await page.evaluate(()=>document.fonts.ready);await photo("science");
 await click('.sz-hero a[href="labs.html"]');await at("#lab-search").fill("Oxygen Run");
 await photo("labs");await click('a[href="oxygen-run.html"]');await targets();await photo("start");
 await click("#map");
 assert.equal(await page.locator("#delivery .rowline").count(),7);
 assert.equal(await page.locator("#returnTrip .rowline").count(),4);
 assert.match(await at("#delivery .rowline").innerText(),/Lung capillary/);
 assert.match(await at("#returnTrip .rowline").innerText(),/Leaving the muscle/);
 await photo("map");await click("#resume");
 if(phone){
  await at('[data-pick="1"]').tap();await photo("blood");await click("#next");
  await at("#auto").tap();await photo("flight");await click("#skip");
  await targets();await photo("vessel");await pick(2);await click("#next");
  await click("#map");await click('[data-jump="6"]');await targets();await photo("cell");
  await pick(2);await photo("equation");await click("#next");
  await click("#pulse");await time(0);await click("#record");await time(8);await photo("graph");
  await click("#log");await at("#note1").fill("The pulmonary vein is an exception.");
  await page.reload();await at("#picks .pick").waitFor();
  assert.match(await at("#zone").innerText(),/Leaving the muscle/);
  await click("#map");await click("#report");
  assert.match(await at("#note1").inputValue(),/pulmonary/);await photo("writing");
  return;
 }
 await pick(0);assert.match(await at("#feedback").innerText(),/infection/);await photo("hint");
 for(const [i,n] of [1,2,0,1,2,0,2,1,0,2,1].entries()){
  await targets();
  if([2,4,6,7,10].includes(i))await photo("stop"+i);
  if(i===1)await page.keyboard.press("3");else await pick(n);
  await at("#next").waitFor();
  if(i!==6)assert.ok(await at("#body img").evaluate(async e=>{await e.decode();return e.naturalWidth>0}));
  if([0,2,6].includes(i))await photo("recap"+i);
  if(i===4){
   await click("#compare");await click("#step");await click("#step");await click("#step");
   assert.equal(await page.locator(".molecule.moved").count(),2);
   assert.match(await at("#inside").innerText(),/5/);await photo("exchange");await click("#backTo");
  }
  if(i===3){await click("#direct");continue}
  await click("#next");
  if(i===0){
   await click("#auto");await photo("flight");
   await at("#continue").waitFor({timeout:24000});assert.match(await at("#title").innerText(),/4 of 4/);await click("#continue");
  }
  if(i===7){await page.keyboard.down("d");await page.waitForTimeout(100);await page.keyboard.up("d");await click("#pause");await click("#resume");await click("#skip")}
 }
 await time(0);await click("#record");await time(8);await click("#record");await time(12);await click("#record");assert.match(await at("#tip").innerText(),/earliest/);
 await time(13);await click("#record");await photo("graph");
 await click("#log");await at("#note0").fill("Oxygen diffuses into the muscle.");await photo("report");
 const [file]=await Promise.all([page.waitForEvent("download"),click("#download")]);
 const txt=fs.readFileSync(await file.path(),"utf8");
 for(const v of ["11 of 11","Oxygen diffuses","Minute 8 · 142 bpm","Minute 13 · 76 bpm","Recovery check · Complete","Equal exchanges","Oxygen loaded","Lung capillary"])assert.ok(txt.includes(v),v);
 await click('[data-fix="0"]');await pick(1);await click("#next");assert.equal(await page.locator("[data-fix]").count(),0);
 await click("#back");await click("#pause");page.once("dialog",d=>d.accept());await click("#reset");
 await click("#map");assert.match(await at(".mark").innerText(),/0 of 11/);await click("#resume");
 await goto(page,"/science/#cells/circulatory",'a[href="oxygen-run.html#heart"]');await photo("lesson");
 await click('a[href="oxygen-run.html#heart"]');await at(".pick").waitFor();
 assert.match(await at("#zone").innerText(),/Leaving the lungs/);
 await page.setViewportSize(old);
}

async function checkThebes(page,phone=false){
 const old=page.viewportSize(),width=old.width,at=s=>page.locator(s).first(),click=s=>at(s).click();
 if(!phone)await page.setViewportSize({width:1280,height:900});
 const photo=async name=>{
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await checkNoHorizontalOverflow(page,"Thebes "+name);
  if(await at("#panel").isVisible())assert.ok(await at("#panel").evaluate(e=>e.scrollWidth<=e.clientWidth+2));
  await capture(page,"thebes-"+name+"-"+width);
 };
 const inspect=async()=>{
  await at("#action:not([hidden])").waitFor({timeout:22000});
  await click("#action");
  await at("#panel[open]").waitFor();
 };
 const check=async (...choices)=>{
  await click("#inspect");
  for(const v of choices)await click('[data-pick="'+v+'"]');
  await click("#check");
  await at("#onward").waitFor({timeout:5000});
 };
 await goto(page,"/social-studies/ancient-egypt-walk.html"+(phone?"#stop4":""),"#pin[style]");
 await page.evaluate(()=>document.fonts.ready);
 assert.equal(await at("#camera").getAttribute("aria-label"),"Switch to third person");
 await photo("street");await click("#journal");await photo("map");
 assert.equal(await page.locator("[data-go]").count(),8);await click("#back");
 if(phone){
  await at("#guide").tap();await inspect();
  await click("[data-goods='0']");assert.ok(await at("#inspect").isDisabled());
  await click("[data-goods='2']");await photo("trade");await check(0);
  await at("#e6").fill("Linen and grain covered the price.");await click("#free");
  await page.reload();await at("#pin[style]").waitFor();
  assert.match(await at("#bearing").innerText(),/Nile quay/);
  assert.match(await at("#objective").innerText(),/1\/8/);
  await click("#journal");await click("#book");
  await at("#e6").evaluate(e=>e.closest("details").open=true);
  assert.match(await at("#e6").inputValue(),/Linen/);await photo("writing");
  await click("#close");await click("#role");await click('[data-role="2"]');
  await click("#journal");await click('[data-go="6"]');await inspect();
  await photo("columns");await click("#swap");await photo("ruins");await check(0);
  await click("#free");await click("#role");await click('[data-role="0"]');
  assert.ok(await page.evaluate(()=>JSON.parse(sessionStorage.getItem("thebes-field-1")).z>-12));
  return;
 }
 await click("#guide");await inspect();await click('[data-band="0"]');await photo("gauge");
 await click("#inspect");await click('[data-pick="0"]');await click("#check");
 assert.match(await at("#response").innerText(),/height/);await click('[data-pick="1"]');await click("#check");
 await at("#e0").fill("I saw a low mark.");await at("#e1").fill("Dry fields meant a smaller crop.");
 await click("#onward");await inspect();await click("#lift");await click("#lift");await photo("field");await check(2);
 await click("#onward");await inspect();await photo("barge");await check(2,0);
 await click("#onward");await inspect();await click('[data-goods="0"]');await click('[data-goods="2"]');await photo("trade");await check(0);
 await click("#onward");await inspect();await photo("scribe");await click("#source");await photo("compare");await click("#model");await check(1);
 await click("#onward");await inspect();await photo("mural");await click("#source");
 assert.ok(await at("#nebamun").evaluate(async e=>{await e.decode();return e.naturalWidth>0}));
 await photo("source");await click("#model");await check(1,2);
 await click("#onward");await inspect();await photo("gate");await click("#pass");
 await inspect();assert.ok(await at("#inspect").isDisabled());
 await photo("columns");await click("#swap");await photo("ruins");await click("#swap");await check(0);
 await click("#onward");await inspect();await click("#pass");await inspect();await photo("shrine");await check(2);
 await click("#onward");await at("#w6").fill("The painted ceiling is gone.");
 await photo("report");
 const [file]=await Promise.all([page.waitForEvent("download"),click("#export")]);
 const report=fs.readFileSync(await file.path(),"utf8");
 for(const s of ["8 of 8","I saw a low mark","Dry fields","painted ceiling is gone","Column hall No","Sanctuary No","Sanctuary Yes","Modern ruins","Limestone Cargo Barge"])assert.ok(report.includes(s),s);
 await click("#close");await click("#pause");page.once("dialog",d=>d.accept());await click("#restart");
 await page.waitForFunction(()=>document.querySelector("#objective")?.textContent.includes("0/8"));
 await page.setViewportSize(old);
}

async function checkAegean(page,phone=false){
 const initial=page.viewportSize(),width=initial.width;
 if(!phone)await page.setViewportSize({width:1280,height:900});
 const at=s=>page.locator(s).first(),click=s=>at(s).click();
 const photo=async name=>{
  await checkNoHorizontalOverflow(page,"Greece walk "+name);
  if(await at("#panel").isVisible())assert.ok(await at("#panel").evaluate(e=>e.scrollWidth<=e.clientWidth+2));
  await capture(page,"aegean-"+name+"-"+width);
 };
 const arrive=async(talk=false)=>{
  await at("#action:not([hidden])").waitFor({timeout:20000});
  if(talk){
   await click("#meet");await click("#ask1");
   assert.match(await at("#evidence").innerText(),/Class evidence/);
   if(phone){
    assert.match(await at("#title").innerText(),/Theron/);
    await click("#other");assert.match(await at("#title").innerText(),/Melitta/);
    await click("#ask2");
   }
   await click("#pinFact");assert.match(await at("#pinFact").innerText(),/Saved/);
   await photo("talk");await click("#begin");
  }else await click("#action");
  await at("#picks").waitFor();
 };
 async function answer(a){
  if(typeof a==="number")await at("#quantity").fill(String(a));
  else for(const n of a)await click('[data-option="'+n+'"]');
  await click("#check");
 }
 if(phone){
  await goto(page,"/social-studies/greece-walk.html#l5","#pin[style]");
 }else{
  await goto(page,"/social-studies/","#lab-menu summary");
  await click("#lab-menu summary");await click('#lab-menu a[href="greece-walk.html"]');
  await at("#pin[style]").waitFor();
 }
 await page.evaluate(()=>document.fonts.ready);
 assert.equal(await at("#camera").getAttribute("aria-label"),"Switch to third person");
 await photo("town");
 await click("#journal");assert.equal(await page.locator("[data-travel]").count(),12);
 await photo("map");await click("#resume");
 if(phone){
  assert.match(await at("#objective").innerText(),/Assembly/);
  await at("#guide").tap();await arrive(true);
  await photo("vote");await answer([1,3]);
  await click("#manual");await page.reload();
  await at("#satchel").waitFor();assert.match(await at("#satchel").innerText(),/Ballot well/);
  await click("#guide");await arrive();await answer([0]);
  await at("#onward").waitFor();await photo("recap");
  await click("#list");await click('[data-read="4"]');
  assert.match(await at("#body").innerText(),/ostracism/i);
  await click("#list");await click("#notebook");await click("#facts summary");
  assert.match(await at("#facts").innerText(),/Melitta and Hippias/);return;
 }
 const answers=[
  [[1,3],[2]],[[0],[1]],[[2,1,3,0],[1,2]],[6,[2]],[[1,3],[0]],[[0,2],[1]],[[1],340],[[2,0,1],[0,2]],[[1],[2]],[[0],[1]],[[1],[1,2]],[[1,3,0,2],[2]]
 ];
 await click("#guide");
 for(const [i,[first,second]] of answers.entries()){
  await arrive(i===0);
  if(i===0){
   await answer([0,2]);assert.match(await at("#response").innerText(),/olives/);
   await photo("hint");await click('[data-option="0"]');await click('[data-option="2"]');
  }
  if(i===1){
   assert.ok(await at("#body img").evaluate(async e=>{await e.decode();return e.naturalWidth>0}));
   await photo("photo");
  }
  await answer(first);
  if([0,4,7].includes(i)){
   await click("#walk");await arrive();
   if(!i)await photo("quay");
  }
  await answer(second);await at("#onward").waitFor();
  assert.match(await at(".stamp").innerText(),new RegExp((i+1)+" of 12"));
  if(i===7)await photo("temple");
  await click("#onward");
 }
 await arrive();await photo("mosaic");await answer([3,1,0,2]);
 await at("#note0").fill("The two profiles have different opportunities.");
 await at("#note1").fill("The detail about Troy II matters.");
 const [download]=await Promise.all([page.waitForEvent("download"),click("#export")]);
 const file=fs.readFileSync(await download.path(),"utf8");
 for(const part of ["12 of 12","Timeline complete","Troy II matters","Not guilty","Citizen for a Day","Saved class evidence","Sea trade connected"])assert.ok(file.includes(part),part);
 assert.ok(!file.includes("I need to trade for grain"));
 await photo("report");
 await click('[data-practice="0"]');await answer([1,3]);await answer([2]);
 await at("#onward").waitFor();await click("#onward");
 assert.equal(await page.locator("[data-practice]").count(),0);
 assert.match(await at("#note1").inputValue(),/Troy II/);
 await click("#close");await click("#pause");page.once("dialog",d=>d.accept());await click("#restart");
 await page.waitForFunction(()=>document.querySelector("#objective")?.textContent.includes("0/12"));
 await page.setViewportSize(initial);
}

async function checkTroyGame(page,phone=false){
 const old=page.viewportSize(),width=old.width;
 if(!phone)await page.setViewportSize({width:1280,height:900});
 const at=selector=>page.locator(selector).first(),click=selector=>at(selector).click();
 await goto(page,"/social-studies/","#lab-menu summary");
 await click("#lab-menu summary");await click('#lab-menu a[href="troy.html"]');
 await at("#pin[style]").waitFor();
 await page.evaluate(()=>document.fonts.ready);
 await checkNoHorizontalOverflow(page,"Troy game");
 await capture(page,"troy-view-"+width);
 const frame=()=>at("#scene").evaluate(el=>el.toDataURL().slice(-8000));
 const before=await frame();
 if(phone)await at("#camera").tap();
 else await page.keyboard.press("c");
 await at('#camera[aria-label="Switch to third person"]').waitFor();
 await page.waitForFunction(()=>document.querySelector("#scene").width>1);
 await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
 assert.notEqual(await frame(),before);
 await capture(page,"troy-first-"+width);
 await click("#camera");
 if(phone){
  await at("#stick").waitFor();
  const box=await at("#stick").boundingBox();
  await page.touchscreen.tap(box.x+box.width/2,box.y+10);
 }else{
  await page.keyboard.down("w");await page.waitForTimeout(240);await page.keyboard.up("w");
  const pos=await page.evaluate(()=>JSON.parse(sessionStorage.getItem("troy-dig-1")));
  assert.ok(pos.z<15);
 }
 await click("#journal");await capture(page,"troy-map-"+width);
 await click('[data-go="0"]');
 for(let i=0;i<(phone?1:3);i++){
  await at("#action:not([hidden])").waitFor({timeout:25000});
  if(phone)await at("#action").tap();else await page.keyboard.press("e");
  await at("#brush").waitFor();
  if(!i&&!phone){
   const rect=await at("#dirt").boundingBox();
   await page.mouse.move(rect.x+8,rect.y+rect.height/2);await page.mouse.down();
   await page.mouse.move(rect.x+rect.width-8,rect.y+rect.height/2,{steps:14});await page.mouse.up();
   assert.ok(await at("#amount").evaluate(el=>el.value>0&&el.value<100));
   await capture(page,"troy-brush-"+width);
  }
  for(let k=0;k<4&&await at("#collect").isDisabled();k++)await click("#brush");
  await capture(page,"troy-find-"+width+"-"+i);await click("#collect");
  if(i===0){
   await click("#continue");await page.reload();
   await page.waitForFunction(()=>document.querySelector("#objective")?.textContent.includes("1/3"));
   if(phone){await click("#pause");await click("#resume");return}
   await click("#guide");
  }else await click("#next");
 }
 await at("#action:not([hidden])").waitFor({timeout:25000});await click("#action");
 for(const i of [0,2,1])await click('[data-layer="'+i+'"]');
 await click("#check");assert.match(await at("#result").innerText(),/BCE/);
 await click('[data-layer="0"]');await click('[data-layer="1"]');
 await click('[data-layer="0"]');await click('[data-layer="1"]');
 await click("#check");await click('[data-label="0"]');
 assert.match(await at("#result").innerText(),/fire/);
 await click('[data-label="1"]');await at("#notes").fill("The layers and the dates disagree with the claim.");
 await capture(page,"troy-solved-"+width);
 const [file]=await Promise.all([page.waitForEvent("download"),click("#download")]);
 assert.match(fs.readFileSync(await file.path(),"utf8"),/layers and the dates disagree/);
 await click("#more");await click("#pause");
 page.once("dialog",d=>d.accept());await click("#restart");
 await page.waitForFunction(()=>document.querySelector("#objective").textContent.includes("0/3"));
 await page.setViewportSize(old);
}

async function capture(page,label){
 await page.screenshot({path:path.join(artifacts,label+".png"),fullPage:true,animations:"disabled"});
}
async function checkNoHorizontalOverflow(page,label){
 const o=await page.evaluate(()=>({width:window.innerWidth,scroll:document.documentElement.scrollWidth}));
 assert.ok(o.scroll<=o.width+6,label+" overflows: "+JSON.stringify(o));
}

async function cellAndGreeceAssessments(page, width) {
 const viewport=page.viewportSize();
 await page.setViewportSize({width,height:width===390?844:900});
 await goto(page,"/science/#cells",'a[href="mystery-cell.html"]');
 await page.locator('a[href="mystery-cell.html"]').first().click();
 await page.locator("#begin-game").click();
 assert.match(await page.locator("#mc-field").getAttribute("aria-label"),/Slide A at 400/);
 await page.locator("#mc-slide").selectOption("cheek");
 await page.locator("#mc-objective").selectOption("10");
 assert.match(await page.locator("#mc-reading").innerText(),/Slide B · 100× total · 1800/);
 await page.locator("#mc-focus").fill("50");
 assert.equal(await page.locator("#mc-focus-status").innerText(),"Blurred");
 for(const [i,answers] of [[1,2],[0,1],[2,0],[1,2]].entries()){
  assert.equal(await page.locator("#mystery-instrument").isVisible(),i<2);
  for(const answer of answers)await page.locator("#choices button").nth(answer).click();
  await page.locator("#continue").click();
 }
 assert.match(await page.locator("#total").innerText(),/8 of 8/);
 for(const [route,test] of [["/science/mystery-cell.html#quiz","cells-test.html"],["/social-studies/greece-review-circuit.html#quiz","greece-test.html"]]){
  await goto(page,route,".uq-start");
  await page.locator(".uq-start").click();
  for(let i=0;i<8;i++){
   await page.locator(".uq-choice").first().click();
   await page.locator(".uq-next").click();
   assert.ok(await page.locator(".uq-feedback").isVisible());
   await page.locator(".uq-next").click();
  }
  assert.match(await page.locator(".uq-score").innerText(),/\/ 8/);
  await page.locator('a[href="'+test+'"]').last().click();
  await page.waitForLoadState("domcontentloaded");
  await page.locator("#q5").fill("My evidence.");
  await page.reload();
  assert.equal(await page.locator("#q5").inputValue(),"My evidence.");
  await checkNoHorizontalOverflow(page,test);
 }
 await goto(page,"/social-studies/#greece-l13",'#sheet a[href="greece-review-circuit.html"]');
 await page.locator('#sheet a[href="greece-review-circuit.html"]').first().click();
 for(const [i,v] of ["a","b","c","c","a","b"].entries())await page.locator('input[name="q'+(i+1)+'"][value="'+v+'"]').check();
 for(let i=1;i<=4;i++)await page.locator("#t"+i).selectOption(String(i));
 await page.locator("#check").click();
 assert.match(await page.locator("#result").innerText(),/6 of 6 choices correct. Timeline: correct/);
 await page.locator("#clear").click();
 assert.equal(await page.locator('input[type="radio"]:checked').count(),0);
 await page.setViewportSize(viewport);
}

async function unitAssessmentPair(page, width) {
 const originalViewport=page.viewportSize();
 await page.setViewportSize({width,height:width===390?844:900});
 for(const [folder,slug,unitRoute,scoreKeys] of [
  ["social-studies","mesopotamia","/social-studies/#mesopotamia",[[1,2],[0,1],[2,0],[1,2]]],
  ["science","matter","/science/#matter",[[1,2],[0,1],[2,0],[1,2]]]
 ]) {
  const review=slug+"-review.html",test=slug+"-test.html";
  await goto(page,unitRoute,'a[href="'+review+'"]');
  await page.locator('a[href="'+review+'"]').first().click();
  await page.waitForLoadState("domcontentloaded");
  await page.locator("#begin-game").click();
  for(const [i,[decision,reason]] of scoreKeys.entries()){
   await page.locator("#choices button").nth(i===0?(decision+1)%3:decision).click();
   if(slug==="matter"){
    const decisionText=await page.locator("#decision").innerText();
    await page.locator("#enlarge-evidence").click();
    const exhibit=page.locator("#evidence-view[open] figure");
    assert.ok(await exhibit.isVisible());
    if(i===2){
     assert.ok(await exhibit.locator("#pressure-model").isHidden());
     await exhibit.locator("input").focus();
     await page.keyboard.press("Home");
     assert.equal(await exhibit.locator(".readout output").first().innerText(),"12 mL");
    }
    if(i%2) await page.locator("#close-evidence").click();
    else await page.keyboard.press("Escape");
    assert.equal(await page.locator("#decision").innerText(),decisionText);
    assert.ok(await page.locator("#enlarge-evidence").evaluate(el=>el===document.activeElement));
    if(i===2) assert.equal(await page.locator("#syringe-volume").inputValue(),"12");
   }
   await page.locator("#choices button").nth(reason).click();
   assert.match(await page.locator("#round-result").innerText(),i===0?/1 of 2/:/2 of 2/);
   if(slug==="matter" && i===2){
    assert.ok(await page.locator("#pressure-model").isVisible());
    assert.equal(await page.locator("#syringe-pressure").innerText(),"1.50×");
    await page.locator("#syringe-volume").press("End");
    assert.equal(await page.locator("#syringe-pressure").innerText(),"1.00×");
    assert.equal(await page.locator(".gas-particle").count(),12);
   }
   await page.locator("#continue").click();
  }
  assert.match(await page.locator("#total").innerText(),/7 of 8/);
  await page.locator("#retry-rounds").click();
  assert.match(await page.locator("#progress").innerText(),/Round 1 of 1/);
  await page.locator("#choices button").nth(scoreKeys[0][0]).click();
  await page.locator("#choices button").nth(scoreKeys[0][1]).click();
  await page.locator("#continue").click();
  assert.match(await page.locator("#total").innerText(),/2 of 2/);
  assert.match(await page.locator("#summary").innerText(),/First game: 7 of 8 points.*1 of 1 missed round/);
  await page.locator('[data-mode="quiz"]').click();
  await page.locator(".uq-start").click();
  const originalMisses=[];
  for(const [pass,size] of [8,2,1].entries()){
   for(let i=0;i<size;i++){
    const question=await page.locator(".uq-question").evaluate(el=>el.lastChild.textContent);
    const correct=await page.evaluate(q=>window.UnitPrep.lessons.flatMap(lesson=>lesson.check).find(item=>item.q===q).c,question);
    const miss=pass===0?i<2:pass===1&&i===1;
    if(pass===0 && miss) originalMisses.push(question);
    if(pass) assert.equal(question,originalMisses[pass-1+i]);
    await page.locator(".uq-choice").nth(miss?(correct+1)%3:correct).click();
    await page.locator(".uq-next").click();
    assert.ok(await page.locator(".uq-feedback").isVisible());
    if(miss) assert.match(await page.locator(".uq-feedback").innerText(),/Correct answer:[\s\S]*You chose:/);
    await page.locator(".uq-next").click();
   }
   assert.equal(await page.locator(".uq-score").innerText(),"6 / 8");
   if(pass) assert.match(await page.locator(".uq-summary").innerText(),new RegExp(pass+" of 2"));
   if(pass<2){
    assert.equal(await page.locator("a.uq-review-lesson").count(),2-pass);
    assert.equal(await page.locator("a.uq-review-lesson").first().getAttribute("target"),"_blank");
    await page.locator("[data-retry-missed]").click();
   }else assert.equal(await page.locator("[data-retry-missed]").count(),0);
  }
  await page.locator("[data-restart-quiz]").click();
  assert.match(await page.locator(".uq-head").innerText(),/Question 1 of 8/);
  await page.locator('a[href="'+test+'"]').click();
  await page.waitForLoadState("domcontentloaded");
  await page.locator('#q5').waitFor();
  assert.equal(await page.locator('textarea[data-answer]').count(),5);
  await page.locator("#q1").fill("Evidence and reasoning for this sample.");
  await page.reload();
  assert.match(await page.locator("#q1").inputValue(),/reasoning/);
  await page.emulateMedia({media:"print"});
  assert.match(await page.locator("#q1-paper").innerText(),/reasoning/);
  await page.emulateMedia({media:"screen"});
  const file=page.waitForEvent("download");
  await page.locator("#download-test").click();
  assert.equal((await file).suggestedFilename(),slug+"-test-answers.txt");
  await page.locator("#reset-panel summary").click();
  await page.locator("#clear-test").click();
  assert.equal(await page.locator("#q1").inputValue(),"");
  await checkNoHorizontalOverflow(page,folder+" test "+width);
 }
 await page.setViewportSize(originalViewport);
}

async function egyptReview(page,width){
 const initialSize=page.viewportSize();
 await page.setViewportSize({width,height:width===390?844:900});
 await goto(page,"/social-studies/#egypt-l13",'a[href="egypt-fact-myth.html#quiz"]');
 await page.locator('a[href="egypt-fact-myth.html#quiz"]').first().click();
 await page.locator(".uq-start").click();
 assert.match(await page.locator(".uq-head").innerText(),/Question 1 of 7/);
 await page.locator('[data-mode="game"]').click();
 const correct=[false,true,false,true,true,false,false];
 for(const [i,fact] of correct.entries()){
  const chooseFact=i===2||i===5?!fact:fact;
  await page.getByRole("button",{name:chooseFact?"Fact":"Myth",exact:true}).click();
  await page.locator("#show-evidence").click();
  if([2,4,5].includes(i)){
   await page.locator(".source-inspector summary").click();
   if(i===2){
    await page.locator('[data-script="2"]').click();
    await page.locator("[data-project-stone]").click();
    await page.locator(".classroom-reveal [data-next]").click();
    assert.match(await page.locator(".classroom-reveal .reveal-answer").innerText(),/Hieroglyphs/);
    await page.keyboard.press("Escape");
   }else if(i===4){
    await page.locator('[data-partner-choice="3"]').click();
    assert.equal(await page.locator('[data-partner-choice="3"]').getAttribute("aria-pressed"),"true");
   }else{
    await page.locator('[data-nubia-phase="2"]').click();
    await page.locator("[data-pin]").click();
    await page.locator('[data-nubia-phase="3"]').click();
    assert.deepEqual(await page.locator("[data-comparison] h5").allTextContents(),["Egypt in Nubia","Kush in Egypt"]);
   }
   await checkNoHorizontalOverflow(page,"Egypt source "+i+" at "+width);
  }
  await page.locator("#next").click();
 }
 assert.match(await page.locator("#result").innerText(),/5 of 7/);
 await page.locator("#practise-missed").click();
 await page.locator(".uq-start").click();
 const lessons=[];
 for(let i=0;i<2;i++){
  lessons.push(await page.locator(".uq-lesson").innerText());
  assert.match(await page.locator(".uq-head").innerText(),/of 2/);
  await page.locator(".uq-choice").first().click();
  await page.locator(".uq-next").click();
  await page.locator(".uq-next").click();
 }
 assert.deepEqual(lessons.sort(),["Egypt and Nubia","Hieroglyphics and Scribes"]);
 await page.locator('[data-mode="game"]').click();
 assert.match(await page.locator("#result").innerText(),/5 of 7/);
 await page.locator("#practise-missed").click();
 assert.match(await page.locator(".uq-score").innerText(),/\/ 2/);
 await page.locator('#all-topics a').click();
 await page.locator(".uq-start").click();
 assert.match(await page.locator(".uq-head").innerText(),/1 of 7/);
 await page.setViewportSize(initialSize);
}

async function illustratedDirectory(page,width){
 const actual=page.viewportSize();
 await page.setViewportSize({width,height:width===390?844:900});
 const snap=async name=>{
  await page.evaluate(()=>document.fonts.ready);
  await checkNoHorizontalOverflow(page,name);
  await page.screenshot({path:path.join(artifacts,"ill-"+name+"-"+width+".png"),animations:"disabled"});
 };
 const find=name=>page.getByRole("button",{name,exact:true});
 await goto(page,"/","[data-cover=cells]");
 assert.deepEqual(await page.locator(".feature-links [data-format]").evaluateAll(nodes=>nodes.map(n=>n.dataset.format)),["simulation","simulation","review","review","review","test","review","review","review"]);
 assert.deepEqual(await page.locator(".home-tile").evaluateAll(nodes=>nodes.map(n=>n.dataset.cover)),["cells","egypt","books","transit","evidence","canada"]);
 const covers=await page.locator(".home-tile .cover-art").evaluateAll(nodes=>Promise.all(nodes.map(async n=>{
  const src=getComputedStyle(n).backgroundImage.match(/url\("(.*)"\)/)[1];const img=new Image();img.src=src;await img.decode();return img.naturalWidth;
 })));
 assert.ok(covers.every(w=>w>0));await snap("home");
 await page.locator('.feature-links a[href$="virtual-microscope"]').click();
 await page.locator("#virtual-microscope").waitFor();assert.equal(await page.evaluate(()=>document.activeElement.id),"virtual-microscope");
 await snap("microscope");
 await goto(page,"/science/#cells/systems",".lesson-activities");
 assert.equal(await page.locator(".lesson-activities [data-format=review]").count(),1);
 await page.locator('.lesson-activities a[href="systems-rally.html"]').click();await page.locator(".meta [data-format=review]").waitFor();
 await snap("rally");
 await page.locator('a[href="body-systems-test.html"]').click();await page.locator(".meta [data-format=test]").waitFor();await snap("body-test");
 await goto(page,"/science/review-game.html",'a[href="systems-rally.html"]');assert.equal(await page.locator('a[href="systems-rally.html"] [data-format=review]').count(),1);
 await goto(page,"/science/#cells",".unit-cover-title[data-cover=cells]");await snap("cells-unit");
 await goto(page,"/social-studies/#egypt",".unit-cover-title[data-cover=egypt]");await snap("egypt-unit");
 await goto(page,"/social-studies/egypt-exhibit-test.html",".meta [data-format=test]");await snap("egypt-test");
 await goto(page,"/social-studies/egypt-rosetta-investigation.html#project","dialog[open]");
 const dialog=page.locator("dialog[open]");
 assert.equal(await dialog.locator(".script-pin").count(),0);
 const names=["Hieroglyphs","Demotic","Greek"];
 for(let i=0;i<names.length;i++){
  await find("Reveal next script").click();
  assert.deepEqual(await dialog.locator(".script-pin").allTextContents(),names.slice(0,i+1));
 }
 assert.match(await dialog.locator("[role=status]").innerText(),/two languages/);await snap("stone");
 await find("Start over").click();assert.equal(await dialog.locator(".script-pin").count(),0);
 await page.keyboard.press("Escape");await page.locator("dialog").waitFor({state:"detached"});
 assert.equal(await page.evaluate(()=>document.activeElement.hasAttribute("data-project-stone")),true);
 await goto(page,"/science/mystery-sample-lab.html#project","dialog[open]");
 assert.equal(await dialog.locator(".rise-label").count(),0);
 await find("Reveal the rise").click();assert.match(await dialog.innerText(),/55 mL − 35 mL = 20 mL/);
 await dialog.locator("select").selectOption("B");
 assert.equal(await dialog.locator(".rise-label").count(),0);
 await find("Reveal the rise").click();assert.equal(await dialog.locator(".rise-label").textContent(),"45 mL");
 await snap("rise");
 await find("Start over").click();assert.equal(await dialog.locator(".rise-label").count(),0);
 await find("Back to activity").click();assert.equal(await page.locator("#sample").inputValue(),"A");
 const ids=["sci-microscope-sim","sci-systems-rally","ss-exhibit-test"].map(v=>"lesson%3A"+v).join(",");
 const hash="#v1/4/"+ids+",-,-";
 await goto(page,"/today/launch.html"+hash,"#mb-list");
 assert.deepEqual(await page.locator(".mb-subject [data-format]").evaluateAll(nodes=>nodes.map(n=>n.dataset.format)),["simulation","review","test"]);
 await snap("board");
 await page.locator('.mb-head .mb-home').click();await page.locator("#home-board li").first().waitFor();
 assert.equal(await page.locator("#home-board .activity-format").count(),3);
 await page.locator(".board-shortcut").click();await page.locator("#mb-list").waitFor();assert.match(page.url(),/#v1\/4\//);
 // Keep the rest of the broad site walkthrough independent of this demonstration board.
 await page.evaluate(()=>localStorage.removeItem("eess-last-public-class-board-v1"));
 if(width===1280){
  const fixture="**/today/released-lessons.js*";
  await page.route(fixture,async route=>{
   const response=await route.fetch();
   await route.fulfill({response,body:await response.text()+'\nwindow.MissionReleasedLessons.push({id:"released-sci-matter-lab",subject:"sci",kind:"Course lesson",title:"Density Lab",href:"../science/#matter/lab"},{id:"released-ss-greece-l1",subject:"ss",kind:"Course lesson",title:"Geography",href:"../social-studies/#greece-l1"});'});
  });
  await goto(page,"/",".home-tile[data-cover=matter]");assert.equal(await page.locator(".home-tile[data-cover=greece]").count(),1);
  await page.unroute(fixture);
 }
 await page.setViewportSize(actual);
}

async function mysteryAndCouncil(page,width){
 const id=name=>page.locator("#"+name);
 const screen=async name=>page.screenshot({path:path.join(artifacts,name+"-"+width+".png"),animations:"disabled"});
 const choice=(label)=>page.getByRole("button",{name:label,exact:true});
 async function answers(form,volume,density,material){
  const area=id(form);
  await area.locator('[name="volume"]').fill(volume);
  await area.locator('[name="density"]').fill(density);
  await area.locator('[name="material"]').selectOption(material);
 }
 await goto(page,"/science/mystery-sample-lab.html","#sample");
 await choice("Check identification").click();
 assert.match(await id("lab-response").innerText(),/Collect a dry mass/);
 await choice("Try fresh water").click();
 assert.match(await id("observation").innerText(),/Sample A sinks/);
 await choice("Measure displacement").click();
 await choice("Weigh dry sample").click();
 assert.match(await id("instruments").locator("svg").getAttribute("aria-label"),/54 grams.*35 millilitres.*55 millilitres/);
 await checkNoHorizontalOverflow(page,"mystery lab");
 await page.evaluate(()=>window.scrollTo(0,0));
 await screen("sample-bench");
 await answers("identify","55","0.98","metal");
 await choice("Check identification").click();
 assert.match(await id("lab-response").innerText(),/final reading includes the starting water/);
 await id("sample").selectOption("B");
 assert.equal(await id("identify").locator('[name="volume"]').inputValue(),"");
 await id("sample").selectOption("A");
 assert.equal(await id("identify").locator('[name="volume"]').inputValue(),"55");
 await answers("identify","20","2.70","metal");await choice("Check identification").click();
 assert.match(await id("lab-response").innerText(),/Sample A is aluminium/);
 await choice("Investigate the other sample").click();
 await choice("Try fresh water").click();assert.match(await id("observation").innerText(),/Sample B sinks/);
 await choice("Weigh dry sample").click();await choice("Measure displacement").click();
 await answers("identify","45","1.2","plastic");await choice("Check identification").click();
 assert.match(await id("progress").innerText(),/2 of 2/);
 await choice("Start partner challenge").click();
 const options=id("partner-round").getByRole("button");
 await options.nth(0).click();assert.match(await id("partner-feedback").innerText(),/try again/);
 await options.nth(1).click();assert.match(await id("partner-feedback").innerText(),/Correct on a retry/);
 await choice("Next round").click();await options.nth(2).click();await choice("Next round").click();
 await options.nth(0).click();await choice("See partner result").click();
 assert.match(await id("partner-round").innerText(),/2 of 3 first choices/);
 await choice("Open individual exit ticket").click();
 assert.match(await id("ticket-readings").innerText(),/37.8 g/);
 await answers("exit-form","14","2.7","metal");await choice("Mark my ticket").click();
 assert.match(await id("ticket-result").innerText(),/3\/3/);
 const [ticket]=await Promise.all([page.waitForEvent("download"),id("save-ticket").click()]);
 assert.match(fs.readFileSync(await ticket.path(),"utf8"),/My answers: 14 cm³, 2.7 g\/cm³, Aluminium/);
 await id("new-ticket").click();assert.match(await id("ticket-readings").innerText(),/33.6 g/);
 await answers("exit-form","28","0.65","plastic");await choice("Mark my ticket").click();
 assert.match(await id("ticket-result").innerText(),/2\/3.*Density 0\/1/);
 const scenarios=width===1280?[["A","adapt",/grain ship/],["B","move",/river cargo/],["C","keep",/currents/],["D","adapt",/cart/]]:[["D","move",/cart/]];
 for(const [site,action,scenario] of scenarios){
  await goto(page,"/social-studies/greek-inquiry-lab.html#found",'[data-rating]');
  for(const rating of await page.locator("[data-rating]").all())await rating.selectOption("2");
  await page.getByLabel("My chosen site").selectOption(site);
  await page.locator('[data-key="found-why"]').fill("We chose the site for access to food and water.");
  await page.locator('[data-key="found-risk"]').fill("A delayed supply shipment could leave people short.");
  await choice("Reveal the historical cities").click();
  assert.match(await id("second-council").innerText(),scenario);
  assert.match(await id("content").innerText(),/We chose the site for access/);
  await page.getByText("Reopen all four scout reports and your ratings").click();
  assert.match(await id("content").locator("details").innerText(),/Trade 2\/3/);
  await page.getByText("Reopen all four scout reports and your ratings").click();
  await id("council-action").selectOption(action);
  if(action==="move"){
   assert.equal(await id("council-destination").locator('option[value="'+site+'"]').count(),0);
   await id("council-destination").selectOption("A");
   assert.match(await id("decision-detail").innerText(),/Island with two harbours/);
  }
  if(site==="A"||width===390){
   await id("second-council").evaluate(el=>el.scrollIntoView());
   await screen("second-council");await checkNoHorizontalOverflow(page,"second council");
  }
  await choice("Record council decision").click();
  assert.match(await id("decision-detail").innerText(),/Record your geographic trade-off/);
  await id("council-reason").fill("We weighed access to the port against steady supplies from nearby fields.");
  await id("council-people").fill("We would ask local growers what they can spare after feeding their households.");
  await choice("Record council decision").click();
  const marks=id("decision-detail").getByRole("checkbox");
  await marks.nth(0).check();await marks.nth(2).check();await choice("Save peer score").click();
  await page.locator('[data-tab="lot"]').click();await page.locator('[data-tab="found"]').click();
  assert.ok(await id("council-action").isDisabled());
  assert.match(await id("council-score").innerText(),/2 of 3/);
  const [file]=await Promise.all([page.waitForEvent("download"),id("download").click()]);
  const record=fs.readFileSync(await file.path(),"utf8");
  assert.match(record,/Original reasons: We chose/);assert.match(record,/Peer score: 2\/3/);
  assert.match(record,/People affected and consultation: We would ask/);
  if(action==="move")assert.match(record,/Destination: Syracuse/);
  await goto(page,"/science/labs.html",".labs-page");
 }
}

async function evidenceAndCurves(page,width){
 await goto(page,"/social-studies/egypt-social-evidence-lab.html","#first-judgments");
 const loc=id=>page.locator("#"+id);
 assert.ok(await loc("follow-up").isHidden());
 await loc("farmer-first").fill("The tax scene shows a penalty.");
 await loc("worker-first").fill("The missing ration shows dependence.");
 await page.locator("#first-judgments button").click();
 assert.equal(await page.locator("#strike-events li").count(),1);
 for(let i=1;i<=4;i++){
  assert.ok(await loc("discuss").isHidden());
  await loc("next-event").click();
  assert.equal(await page.locator("#strike-events li").count(),i+1);
 }
 assert.ok(await loc("first-a").innerText().then(v=>v.includes("penalty")));
 assert.ok(await loc("ticket").isHidden());await loc("keep-verdict").click();
 assert.match(await loc("verdict-status").innerText(),/Choose a strike entry/);
 await loc("turning-point").selectOption("4");await loc("source-reading").fill("Taxes limited farmers. Together the workers could demand a hearing.");
 await loc("keep-verdict").click();assert.ok(await loc("turning-point").isDisabled());
 await loc("ticket-shows").fill("They could press for their grain.");await loc("ticket-limit").fill("Did other workers have the same leverage?");
 const [ticket]=await Promise.all([page.waitForEvent("download"),loc("save-ticket").click()]);
 const egyptText=fs.readFileSync(await ticket.path(),"utf8");
 for(const word of ["penalty","dependence","Strike entry 4","vizier","Taxes limited","same leverage"])assert.ok(egyptText.includes(word));
 await loc("new-ticket").click();assert.equal(await loc("ticket-limit").inputValue(),"");
 assert.match(await loc("source-reading").inputValue(),/Together/);
 await loc("women-support").fill("Bread");await loc("women-challenge").fill("A");
 await page.locator("[data-check-claims]").click();assert.match(await loc("women-note").innerText(),/letter from A to I/);
 await loc("women-support").fill("a, b");await page.locator("[data-check-claims]").click();
 assert.match(await loc("women-note").innerText(),/different cards/);
 await loc("women-challenge").fill("C");await loc("women-verdict").selectOption({label:"Partly true"});await loc("women-reason").fill("Compare court decisions with access to public office.");
 await page.locator("[data-check-claims]").click();assert.match(await page.locator("[data-claims-feedback]").innerText(),/1 of 3/);
 await checkNoHorizontalOverflow(page,"Egypt evidence "+width);
 await loc("strike-record").screenshot({path:path.join(artifacts,"strike-"+width+".png")});
 await page.getByText("Start a fresh investigation",{exact:true}).click();await page.locator("[data-clear]").click();
 assert.ok(await loc("first-judgments").isVisible());assert.equal(await loc("farmer-first").inputValue(),"");
 await loc("open-cards").click();assert.ok(await loc("follow-up").isVisible());
 await goto(page,"/science/labs.html","#lab-search");await loc("lab-search").fill("Temperature Curves");
 await page.locator(".entry a").click();await page.waitForFunction(()=>document.activeElement?.id==="compare-feedback");
 await loc("hx-pair-source").selectOption("current");await loc("hx-make-pair").click();
 assert.match(await loc("hx-pair-status").innerText(),/at least one minute/);
 await page.locator("#hx-env [data-env='8']").click();await loc("hx-ten").click();await loc("hx-reset").click();
 await loc("hx-pair-source").selectOption("trial-0");await loc("hx-make-pair").click();
 assert.equal(await loc("hx-pair-minute").getAttribute("max"),"10");
 assert.equal(await loc("hx-pair-result").textContent(),"");await loc("hx-pair-minute").fill("5");
 const reading=await loc("hx-pair-reading").innerText(),numbers=[...reading.matchAll(/([\d.]+)°C/g)].map(m=>Number(m[1]));
 assert.equal(numbers.length,2);assert.ok(numbers.every(n=>n<37));assert.ok(Math.abs(numbers[0]-numbers[1])>.4);
 // In cold air the warmer of these readings is closer to the set point. Pick the other curve to exercise the correction.
 const wrong=numbers[0]>numbers[1]?"B":"A";await loc("hx-guess").selectOption(wrong);
 await loc("hx-justification").fill("The lower reading looks like cooling.");await page.locator("#hx-identify button").click();
 assert.match(await loc("hx-pair-result").innerText(),/Compare your interpretation/);
 await loc("hx-pair-minute").fill("2");assert.ok((await loc("hx-pair-result").innerText()).includes(reading));
 await checkNoHorizontalOverflow(page,"Homeostasis curves "+width);await loc("hx-pair-plot").screenshot({path:path.join(artifacts,"curves-"+width+".png")});
 await loc("hx-pair-source").selectOption("room");await loc("hx-make-pair").click();await loc("hx-guess").selectOption("same");
 await loc("hx-justification").fill("Both curves stay at 37 degrees.");await page.locator("#hx-identify button").click();
 assert.match(await loc("hx-pair-result").innerText(),/interpretation is supported.*coincide/);
 const [file]=await Promise.all([page.waitForEvent("download"),loc("hx-download").click()]);
 const text=fs.readFileSync(await file.path(),"utf8");
 for(const item of [reading,"lower reading","Both curves stay","First prediction: Curve "+wrong])assert.ok(text.includes(item));
}

async function systemsTeamBoard(page){
 const tile = page.locator('.rg-tile[data-c="0"][data-r="0"]');
 const score = page.locator(".rg-pts").first();
 await goto(page,"/science/#cells",'a[href="review-game.html?board=systems"]');
 await page.locator('a[href="review-game.html?board=systems"]').first().click();
 await page.locator('#systems-link[aria-current="page"]').waitFor();
 assert.equal(await page.locator(".rg-tile").count(),25);
 await tile.click();
 assert.match(await page.locator("#ovQ").innerText(),/scraped knee/);
 await page.locator("#revealBtn").click();
 await page.locator('[data-award="0"]').click();
 assert.equal(await score.innerText(),"100");
 await tile.click();
 await page.locator("#revealBtn").click();
 assert.equal(await page.locator("[data-award]").count(),0);
 await page.keyboard.press("Escape");
 await page.locator("#cells-link").click();
 assert.equal(await score.innerText(),"0");
 await page.locator("#systems-link").click();
 assert.equal(await score.innerText(),"100");
 await page.locator("#finalBtn").click();
 await page.locator("#wager-0").fill("100");
 await page.locator("#toFinalQ").click();
 assert.match(await page.locator("#ovQ").innerText(),/leg muscle/);
 await page.locator("#finReveal").click();
 assert.ok(await page.locator("#finApply").isDisabled());
 for(const button of await page.locator('[data-v="1"]').all()) await button.click();
 await page.locator("#finApply").click();
 await page.reload();
 assert.equal(await score.innerText(),"200");
 assert.ok(await page.locator("#finalBtn").isDisabled());
 await page.locator("#resetBtn").click();
 await page.locator(".rg-yes").click();
 assert.equal(await score.innerText(),"0");
 assert.ok(await page.locator("#finalBtn").isEnabled());
}

async function rallyAssessments(page,width){
 const loc=id=>page.locator("#"+id);
 await goto(page,"/science/review-game.html",'a[href="systems-rally.html"]');
 await page.locator('a[href="systems-rally.html"]').click();
 await loc("pairs").selectOption("3");await loc("start").click();
 for(let i=0;i<4;i++){
  assert.ok(await loc("next").isDisabled());
  if(i===2){
   await loc("rally-minute").fill("4");assert.match(await loc("rally-reading").innerText(),/92 beats/);
   await checkNoHorizontalOverflow(page,"projected graph "+width);
   const round = page.locator("[data-round]:visible");
   assert.equal(await round.locator(".pulse-chart").count(),2,"Recovery round presents both rates");
   await round.screenshot({path:path.join(artifacts,"rally-graph-"+width+".png")});
  }
  await loc("reveal").click();
  const pairs=page.locator("#marks button");assert.equal(await pairs.count(),3);
  await pairs.first().click();await pairs.first().click();
  if(i<3)await loc("full-points").click();
  if(i===1){await page.reload();await loc("marks").waitFor();assert.match(await pairs.first().innerText(),/1\/2/);}
  await loc("next").click();
 }
 assert.match(await loc("score-note").innerText(),/still need marks/);
 assert.match(await loc("rankings").innerText(),/Pair 1 · 4\/8/);
 await loc("edit").click();await loc("full-points").click();await loc("next").click();
 assert.match(await loc("score-note").innerText(),/All four rounds/);
 assert.match(await loc("rankings").innerText(),/Pair 2 · 8\/8/);
 await loc("reset").locator("summary").click();await loc("restart").click();assert.equal(await loc("pairs").inputValue(),"13");
 for(const [hub,link,questions] of [["/science/systems-rally.html","body-systems-test.html",4],["/social-studies/egypt-fact-myth.html","egypt-exhibit-test.html",3]]){
  await goto(page,hub,'a[href="'+link+'"]');await page.locator('a[href="'+link+'"]').click();await loc("print-test").waitFor();
  assert.equal(await page.locator("textarea").count(),questions);
  if(width===1280){
   await page.emulateMedia({media:"print"});await page.pdf({path:path.join(artifacts,link+".pdf"),preferCSSPageSize:true,printBackground:false});await page.emulateMedia({media:"screen"});
  }
  await loc("student").fill("Player One");await loc("q1").fill("First line\nA <second> line with reasoning.");
  await page.reload();assert.equal(await loc("q1").inputValue(),"First line\nA <second> line with reasoning.");
  const [dl]=await Promise.all([page.waitForEvent("download"),loc("download-test").click()]);
  const tx=fs.readFileSync(await dl.path(),"utf8");assert.match(tx,/Player One/);assert.match(tx,/<second>/);assert.match(tx,/\[blank\]/);
  await page.emulateMedia({media:"print"});assert.ok(await loc("q1-paper").isVisible());assert.ok(await loc("q1").isHidden());
  assert.match(await loc("q1-paper").innerText(),/<second>/);await page.emulateMedia({media:"screen"});
  await checkNoHorizontalOverflow(page,link+" "+width);
  await page.screenshot({path:path.join(artifacts,link+"-"+width+".png")});
  await loc("reset-panel").locator("summary").click();await loc("clear-test").click();await page.reload();
  assert.equal(await loc("q1").inputValue(),"");
 }
}

async function lessonChallenges(page,width) {
 const cases=[
  {route:"/science/oxygen-review.html",plays:[[0,2],[1,0],[2,1],[1,0],[2,2]],questions:[1,2,0,3],title:"Oxygen Delivery Test"},
  {route:"/social-studies/river-council.html",plays:[[0,2],[1,0],[2,1],[0,2],[1,2]],questions:[2,1,3,0],title:"River Settlement Test"},
  {route:"/science/digestion-review.html",lab:"/science/#cells/systems/digestion-pathway",plays:[[1,0],[2,1],[0,2],[1,2],[0,1]],questions:[2,0,3,1],title:"Digestion and Absorption Test"},
  {route:"/social-studies/kingdom-review.html",lab:"/social-studies/egypt-unified-kingdom-lab.html#kingdom-ruler",plays:[[0,2],[1,0],[1,2],[2,1],[1,0]],questions:[1,3,0,2],title:"Egyptian Kingdoms and Evidence Test"}
 ];
 for(const config of cases){
  if(config.lab){
   const file=config.route.split("/").pop();
   await goto(page,config.lab,'a[href="'+file+'#review"]');
   assert.equal(await page.locator('a[href="'+file+'#test"]').count(),1);
   await page.locator('a[href="'+file+'#review"]').click();
  }else await goto(page,config.route+"#review","#start-game");
  await page.locator("#start-game").click();
  for(const [i,answers] of config.plays.entries()){
   for(const [j,answer] of answers.entries()){
    const choice=i===0&&(config.lab||j===0)?(answer+1)%3:answer;
    await page.locator('input[name=pick][value="'+choice+'"]').check();
    await page.locator("#round-form button").click();
    await page.locator("#decision-feedback").waitFor();
    if(i===0&&j===0){
     assert.match(await page.locator("#decision-feedback").innerText(),/No point/);
     await page.reload();
     await page.locator("#round-form").waitFor();
     await checkNoHorizontalOverflow(page,config.route+" game "+width);
     await page.screenshot({path:path.join(artifacts,config.route.split("/").pop()+"-game-"+width+".png")});
    }
   }
   await page.locator("#next-round").click();
  }
  const score=config.lab?"8 / 10":"9 / 10";
  assert.ok((await page.locator("#game-focus").innerText()).includes(score));
  await page.locator("#start-corrections").click();
  const correction=value=>page.locator('[name=correction][value="'+value+'"]').check();
  await correction((config.plays[0][0]+1)%3);
  await page.locator("#correction-form button").click();
  assert.match(await page.locator("#correction-feedback").innerText(),/Try again/);
  for(let j=0;j<(config.lab?2:1);j++){
   if(j===1)await page.getByRole("heading",{name:"New report"}).waitFor();
   await correction(config.plays[0][j]);await page.locator("#correction-form button").click();
   await page.reload();await page.locator("#next-correction").waitFor();
   assert.match(await page.locator("#correction-feedback").innerText(),/Corrected/);
   await page.locator("#next-correction").click();
  }
  assert.ok((await page.locator("#game-focus").innerText()).includes(score));
  assert.match(await page.locator("#activity").innerText(),/You corrected all/);
  await page.locator('.challenge-nav a[href="#test"]').click();
  await page.locator("#test-form").waitFor();
  await page.locator('#test-form button[type=button]').waitFor();
  assert.equal(await page.locator("#activity-title").textContent(),config.title);
  await page.locator('[name=student]').fill("Sample");
  await page.locator('[name="q0-0"][value="'+config.questions[0]+'"]').check();
  await page.locator("#w0").fill("A specific comparison supports my decision.");
  await page.reload();
  assert.ok(await page.locator('[name="q0-0"][value="'+config.questions[0]+'"]').isChecked());
  assert.equal(await page.locator("#w0").inputValue(),"A specific comparison supports my decision.");
  await page.locator("#test-form button:not([type])").click();
  assert.ok(await page.locator("#test-form").isVisible(),"Incomplete tests stay open");
  for(let k=1;k<4;k++){
   const choice=k===3?(config.questions[k]+1)%4:config.questions[k];
   await page.locator('[name="q'+Math.floor(k/2)+'-'+k%2+'"][value="'+choice+'"]').check();
  }
  await page.locator("#w1").fill("The follow-up addresses the risk <explicitly>.");
  await checkNoHorizontalOverflow(page,config.route+" test "+width);
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.screenshot({path:path.join(artifacts,config.route.split("/").pop()+"-test-"+width+".png")});
  await page.locator("#test-form button:not([type])").click();
  await page.locator("#download-test").waitFor();
  assert.match(await page.locator("#activity").innerText(),/3 \/ 4/);
  const [download]=await Promise.all([page.waitForEvent("download"),page.locator("#download-test").click()]);
  const copy=fs.readFileSync(await download.path(),"utf8");
  for(const text of [config.title,"Sample","3 / 4","____ / 6","<explicitly>","Marking criteria"])assert.ok(copy.includes(text));
  await page.emulateMedia({media:"print"});
  assert.ok(await page.locator("#print-copy").isVisible());
  assert.equal(await page.locator("#print-copy .test-block").count(),2);
  assert.equal(await page.locator('#print-copy li b').count(),4);
  assert.ok((await page.locator("#print-copy").innerText()).includes("<explicitly>"));
  await page.emulateMedia({media:"screen"});
  await page.reload();
  await page.locator("#download-test").waitFor();
 }
}

async function kingdomRuler(page,width){
 await goto(page,"/social-studies/egypt-unified-kingdom-lab.html#kingdom-ruler","#kr-year");
 const slider=page.locator("#kr-year"), era=page.locator("#kr-kingdom"), answer=page.locator("#old-years");
 await slider.fill("550");
 assert.match(await page.locator("#kr-reading").innerText(),/2100 BCE.*First Intermediate/);
 await slider.fill("600");
 assert.match(await page.locator("#kr-reading").innerText(),/2050 BCE.*ends.*Middle Kingdom begins/);
 await answer.fill("4800");await page.locator("#kr-form button").click();
 assert.match(await page.locator("#kr-feedback").innerText(),/added/);
 for(const [key,years] of [["old",500],["middle",350],["new",480]]){
  await era.selectOption(key);await answer.fill(String(years));await page.locator("#kr-form button").click();
 }
 assert.equal(await page.locator("#kr-record li").count(),3);
 await page.locator("#kr-difference").fill("20");await page.locator("#kr-compare button").click();
 assert.match(await page.locator("#kr-verdict").innerText(),/20 years longer/);
 await checkNoHorizontalOverflow(page,"Egypt scaled timeline "+width);
 await page.locator("#kingdom-ruler").screenshot({path:path.join(artifacts,"egypt-duration-ruler-"+width+".png")});
 await page.locator("[data-clear]").click();
 assert.equal(await page.locator("#kr-record li").count(),0);
 assert.ok(await page.locator("#kr-compare").isHidden());
 assert.equal(await answer.inputValue(),"");
}
async function settlement(page,width){
 await goto(page,"/social-studies/river-valley-lab.html?civilization=egypt#settlement","#rv-first");
 await page.locator("#rv-first").selectOption("egypt");
 for(const n of ["1","2","4"]){
  await page.locator("#rv-factor").selectOption(n);
  await page.locator("#rv-pin").click();
 }
 assert.equal(await page.locator("#rv-evidence li").count(),3);
 await page.locator("#rv-flood-lab > summary").click();
 await page.locator('#rv-flood-model [data-flood="low"]').click();
 await page.locator("#rv-record-flood").click();
 assert.ok(await page.locator("#rv-record-flood").isDisabled());
 await page.locator('#rv-flood-model [data-flood="high"]').click();
 await page.locator("#rv-record-flood").click();
 assert.match(await page.locator("#rv-flood-result").innerText(),/Same month, different flood heights/);
 assert.match(await page.locator("#rv-readings li").last().innerText(),/21 model cubits.*water reaches the village/);
 await page.locator("#rv-reveal").click();
 assert.ok(await page.locator("#rv-first").isDisabled());
 await page.locator("#rv-last").selectOption("mesopotamia");
 await page.locator("#rv-reason").fill("The timing, height and barriers change how a family can plan.");
 await page.reload();
 assert.equal(await page.locator("#rv-last").inputValue(),"mesopotamia");
 assert.match(await page.locator("#rv-progress").innerText(),/ready to hand in/);
 assert.match(await page.locator("#rv-finding").innerText(),/lower Nile peak/);
 const [file]=await Promise.all([page.waitForEvent("download"),page.locator("#rv-download").click()]);
 assert.equal(file.suggestedFilename(),"river-settlement-investigation.txt");
 const output=fs.readFileSync(await file.path(),"utf8");
 assert.match(output,/Initial settlement: Nile Valley/);assert.match(output,/Final settlement: Tigris–Euphrates/);
 assert.match(output,/Nile model reading: October, low flood: 12 model cubits/);
 assert.match(output,/mountain|sowing/);assert.match(output,/timing, height and barriers/);
 await checkNoHorizontalOverflow(page,"river settlement "+width);
 await page.locator("#rv-flood-lab > summary").click();
 await page.locator("#rv-flood-lab").screenshot({path:path.join(artifacts,"nile-pair-"+width+".png")});
 await page.locator("#rv-flood-lab > summary").click();
 await page.locator("#settlement").screenshot({path:path.join(artifacts,"river-settlement-"+width+".png")});
}
(async()=>{
 const browser=await chromium.launch({channel:"chrome",headless:true,args:["--disable-dev-shm-usage"]});
 let page=null,stage="initial";
 try{
  page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1,reducedMotion:"reduce"});
  const jsErrors=[];
  page.on("pageerror",err=>jsErrors.push({url:page.url(),message:err.message}));
  stage="Frost Lake";
  await checkFrostLake(page);
  stage="Oxygen Run";
  await checkOxygenRun(page);
  stage="Thebes field journal";
  await checkThebes(page);
  stage="Aegean walk";
  await checkAegean(page);
  stage="Troy game";
  await checkTroyGame(page);
  stage="Social Studies lab hand-ins";
  await require("./social_studies_lab_handins.cjs")(page,origin);
  await checkAtlasHeader(page);
  stage="Nile settlement map and hand-in";
  await checkNileSettlement(page);
  stage="Egyptian portrait studio";
  await checkEgyptPortrait(page);
  stage="Egyptian household excavation";
  await checkHouse12(page);
  stage="Egypt trade and pharaoh hand-ins";
  await checkEgyptWorkbooks(page);
  stage="Matter measurements and ancient origins";
  await checkMatterAndOrigins(page);
  stage="Science field activities and civic simulations";
  await checkFieldActivities(page);
  stage="homepage";
  await goto(page,"/",".home-tiles .home-tile");
  assert.equal(await page.locator(".home-tile").count(),6,"Homepage should have six course cards");
  await capture(page,"01-home-desktop");
  stage="illustrated directory and smartboard reveals";
  await illustratedDirectory(page,1280);
  await unitAssessmentPair(page,1280);
  await egyptReview(page,1280);
  await systemsTeamBoard(page);
  await cellAndGreeceAssessments(page,1280);
  stage="course maps and resource libraries";
  for(const subject of courses){
   await goto(page,"/"+subject+"/#overview","#atlas-unit-grid .atlas-unit");
   assert.ok(await page.locator("#atlas-unit-grid .atlas-unit").count()>1,"Not enough units: "+subject);
   await capture(page,"map-"+subject);
   await page.locator("#course-resources-link").click();
   await page.locator("#resource-grid .resource-card").first().waitFor({timeout:18000});
   assert.ok(await page.locator(".resource-card").count()>10,subject+" resources missing");
   await page.locator("#resource-search").fill("not-a-real-school-topic-zzqq");
   await page.locator("#resource-none").waitFor({state:"visible"});
   await capture(page,"resources-"+subject);
  }
  stage="Compare thirteen probability experiments";
  for(const width of [390,1280]){
   await page.setViewportSize({width,height:width===390?844:900});
   await goto(page,"/math/#prob/p2","#pl-class-run");
   await page.locator("#pl-class-run").click();
   await page.locator("#pl-pair").selectOption("12");
   assert.equal(await page.locator(".pl-class-chart circle").count(),26);
   assert.match(await page.locator("#pl-pair-result").innerText(),/Pair 13/);
   await page.locator("#pl-target").selectOption("1");
   assert.equal(await page.locator("#pl-pair").inputValue(),"12");
   await page.locator(".pl-class").screenshot({path:path.join(artifacts,"class-trials-"+width+".png")});
   await checkNoHorizontalOverflow(page,"class trials "+width);
   await page.locator("#pl-mode").selectOption("die");
   assert.equal(await page.locator(".pl-class-chart").count(),0);
  }
  stage="Math integer operations";
  await goto(page,"/math/#int","#il-problem");
  await page.locator("#il-problem").selectOption("10"); // 4 - (-3)
  await page.locator("#il-answer").fill("7");
  await page.locator("#il-form button[type=submit]").click();
  assert.match(await page.locator("#il-feedback").innerText(),/Correct!/);
  await page.locator('[data-mode="numberline"]').click();
  await page.locator('[data-stage="2"]').click();
  assert.ok(await page.locator("#il-visual svg[role=img]").count()>0);
  await capture(page,"integer-lab-desktop");
  stage="Math fraction operations";
  await goto(page,"/math/#fracops","#fl-case");
  await page.locator("#fl-denominator").fill("4");
  await page.locator("#fl-answer").fill("3/4");
  await page.locator("#fl-form button[type=submit]").click();
  assert.match(await page.locator("#fl-feedback").innerText(),/Correct!/);
  await page.locator('[data-step="2"]').click();
  await capture(page,"fraction-strips-desktop");
  stage="Math equation balance scale";
  await goto(page,"/math/#eq","#bs-problem");
  await page.locator('[data-op="leftRemove"]').click();
  assert.match(await page.locator("#bs-reason").innerText(),/equality is no longer true/i);
  await page.locator('[data-op="bothRemove"]').click();
  assert.match(await page.locator("#bs-reason").innerText(),/leaves x on one side/i);
  await page.locator("#bs-answer").fill("7");
  await page.locator('#bs-form button[type="submit"]').click();
  assert.match(await page.locator("#bs-feedback").innerText(),/Correct/i);
  await capture(page,"equation-balance-desktop");
  stage="Science solar spectrum";
  await goto(page,"/science/#light","#se-content");
  await page.locator('[data-band="ultraviolet"]').click();
  await page.locator("#se-reference").selectOption("visible");
  await page.locator('[data-relation="shorter"]').click();
  assert.match(await page.locator("#se-response").innerText(),/Correct/);
  await capture(page,"solar-spectrum-desktop");
  stage="Science albedo";
  await page.locator('[data-tab="albedo"]').click();
  await page.locator("#se-slider").fill("70");
  assert.match(await page.locator("#se-albedo-explain").innerText(),/70 reflected, 30 absorbed/);
  await capture(page,"albedo-desktop");
  stage="Science Energy and Light lessons + food chains";
  await goto(page,"/science/#light","#se-content");
  assert.equal(await page.locator(".lessons [data-l]").count(),14,"Expected 14 Energy & Light study guides");
  await page.locator("#openreview").click();
  await page.locator("#review").waitFor({state:"visible"});
  await capture(page,"science-energy-light-review-desktop");
  await goto(page,"/science/#light/u3t4-chains","#ep-chain");
  assert.match(await page.locator("#ep-summary").innerText(),/10 J to the tertiary consumer/);
  await page.locator("#ep-guess").fill("10");
  await page.locator("#ep-check").click();
  assert.match(await page.locator("#ep-feedback").innerText(),/Correct!/);
  await page.locator("#ep-rate").fill("20");
  assert.match(await page.locator("#ep-summary").innerText(),/80 J to the tertiary consumer/);
  await page.locator("#ep-chain").selectOption("wetland");
  assert.match(await page.locator("#ep-path").innerText(),/Algae/);
  await page.locator("#ep-claim").fill("With a 20% model, more energy is available at upper trophic levels.");
  await capture(page,"science-energy-food-chain-desktop");
  await goto(page,"/science/#light/u3t4-photosynthesis","#ep-chain");
  assert.match(await page.locator("article.lesson h2").innerText(),/Photosynthesis/);
  await goto(page,"/science/#light/u3t3-em","article.lesson h2");
  await page.waitForFunction(()=>document.querySelector("article.lesson h2")?.textContent?.includes("Electromagnetic Waves"),null,{timeout:10000});
  assert.match(await page.locator("article.lesson h2").innerText(),/Electromagnetic Waves/);
  await capture(page,"science-energy-spectrum-study-desktop");
  stage="Science Earth layers";
  await goto(page,"/science/#earth","#ee-content");
  await page.locator('[data-layer="outer"]').click();
  assert.match(await page.locator("#ee-content").innerText(),/liquid iron-rich/i);
  await capture(page,"earth-layers-desktop");
  stage="Science plate boundaries";
  await page.locator('[data-tab="boundaries"]').click();
  await page.locator('[data-boundary="subduction"]').click();
  await page.locator("#ee-movement").fill("80");
  assert.ok((await page.locator("#ee-boundary-picture svg").getAttribute("aria-label")).includes("Subduction"));
  await page.locator('[data-choice="0"]').click();
  assert.match(await page.locator("#ee-response").innerText(),/Correct/);
  await page.locator("#ee-reflection").fill("The oceanic plate goes under the continent because it is denser.");
  await capture(page,"earth-boundaries-desktop");
  stage="Science continental drift evidence";
  await page.locator('[data-tab="evidence"]').click();
  await page.locator('[data-evidence="fossils"]').click();
  await page.locator("#ee-reveal").click();
  assert.match(await page.locator("#ee-interpretation").innerText(),/continents were connected/);
  await capture(page,"earth-evidence-desktop");
  stage="Science 8 Earth unit lesson guides";
  await goto(page,"/science/#earth","#ee-content");
  assert.equal(await page.locator("#main .lessons [data-l]").count(),16);
  await page.locator('#main .lessons [data-l="e3-layers"]').click();
  assert.match(await page.locator("#main article.lesson h2").innerText(),/Four Major Layers/);
  assert.match(await page.locator("#main article.lesson").innerText(),/seismic waves/i);
  stage="Science 8 River Watershed Lab";
  await goto(page,"/science/#earth/e13-rivers","#wl-stage");
  assert.ok(await page.locator("#ltool svg[role=img]").count()>0);
  await page.locator("#ltool #wl-flow").fill("92");
  assert.match(await page.locator("#ltool #wl-explain").innerText(),/Higher relative flow/);
  await page.locator('#ltool [data-tab="flood"]').click();
  const startLevel=await page.locator("#ltool #wl-explain").innerText();
  await page.locator("#ltool #wl-rain").fill("100");
  const changedLevel=await page.locator("#ltool #wl-explain").innerText();
  assert.notEqual(changedLevel,startLevel);
  await page.locator("#ltool #wl-divert").check();
  assert.match(await page.locator("#ltool #wl-picture svg").getAttribute("aria-label"),/floodplain/i);
  await page.locator('#ltool [data-tab="glacier"]').click();
  await page.locator("#ltool #wl-retreat").fill("90");
  assert.match(await page.locator("#ltool #wl-explain").innerText(),/More land is exposed/);
  await page.locator("#ltool #wl-write").fill("Glaciers leave sediment and exposed rock as they retreat. This diagram is conceptual.");
  await capture(page,"science-earth-river-watershed-desktop");
  stage="Earth review evidence writing";
  await goto(page,"/science/#earth/e16-review","#ltool");
  assert.ok(await page.locator("#lesson-activity textarea[data-field]").count()>=4);
  await page.locator("#lesson-activity textarea[data-field]").first().fill("My claim links moving water to sediment deposition.");
  assert.match(await page.locator("#lesson-activity #la-status").innerText(),/held on this page|Draft/i);
  stage="ELA and Critical Thinking interactive modules";
  for(const [route,label] of [["/ela/#answering/day2","writer-studio"],["/critical-thinking/#lab/l4","evidence-inspector"]]){
   await goto(page,route,"#ltool");
   assert.ok((await page.locator("#ltool").innerText()).length>20,label+" not rendered");
   await capture(page,label+"-desktop");
  }
  stage="ELA core writing for four stories";
  await goto(page,"/ela/#stories/thankyou","#cw-claim");
  assert.match(await page.locator(".cw-question").innerText(),/compassion/);
  await page.locator("#cw-claim").fill("Compassion matters because it gives Roger an opportunity to make a different choice.");
  await page.locator("#cw-ev1").fill("A specific event from the student's assigned story copy.");
  await page.locator("#cw-why1").fill("This detail supports the claim because it shows trust affecting behaviour.");
  await page.locator("#cw-ev2").fill("Another distinct event from the assigned story copy.");
  await page.locator("#cw-why2").fill("It supports the argument in another way.");
  await page.locator("#cw-end").fill("The choices make the reader consider compassion differently.");
  await page.locator("#cw-draft").fill("My first draft about the two key moments.");
  assert.match(await page.locator("#cw-progress").innerText(),/7 of 7/);
  await page.locator("#cw-save").click();
  await page.locator("#cw-draft").fill("My revised draft explains the evidence more clearly.");
  assert.match(await page.locator("#cw-before").innerText(),/first draft/);
  assert.match(await page.locator("#cw-now").innerText(),/revised draft/);
  await capture(page,"ela-core-writing-thankyou-desktop");
  await goto(page,"/ela/#stories/summer","#cw-ev1");
  await page.locator(".cw-question").filter({hasText:/setting and group behaviour/}).waitFor({state:"visible"});
  assert.match(await page.locator(".cw-evidence").first().innerText(),/Setting evidence/);
  assert.match(await page.locator(".cw-evidence").nth(1).innerText(),/Group-behaviour evidence/);
  await goto(page,"/ela/#stories/landlady","#cw-tech1");
  await page.locator("#cw-tech1").fill("Foreshadowing");
  await page.locator("#cw-tech2").fill("Setting");
  assert.match(await page.locator(".cw-question").innerText(),/ordinary act of hospitality/);
  await capture(page,"ela-core-writing-landlady-desktop");
  await goto(page,"/ela/#stories/paw","#cw-other");
  assert.match(await page.locator(".cw-question").innerText(),/supernatural fate or by human choice/);
  assert.ok(await page.locator("#cw-reply").count()===1);
  assert.ok(await page.locator("#cw-tech1").count()===0);
  await capture(page,"ela-core-writing-paw-desktop");
  stage="Critical Thinking payoff matrix";
  await goto(page,"/critical-thinking/#games/g1","#pl-a");
  await page.locator("#pl-a").selectOption("alwaysC");
  await page.locator("#pl-b").selectOption("alwaysC");
  await page.locator("#pl-run").click();
  assert.match(await page.locator("#pl-output").innerText(),/Player A 30.*Player B 30/);
  assert.ok(await page.locator("#pl-output svg[role=img]").count()>0);
  await page.locator('[data-cell="BC"]').click();
  assert.match(await page.locator("#pl-explain").innerText(),/5 points/);
  await capture(page,"thinklab-payoff-matrix-desktop");
  stage="ELA plot evidence board";
  await goto(page,"/ela/#stories/plot","#pb-text");
  await page.locator("#pb-text").selectOption("thankyou");
  await page.locator('[data-moment="3"]').fill("Roger changes his decision.");
  await page.locator('[data-evidence="3"]').fill("A specific moment from the assigned story copy.");
  await page.locator('[data-tension="3"]').fill("9");
  assert.match(await page.locator('[data-output="3"]').innerText(),/9/);
  assert.ok((await page.locator("#pb-graph svg").getAttribute("aria-label")).includes("Climax 9 of 10"));
  await page.locator("#pb-keep").click();
  await page.locator("#pb-stage").selectOption("3");
  await page.locator("#pb-adjust-rating").fill("6");
  assert.match(await page.locator("#pb-compare").innerText(),/Climax 9 to 6/);
  await page.locator("#pb-ending").selectOption("4");
  assert.equal(await page.locator(".pb-card:visible").count(),4);
  await page.locator("#pb-text").selectOption("landlady");
  assert.equal(await page.locator('[data-moment="3"]').inputValue(),"");
  await page.locator("#pb-text").selectOption("thankyou");
  assert.equal(await page.locator('[data-moment="3"]').inputValue(),"Roger changes his decision.");
  assert.equal(await page.locator("#pb-ending").inputValue(),"4");
  assert.equal(await page.locator("#pb-graph polyline").count(),2);
  const plotFile=page.waitForEvent("download");
  await page.locator("#pb-download").click();
  assert.equal((await plotFile).suggestedFilename(),"thankyou-plot-analysis.txt");
  await capture(page,"ela-plot-board-desktop");
  stage="Social Studies comparative chronology";
  await goto(page,"/social-studies/compare.html","#period-a");
  await page.locator("#period-a").selectOption("greece");
  await page.locator("#period-b").selectOption("rome");
  assert.match(await page.locator("#overlap-description").innerText(),/overlap from approximately/);
  await page.locator('[data-answer="greece"]').click();
  assert.match(await page.locator("#feedback").innerText(),/Correct/);
  await capture(page,"atlas-civilization-compare-desktop");
  stage="ELA headline framing and verification";
  await goto(page,"/ela/media-framing.html","#headlines button");
  assert.equal(await page.locator("#headlines button").count(),3);
  assert.match(await page.locator(".mf-layout").innerText(),/always uses the invented garden scene/);
  assert.match(await page.locator("#facts").innerText(),/eight-week trial/);
  await page.locator('[data-headline="1"]').click();
  assert.match(await page.locator("#headline-feedback").innerText(),/temporary/);
  await page.locator('[data-crop="1"]').click();
  assert.equal(await page.locator("#scene").getAttribute("viewBox"),"0 172 255 118");
  await page.locator("#case").selectOption("1");
  assert.match(await page.locator("#facts").innerText(),/Tuesdays/);
  await page.locator("#claim").selectOption("2");
  await page.locator('[data-check="0"]').click();
  assert.match(await page.locator("#check-feedback").innerText(),/Strong first step/);
  await page.locator("#omission").fill("The headline leaves out the limited trial.");
  await page.locator("#evidence").fill("I would check the dated original notice.");
  await page.locator("#perspective").fill("Library tries an earlier Tuesday opening.");
  await capture(page,"ela-headline-framing-desktop");
  stage="ELA camera shot visualizer";
  await goto(page,"/ela/#film","#ss-shots");
  await page.locator('[data-shot="extreme-close"]').click();
  assert.match(await page.locator("#ss-explain").innerText(),/detail/);
  await page.locator('[data-scene="1"]').click();
  await page.locator("#ss-choice").selectOption("extreme-close");
  await page.locator("#ss-reason").fill("I want viewers to notice what is written without seeing the whole room.");
  await page.locator('[data-scene="0"]').click();
  await page.locator('[data-scene="1"]').click();
  assert.match(await page.locator("#ss-reason").inputValue(),/what is written/);
  await capture(page,"ela-camera-shot-studio-desktop");
  stage="Social Studies Site 14 evidence desk";
  await goto(page,"/social-studies/evidence.html","#artifact-list button");
  await page.locator("#observation").fill("Several decorated vessels were found together near a hearth.");
  await page.locator("#inference").fill("They likely made pottery; the spiral's exact meaning is uncertain.");
  await page.locator("#confidence").selectOption("possible");
  await page.locator('[data-artifact="pouch"]').click();
  await page.locator("#observation").fill("A leather pouch contains three different objects.");
  await page.locator('[data-artifact="vessel"]').click();
  assert.match(await page.locator("#observation").inputValue(),/Several decorated vessels/);
  assert.match(await page.locator("#inference").inputValue(),/spiral's exact meaning/);
  assert.ok(await page.locator("#artifact-art svg[role=img]").count()>0);
  await capture(page,"social-artifact-evidence-desktop");
  stage="Math circle graph model";
  await goto(page,"/math/#area","#cg-inputs");
  assert.match(await page.locator("#cg-method").innerText(),/144°/);
  await page.locator('[data-count="0"]').fill("15");
  assert.match(await page.locator("#cg-method").innerText(),/360°/);
  await page.locator('[data-label="1"]').fill("Painting and music");
  assert.match(await page.locator("#cg-table-wrap").innerText(),/Painting and music/);
  assert.ok(await page.locator("#cg-picture svg[role=img]").count()>0);
  await capture(page,"math-circle-graph-desktop");
  stage="River Valley Decision Lab desktop";
  await goto(page,"/social-studies/river-valley-lab.html?civilization=egypt","#game .decision");
  assert.match(await page.locator("#game h2").innerText(),/flood/i);
  for(let i=0;i<3;i++){
    await page.locator('[data-choice="0"]').click();
    await page.locator("#reason").fill("I would collect evidence and ask whose needs are affected.");
    await page.locator("#next").click();
  }
  assert.match(await page.locator("#game").innerText(),/Build your historical argument/);
  assert.equal(await page.locator(".summary-list article").count(),3);
  await page.locator("#final").fill("Rivers shaped settlement, while human choices shaped fairness.");
  await capture(page,"river-valley-egypt-desktop");
  await page.locator('[data-world="mesopotamia"]').click();
  assert.match(await page.locator("#game h2").innerText(),/canal/i);
  assert.match(await page.locator("#game").innerText(),/Irrigation|canal/i);
  await capture(page,"river-valley-mesopotamia-desktop");
  await page.locator('[data-world="egypt"]').click();
  assert.equal(await page.locator("#final").inputValue(),"Rivers shaped settlement, while human choices shaped fairness.");
  await settlement(page,1280);
  await kingdomRuler(page,1280);
  await evidenceAndCurves(page,1280);
  stage="Science and Social Studies partner games and individual tests";
  await lessonChallenges(page,1280);
  await rallyAssessments(page,1280);
  await mysteryAndCouncil(page,1280);
  stage="Ancient Greece coming-up release state";
  await goto(page,"/social-studies/#greece",'#tabs [data-id="greece"]');
  await page.locator("#panel .eyebrow").waitFor({state:"visible"});
  assert.match(await page.locator("#panel .eyebrow").innerText(),/Unit 3 · Coming up/i);
  assert.equal(await page.locator("#tab-lessons").count(),0,"Future Greece lessons should stay hidden until the unit is active");
  assert.equal(await page.locator("#panel .lessons [data-l]").count(),0,"Coming-up units should not expose lesson links");
  await capture(page,"atlas-greece-coming-up-desktop");
  stage="Greece Found a City, Citizen for a Day and Draw Your Lot tools";
  await goto(page,"/social-studies/greek-inquiry-lab.html#found",'[data-tab="found"]');
  assert.equal(await page.locator('[data-rating]').count(),20);
  for(const control of await page.locator('[data-rating]').all())await control.selectOption("2");
  await page.locator("#content textarea").first().fill("The sheltered harbour and spring make the city more likely to survive.");
  await page.getByRole("button",{name:"Reveal the historical cities"}).click();
  assert.match(await page.locator("#content").innerText(),/Syracuse/);
  await page.locator('[data-tab="citizens"]').click();
  await page.locator('[data-person="0"]').first().click();
  assert.match(await page.locator("#content").innerText(),/Supported/);
  await page.locator('[data-tab="lot"]').click();
  assert.match(await page.locator("#content").innerText(),/Your role/);
  assert.equal(await page.locator("#content textarea").count(),4);
  await capture(page,"greek-inquiry-lab-desktop");
  stage="Ancient Egypt atlas lesson navigation";
  await goto(page,"/social-studies/#egypt",'#tabs [data-id="egypt"]');
  await page.locator("#tab-lessons").click();
  assert.equal(await page.locator("#panel .lessons [data-l]").count(),13);
  assert.match(await page.locator("#panel .fine").first().innerText(),/Find the lesson number from the slides/i);
  await page.locator('#panel .lessons [data-l="l1"]').click();
  await page.locator("#sheetcard h2").waitFor({state:"visible"});
  assert.match(await page.locator("#sheetcard h2").innerText(),/Nile/);
  assert.match(await page.locator("#sheetcard .eyebrow").first().innerText(),/Ancient Egypt · Lesson 1/i);
  assert.ok(await page.locator('#sheetcard a[href^="river-valley-lab.html"]').count()===1);
  await page.locator("#sheet-x").click();
  await page.locator('#panel .lessons [data-l="l8"]').click();
  await page.locator("#sheetcard h2").waitFor({state:"visible"});
  assert.match(await page.locator("#sheetcard h2").innerText(),/Trade, Technology/);
  await page.locator("#sheet-x").click();
  await page.locator('#panel .lessons [data-l="l11"]').click();
  await page.locator("#sheetcard h2").waitFor({state:"visible"});
  assert.match(await page.locator("#sheetcard h2").innerText(),/Decline/);
  await page.locator("#sheet-x").click();
  await capture(page,"atlas-egypt-lessons-desktop");
  stage="Egyptian temple walkthrough desktop";
  await goto(page,"/social-studies/temple-walkthrough.html","#zone-title");
  assert.match(await page.locator("#zone-title").innerText(),/Pylon/);
  await page.locator('[data-zone="3"]').click();
  assert.match(await page.locator("#zone-title").innerText(),/Sanctuary/);
  assert.match(await page.locator("#access").innerText(),/No ordinary public access/);
  assert.equal(await page.locator("#light").getAttribute("aria-valuenow"),"10");
  await page.locator("#role").selectOption("priest");
  assert.match(await page.locator("#access").innerText(),/authorized/);
  await page.locator('[data-source="0"]').click();
  assert.match(await page.locator("#source-feedback").innerText(),/ritual text/);
  await page.locator("#observation").fill("The spaces become more enclosed toward the shrine.");
  await page.locator("#inference").fill("Restricted rooms may have communicated sacred and political authority.");
  await page.locator("#limit").fill("This model cannot show the experience of every resident.");
  await capture(page,"social-egypt-temple-desktop");
  stage="Egypt lesson links to temple walkthrough";
  await goto(page,"/social-studies/#egypt",'#tabs [data-id="egypt"]');
  await page.locator("#tab-lessons").click();
  await page.locator('#panel .lessons [data-l="l5"]').click();
  await page.locator("#sheetcard h2").waitFor({state:"visible"});
  assert.ok(await page.locator('#sheetcard a[href="temple-walkthrough.html"]').count()===1);
  await page.locator("#sheet-x").click();
  stage="3D Giza field expedition and evidence quest";
  await goto(page,"/social-studies/giza-expedition.html",'#mission-list [data-travel]');
  await page.locator('#loading').waitFor({state:"hidden",timeout:40000});
  assert.equal(await page.locator('#mission-list [data-travel]').count(),6);
  assert.ok(await page.locator('#render canvas').count()===1,"Giza game has no drawable scene");
  const threeD=!(await page.locator('#view-mode').isDisabled());
  console.log("Giza rendering mode: "+(threeD?"3D WebGL":"2D classroom-network fallback"));
  if(threeD){
   await page.locator('#view-mode').click();
   assert.equal(await page.locator('#view-mode').innerText(),"First person");
   assert.ok(await page.locator('#crosshair').evaluate(x=>x.classList.contains("show")));
   await page.locator('#view-mode').click();
  }
  await page.locator('[data-travel="khufu"]').click();
  assert.match(await page.locator('#near-action').innerText(),/Khufu/);
  await page.locator('#near-action').click();
  assert.match(await page.locator('#dialog-title').innerText(),/Khufu/);
  await page.locator('[data-answer="1"]').click();
  assert.match(await page.locator('#dialog-feedback').innerText(),/Not quite/);
  await page.locator('[data-answer="0"]').click();
  assert.match(await page.locator('#dialog-feedback').innerText(),/Evidence accepted/);
  assert.match(await page.locator('#counter').innerText(),/1 \/ 6/);
  await page.locator('#dialog-done').click();
  await page.locator('[data-travel="village"]').click();
  assert.match(await page.locator('#near-action').innerText(),/Workers/);
  await page.locator('#notes').fill("Village archaeology shows organized provisioning and workers with different roles.");
  await capture(page,"social-giza-game-desktop");
  stage="Ancient Egypt atlas link to Giza game";
  await goto(page,"/social-studies/#egypt",'#tabs [data-id="egypt"]');
  assert.ok(await page.locator('a[href="giza-harbour.html"]').count()>0,"Current Egypt activity should link to the Giza Harbour mystery");
  assert.equal(await page.locator('a[href="giza-expedition.html"]').count(),0,"Superseded Giza expedition should stay unlinked");
  stage="Giza Harbour mystery 3D game and historical reasoning";
  await goto(page,"/social-studies/giza-harbour.html","#start-button");
  await page.locator("#start-button").waitFor({state:"visible"});
  await page.waitForFunction(()=>!document.querySelector("#start-button").disabled,{timeout:45000});
  assert.ok(await page.locator("#scene canvas").count()===1,"Harbour must draw a scene");
  const harbour3D=await page.locator("#camera").isEnabled();
  console.log("Giza Harbour visual rendering mode: "+(harbour3D?"3D WebGL":"2D accessible fallback"));
  await page.locator("#start-button").click();
  await capture(page,"social-giza-harbour-overlook-desktop");
  if(harbour3D){
   await page.locator("#camera").click();
   assert.equal(await page.locator("#camera").innerText(),"First person");
   await page.locator("#camera").click();
  }
  async function downloadFieldReport(){
   const [download]=await Promise.all([page.waitForEvent("download"),page.locator("#download-notes").click()]);
   return {name:download.suggestedFilename(),mimeType:"text/plain",buffer:fs.readFileSync(await download.path())};
  }
  await page.locator("#journal-open").click();
  const earlyFieldReport=await downloadFieldReport();
  await page.locator("#journal-close").click();
  const travel=async id=>{
   await page.locator("#journal-open").click();
   if(!await page.locator("#travel-list").isVisible())await page.locator("#travel-tools").click();
   await page.locator('[data-fast="'+id+'"]').click();
   await page.locator("#prompt").waitFor({state:"visible"});
   assert.match(await page.locator("#prompt-title").innerText(),new RegExp(id==="tracks"?"Sledge":id==="manifest"?"Scribe":id==="water"?"North":id==="scribe"?"Ipu":"Paheri","i"),"Fast travel must target intended clue or speaker");
   await page.locator("#prompt").click();
   await page.locator("#conversation").waitFor({state:"visible"});
   if(id==="tracks"){
     await page.locator("#haul-pull").click();
     await page.locator("#haul-reset").click();
     await page.locator("#haul-water").fill("43");
     for(let i=0;i<4;i++)await page.locator("#haul-pull").click();
     assert.match(await page.locator("#haul-progress").innerText(),/100 \/ 100/);
     assert.ok(await page.locator("#haul-pull").isDisabled());
     const trialRows=page.locator("#haul-trials tbody tr");
     assert.equal(await trialRows.count(),2);
     assert.deepEqual(await trialRows.first().locator("td").allTextContents(),["0%","6"]);
     assert.deepEqual(await trialRows.last().locator("td").allTextContents(),["43%","25"]);
   }
   await page.locator("#dialog-exit").click();
  };
  await travel("water");
  await travel("tracks");
  await travel("manifest");
  await travel("scribe");
  await travel("boatman");
  await page.locator("#journal-open").click();
  assert.match(await page.locator("#clue-count").innerText(),/3\/5/);
  assert.match(await page.locator("#talk-count").innerText(),/2\/3/);
  await page.locator("#start-verdict").click();
  await page.locator('#verdicts input[value="diverted"]').check();
  await page.locator('#case-file input[value="water"]').check();
  await page.locator('#case-file input[value="manifest"]').check();
  await page.locator("#reason").fill("The northern landing was too shallow, and the scribe's delivery record shows the cargo was moved to the southern berth.");
  await page.locator("#submit-case").click();
  assert.match(await page.locator("#feedback").innerText(),/Case solved|best fits|supports/i);
  assert.equal(await page.locator("#submit-case").isDisabled(),true);
  await capture(page,"social-giza-harbour-solved-desktop");
  await page.locator("#back-journal").click();
  await page.locator("#start-verdict").click();
  assert.ok(await page.locator('#verdicts input[value="diverted"]').isChecked());
  assert.ok(await page.locator('#case-file input[value="manifest"]').isChecked());
  await page.locator("#back-journal").click();
  const fieldReport=await downloadFieldReport();
  assert.match(fieldReport.buffer.toString(),/0% water setting → 6 model units; 43% water setting → 25 model units/);
  const [assignment]=await Promise.all([page.context().waitForEvent("page"),page.locator(".assignment-link").click()]);
  const importFile=assignment.locator('[data-evidence-file="giza-report"]');
  await importFile.setInputFiles({name:"other.txt",mimeType:"text/plain",buffer:Buffer.from("Different assignment")});
  await assignment.getByText("Choose the .txt file downloaded from the Giza Harbour field journal.",{exact:true}).first().waitFor();
  await importFile.setInputFiles(earlyFieldReport);
  await assignment.getByText(/This field report has no submitted finding yet/).first().waitFor();
  await importFile.setInputFiles(fieldReport);
  await assignment.locator(".cc-evidence-loaded").waitFor();
  const reflection="The north landing was too shallow for the ramp to reach the boat. The scribe recorded delivery at the south berth. Those two clues explain why the builders waited at the wrong landing.";
  await assignment.locator("#cc-input-giza-report").fill(reflection);
  await assignment.reload();
  assert.equal(await assignment.locator("#cc-input-giza-report").inputValue(),reflection);
  await assignment.locator("#cc-student-name").fill("Harbour Example");
  const [copy]=await Promise.all([assignment.waitForEvent("download"),assignment.locator('[data-action="teacher-copy"]').click()]);
  const teacherFile={name:copy.suggestedFilename(),mimeType:"application/json",buffer:fs.readFileSync(await copy.path())};
  await assignment.goto(origin+"/computer-class/teacher.html");
  await assignment.locator("#tr-files").setInputFiles(teacherFile);
  await assignment.locator(".tr-entry").filter({hasText:"Harbour Example"}).click();
  assert.equal(await assignment.getByText("What to look for",{exact:true}).count(),4);
  const reviewed=await assignment.locator(".tr-answer-text").filter({hasText:fieldReport.name}).innerText();
  assert.ok(reviewed.includes(reflection)&&reviewed.includes("43% water setting → 25 model units"));
  await assignment.close();
  stage="Social Studies atlas shell";
  const atlas=await page.request.get(origin+"/social-studies/");
  assert.equal(atlas.status(),200);
  const text=await atlas.text();
  assert.ok(text.includes("Societies of the Past Atlas"),"Historical atlas HTML missing");
  stage="Egyptian atlas evidence activities";
  await goto(page,"/social-studies/#egypt-l8","[data-trade-task]");
  await page.locator("[data-trade-task]").click();
  await page.locator('[data-map-partner="3"]').press("Enter");
  assert.match(await page.locator("[data-order]").innerText(),/Try another partner/);
  await page.locator('[data-partner-choice="0"]').click();
  assert.match(await page.locator("[data-order]").innerText(),/That fits/);
  await page.locator('[data-trade-task]').click();
  await page.locator('#sheetcard .opt').first().click();
  assert.match(await page.locator("[data-order]").innerText(),/live incense trees/);
  await page.locator("#lnext").click();
  await page.locator('[data-nubia-phase="2"]').click();
  await page.locator("[data-pin]").click();
  await page.locator('[data-nubia-phase="3"]').click();
  assert.match(await page.locator("[data-comparison]").innerText(),/Egypt in Nubia[\s\S]+Kush in Egypt/);
  await goto(page,"/social-studies/egypt-rosetta-investigation.html","[data-script]");
  await page.locator('[data-band="2"]').click();
  assert.match(await page.locator("[data-inscription]").innerText(),/Greek[\s\S]+54/);
  await page.locator('[data-start-script="2"]').click();
  assert.match(await page.locator("[data-reason]").innerText(),/Ptolemy/);
  assert.ok(await page.locator('.eg-specimen img').evaluate(img=>img.complete&&img.naturalWidth>500));
  await page.locator('[data-clear]').click();
  assert.equal(await page.locator('[data-script="0"]').getAttribute("aria-pressed"),"true");
  stage="mobile layout";
  const phone=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,reducedMotion:"reduce",isMobile:true,hasTouch:true});
  await checkAtlasHeader(phone);
  await checkNileSettlement(phone);
  stage="Egyptian portrait studio on phones";
  await checkEgyptPortrait(phone);
  stage="Egyptian household excavation";
  await checkHouse12(phone);
  phone.on("pageerror",err=>jsErrors.push({url:phone.url(),message:err.message}));
  stage="Egypt trade and pharaoh hand-ins on phones";
  await checkEgyptWorkbooks(phone);
  stage="Matter measurements and ancient origins on phones";
  await checkMatterAndOrigins(phone);
  stage="Science field activities and civic simulations on phones";
  await checkFieldActivities(phone);
  await goto(phone,"/",".home-tiles .home-tile");
  await checkNoHorizontalOverflow(phone,"Homepage mobile");
  await capture(phone,"home-mobile");
  stage="Frost Lake on phones";
  await checkFrostLake(phone,true);
  stage="Oxygen Run on phones";
  await checkOxygenRun(phone,true);
  stage="Thebes on phones";
  await checkThebes(phone,true);
  stage="Aegean walk on phones";
  await checkAegean(phone,true);
  stage="Troy game on phones";
  await checkTroyGame(phone,true);
  stage="Social Studies lab hand-ins on phones";
  await require("./social_studies_lab_handins.cjs")(phone,origin);
  stage="illustrated directory and smartboard reveals on mobile";
  await illustratedDirectory(phone,390);
  await unitAssessmentPair(phone,390);
  await egyptReview(phone,390);
  await cellAndGreeceAssessments(phone,390);
  for(const subject of courses){
   await goto(phone,"/"+subject+"/#overview","#atlas-unit-grid .atlas-unit");
   await checkNoHorizontalOverflow(phone,subject+" overview mobile");
   await capture(phone,"map-"+subject+"-mobile");
  }
  await goto(phone,"/math/#int","#il-problem");
  await capture(phone,"integer-lab-mobile");
  await goto(phone,"/math/#area","#cg-inputs");
  await checkNoHorizontalOverflow(phone,"Circle graph lab mobile");
  await capture(phone,"math-circle-graph-mobile");
  await goto(phone,"/math/#eq","#bs-problem");
  await checkNoHorizontalOverflow(phone,"Equation Balance mobile");
  await capture(phone,"equation-balance-mobile");
  await goto(phone,"/science/#light","#se-content");
  await capture(phone,"solar-spectrum-mobile");
  await goto(phone,"/science/#light/u3t4-chains","#ep-chain");
  await checkNoHorizontalOverflow(phone,"Energy Pathway Studio mobile");
  await capture(phone,"science-energy-pathway-mobile");
  stage="Ancient Greece map and inquiry mobile layout";
  await goto(phone,"/social-studies/#greece",'#tabs [data-id="greece"]');
  await checkNoHorizontalOverflow(phone,"Greece Atlas mobile");
  await goto(phone,"/social-studies/greek-inquiry-lab.html#citizens",'[data-tab="citizens"]');
  await checkNoHorizontalOverflow(phone,"Greek citizenship activity mobile");
  await phone.locator('[data-person="1"]').last().click();
  assert.match(await phone.locator("#content").innerText(),/Supported/);
  await capture(phone,"greek-inquiry-mobile");
  await goto(phone,"/social-studies/giza-expedition.html",'#mission-list [data-travel]');
  await phone.locator('#loading').waitFor({state:"hidden",timeout:40000});
  assert.equal(await phone.locator('#mission-list [data-travel]').count(),6);
  await checkNoHorizontalOverflow(phone,"Walkable Giza game mobile");
  await phone.locator('[data-travel="sphinx"]').click();
  assert.ok(await phone.locator('#near-action').isEnabled());
  await capture(phone,"social-giza-game-mobile");
  stage="Nile flood comparison on a phone";
  await goto(phone,"/social-studies/#egypt-l1","[data-valley]");
  await phone.locator('[data-flood="high"]').click();
  assert.equal(await phone.locator("[data-cubits]").innerText(),"21");
  assert.match(await phone.locator(".eg-season").innerText(),/reaches the village/);
  await phone.locator('[data-flood="low"]').click();
  assert.equal(await phone.locator("[data-cubits]").innerText(),"12");
  await phone.locator("#nx-slider").press("Home");
  assert.equal(await phone.locator("[data-month]").innerText(),"January");
  await phone.locator(".eg-compare summary").click();
  assert.ok(await phone.locator(".eg-compare table").isVisible());
  assert.ok(await phone.locator(".eg-work").evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  stage="Giza Harbour tablet/mobile classroom access";
  await goto(phone,"/social-studies/giza-harbour.html","#start-button");
  await phone.waitForFunction(()=>!document.querySelector("#start-button").disabled,{timeout:45000});
  await checkNoHorizontalOverflow(phone,"Giza Harbour intro mobile");
  await phone.locator("#start-button").click();
  await phone.locator("#journal-open").click();
  await phone.locator("#travel-tools").click();
  await phone.locator('[data-fast="water"]').click();
  await phone.locator("#prompt").waitFor({state:"visible"});
  await phone.locator("#prompt").click();
  assert.match(await phone.locator("#dialog-title").innerText(),/North landing/);
  await capture(phone,"social-giza-harbour-mobile");
  await phone.locator("#dialog-exit").click();
  await checkNoHorizontalOverflow(phone,"Giza Harbour gameplay mobile");
  await goto(phone,"/ela/media-framing.html","#headlines button");
  await checkNoHorizontalOverflow(phone,"ELA Headline Framing mobile");
  await phone.locator('[data-crop="2"]').click();
  assert.equal(await phone.locator("#scene").getAttribute("viewBox"),"340 172 300 118");
  await capture(phone,"ela-headline-framing-mobile");
  await goto(phone,"/ela/#film","#ss-shots");
  await checkNoHorizontalOverflow(phone,"ELA Camera Studio mobile");
  await capture(phone,"ela-camera-mobile");
  await goto(phone,"/ela/#stories/landlady","#cw-tech1");
  await checkNoHorizontalOverflow(phone,"ELA Core Writing Workshop mobile");
  await page.waitForTimeout(100);
  await capture(phone,"ela-core-writing-mobile");
  await goto(phone,"/ela/#stories/plot","#pb-text");
  await checkNoHorizontalOverflow(phone,"ELA Plot Board mobile");
  await capture(phone,"ela-plot-board-mobile");
  await goto(phone,"/critical-thinking/#games/g1","#pl-a");
  await capture(phone,"thinklab-payoff-mobile");
  await goto(phone,"/social-studies/evidence.html","#artifact-list button");
  await checkNoHorizontalOverflow(phone,"Site 14 Evidence Desk mobile");
  await capture(phone,"social-artifact-evidence-mobile");
  await goto(phone,"/social-studies/river-valley-lab.html?civilization=egypt","#game .decision");
  await checkNoHorizontalOverflow(phone,"River Valley Lab mobile");
  await capture(phone,"river-valley-egypt-mobile");
  await settlement(phone,390);
  await kingdomRuler(phone,390);
  await evidenceAndCurves(phone,390);
  stage="Science and Social Studies games and tests on phones";
  await lessonChallenges(phone,390);
  await rallyAssessments(phone,390);
  await mysteryAndCouncil(phone,390);
  await goto(phone,"/social-studies/temple-walkthrough.html","#zone-title");
  await checkNoHorizontalOverflow(phone,"Egyptian Temple Walkthrough mobile");
  await phone.locator('[data-zone="2"]').click();
  assert.match(await phone.locator("#zone-title").innerText(),/Hypostyle/);
  await capture(phone,"social-egypt-temple-mobile");
  await goto(phone,"/social-studies/compare.html","#period-a");
  await checkNoHorizontalOverflow(phone,"Civilization comparison mobile");
  await capture(phone,"atlas-compare-mobile");
  await goto(phone,"/science/#earth/e14-watersheds","#wl-stage");
  await checkNoHorizontalOverflow(phone,"Earth River & Watershed Lab mobile");
  await phone.locator('#ltool [data-tab="flood"]').click();
  await phone.locator("#ltool #wl-rain").fill("80");
  assert.ok(await phone.locator("#ltool svg[role=img]").count()>0);
  await capture(phone,"science-earth-water-lab-mobile");
  await goto(phone,"/science/#earth","#ee-content");
  await checkNoHorizontalOverflow(phone,"Earth science mobile");
  await capture(phone,"earth-explorer-mobile");
  await phone.close();
  assert.deepEqual(jsErrors,[],"Uncaught browser exceptions: "+JSON.stringify(jsErrors));
  console.log("Browser QA passed: homepage, 4 maps, 4 libraries, integer/fraction/equation/spectrum/albedo/Earth tools, ELA, CT, social atlas and mobile.");
 }catch(e){
  console.error("Browser QA failed at stage:",stage);
  console.error(e);
  if(page)try{await capture(page,"failure-"+stage.replace(/[^a-z0-9]+/gi,"-").toLowerCase())}catch{}
  process.exitCode=1;
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
