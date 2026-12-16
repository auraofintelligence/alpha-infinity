// Run with Node and Playwright installed, with the local preview running.
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)('playwright')
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL || undefined})
const root='http://127.0.0.1:4197/'
const routes=['index','origins','permissions','aura','projects','ownership','foundation','sources'].map(s=>s+'.html')
const errors=[]
try {
 const page=await browser.newPage({reducedMotion:'reduce'})
 page.setDefaultTimeout(3500)
 page.on('pageerror', e=>errors.push(e.message))
 page.on('response', r=>{if(!r.ok()) errors.push(r.url())})
 const ids=new Map(),links=[]
 for(const prefix of [root,root+'alpha-infinity/']){
  const checkedIcons=new Set()
  for(const route of routes){
   const response=await page.goto(prefix+route)
   assert.equal(response.status(),200)
   const icons=await page.locator('link[rel="icon"], link[rel="apple-touch-icon"]').evaluateAll(items=>items.map(item=>item.href))
   const emblem=icons.find(url=>new URL(url).pathname.endsWith('/favicon.svg'))
   assert(emblem)
   for(const selector of ['header .brand img','footer .brand img']){
    const logo=page.locator(selector)
    assert.equal(await logo.evaluate(img=>img.currentSrc),emblem)
    assert(await logo.evaluate(img=>img.naturalWidth>0 && img.width===img.height))
   }
   for(const url of icons){
    if(checkedIcons.has(url)) continue
    const icon=await page.request.get(url)
    assert.equal(icon.status(),200,url)
    assert.match(icon.headers()['content-type'],/^image\//,url)
    checkedIcons.add(url)
   }
   assert.equal(await page.locator('h1').count(),1)
   assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto')
   const fragments=await page.locator('[id]').evaluateAll(list=>list.map(el=>el.id))
   assert.equal(new Set(fragments).size,fragments.length)
   ids.set(page.url(),fragments)
   const destinations=await page.locator('a').evaluateAll(list=>list.map(el=>({
    href:el.href,target:el.target,isolated:el.relList.contains('noopener')
   })))
   for (const {href,target,isolated} of destinations){
    const external=/^https?:/.test(href) && !href.startsWith(root)
    assert.equal(target,external?'_blank':'',href)
    if(external) assert(isolated,href)
    links.push(href)
   }
   for(const width of [320,390,768,820,1024,1280,1440]){
    await page.setViewportSize({width,height:850})
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
    if(overflow>0) errors.push({route,width,overflow})
   }
  }
 }
 for (const href of links.filter(a=>a.startsWith(root))) {
  const [path,hash]=href.split('#')
  assert(ids.has(path) && (!hash||ids.get(path).includes(hash)),href)
 }
 console.log(ids.size,'direct routes, 7 widths,',links.length,'link instances and reduced motion checked')
 await page.goto(root)
 await page.locator('.menu summary').focus()
 await page.keyboard.press('Enter')
 assert.equal(await page.locator('.menu a:visible').count(),8)
 await page.keyboard.press('Escape')
 assert(await page.locator('.menu summary:focus').count())
 for(const panel of await page.locator('#name summary').all()) await panel.click()
 await page.goto(root+'permissions.html')
 assert.equal(await page.locator('.slips blockquote').count(),8)
 await page.locator('#slip-8 summary').first().press('Enter')
 await page.locator('#slip-8 .reading summary').press('Space')
 assert(await page.locator('#slip-8 .reading p').isVisible())
 await page.fill('textarea','A local thought')
 await page.click('#clear')
 assert.equal(await page.inputValue('textarea'),'')
 assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0)
 await page.goto(root+'aura.html')
 for(const option of await page.locator('.choices summary').all()){
  await option.press('Enter')
  assert.equal(await page.locator('.choices details[open]').count(),1)
 }
 for(const width of [390,1366]){
  await page.setViewportSize({width,height:820})
  await page.goto(root+'alpha-infinity/projects.html#queens')
  assert(await page.locator('#queens').isVisible())
  for(const btn of await page.locator('.branch button').all()){
   await btn.press('Space')
   const target=await btn.getAttribute('aria-controls')
   assert(await page.locator('#'+target).isVisible())
   assert.equal(await page.locator('#connections section:visible').count(),1)
  }
  await page.locator('[data-view=list]').press('Enter')
  assert.equal(await page.locator('#connections section:visible').count(),9)
  await page.locator('[data-view=map]').press('Enter')
  assert.equal(await page.locator('#connections section:visible').count(),1)
 }
 await page.goto(root+'ownership.html')
 assert.equal(await page.locator('#projector-state').innerText(),'On hold')
 for(const check of await page.locator('#screen input').all()) await check.check()
 assert.equal(await page.locator('#projector-state').innerText(),'Ready to screen')
 await page.selectOption('#audience',{index:1})
 assert.equal(await page.locator('#projector-state').innerText(),'On hold')
 assert.equal(await page.locator('.folds summary').count(),6)
 for(const el of await page.locator('.folds details:not(:first-child) summary').all())await el.press('Enter')
 assert.equal(await page.locator('.folds details[open]').count(),6)
 await page.goto(root+'alpha-infinity/#contracts')
 await page.waitForURL(root+'alpha-infinity/ownership.html')
 await page.goto(root+'origins.html#time')
 for(const key of ['2023','2028','2030','2037','2038','mark','trace']){
  await page.locator('[data-track="'+key+'"]').click()
  assert.equal(await page.locator('#eclipses [data-caption]:visible').count(),1)
  if(key.startsWith('2'))assert.equal(await page.locator('#sky .current').count(),1)
  assert.equal(await page.locator('#sky img').isVisible(),key==='mark')
 }
 await page.fill('#personal','7')
 assert(await page.locator('#shared').isDisabled())
 assert.equal(await page.locator('.hours .rest').count(),7)
 await page.fill('#personal','0')
 await page.fill('#shared','7')
 assert.equal(await page.locator('.hours .teach').count(),7)
 assert.equal(await page.locator('.hours .service').count(),1)
 await page.goto(root+'sources.html#civic')
 assert(await page.locator('#civic p').isVisible())
 const plain=await browser.newPage({javaScriptEnabled:false})
 for (const route of routes) {
  await plain.goto(root+route)
  assert(await plain.locator('h1').isVisible())
  if(route==='projects.html')assert.equal(await plain.locator('#connections section:visible').count(),9)
 }
 console.log('Keyboard, menu, links, emblem, permissions, reflection, Aura, project views, time, screening, eclipse paths, source sections and static fallback checked')
 assert.deepEqual(errors,[])
} finally {await browser.close()}
