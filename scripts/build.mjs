import {writeFileSync,readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const pages = [
 ['index','The vision','A beginning that opens to infinity. Explore Luke Nathan Hayes’s proposal for Joyful Responsible Abundance on Earth.'],
 ['origins','How it began','What holds a society together? Luke Nathan Hayes began with the choices a person makes, then asked what we might choose together.','cosmos'],
 ['permissions','Eight permissions','Each of these eight thoughts begins with a gift you can give yourself. Pick one that speaks to you and take it in your own direction.','journal'],
 ['aura','A personal Aura','Imagine an intelligence that remembers what matters to you and helps you notice choices you might have missed. What would you let it do?','conscience'],
 ['projects','People & projects','Follow a question from one person’s life into a community and out into the world. Each connection depends on what people agree to share.','garden'],
 ['ownership','Who owns what?','A filmmaker has a story, a co-op has equipment and a funder has offered help. Who gets to show the finished film?','filmmaker'],
 ['foundation','The Foundation','What should outlast any one project, founder or technology? And how much authority would you give someone to look after it?','gathering'],
 ['sources','Sources & history','Trace the ideas through public projects, earlier proposals and the original work behind this account.','brisbane']
]
const arrow = '<svg class="arrow" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>'
const emblem = 'assets/favicon.svg?v=green-gold'
const logo = `<a class="brand" href="index.html"><img src="${emblem}" width="72" height="72" alt=""><span>Alpha Infinity<span>Foundation</span></span></a>`
const num=i=>String(i+1).padStart(2,'0')
// Set the destination in the static HTML so links work without client-side scripts.
function openExternalLinks(html) {
 const site = new URL('https://alphainfinityfoundation.com/')
 return html.replace(/<a\b[^>]*?\shref="([^"]+)"/gi, (tag, href) => {
  const url = new URL(href, site)
  if (!['https:', 'http:'].includes(url.protocol) || [site.hostname, 'www.'+site.hostname].includes(url.hostname)) return tag
  return tag+' target="_blank" rel="noopener" title="Opens in a new tab"'
 })
}
for (const [i,[slug,title,description,art]] of pages.entries()){
 const link=(n,label=pages[n][1])=>`<a href="${pages[n][0]}.html" ${i===n?'aria-current="page"':''}>${label}</a>`
 const chapter=(n,prev=false)=>`<a href="${pages[n][0]}.html">${prev?arrow:''}<span><small>${prev?'Previous':'Next'} chapter</small>${pages[n][1]}</span>${prev?'':arrow}</a>`
 const content=readFileSync('scripts/'+slug+'.html','utf8').replace('@eclipses',()=>readFileSync('scripts/eclipse.html','utf8')).replaceAll('@arrow',arrow)
 const html=`<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${i?title+' · ':''}Alpha Infinity Foundation</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#fcfbf6">
<link rel="icon" href="favicon.ico?v=green-gold" sizes="16x16 32x32 48x48 64x64 256x256">
<link rel="icon" href="assets/favicon-raster-32.png?v=green-gold" type="image/png" sizes="32x32">
<link rel="icon" href="assets/favicon-raster-192.png?v=green-gold" type="image/png" sizes="192x192">
<link rel="icon" href="${emblem}" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="assets/apple-touch-icon-raster-180.png?v=green-gold" sizes="180x180">
<link rel="stylesheet" href="assets/site.css?v=coast1">
<script defer src="assets/site.js?v=coast1"></script>
</head>
<body class="page-${slug}">
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap top">${logo}
<nav aria-label="Main">${link(0,'Home')}${link(1,'Origins')}${link(3,'Personal Aura')}${link(4,'Project map')}${link(6)}</nav>
<details class="menu"><summary><svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.55"><path d="M2 5h16M2 10h16M2 15h16"/></svg>All chapters</summary>
<nav aria-label="All chapters">${pages.map((p,n)=>link(n,`<span>${num(n)}</span>${p[1]}`)).join('')}</nav></details></div></header>
<main id="main" tabindex="-1">
${i?`<div class="wrap intro"><div><div class="eyebrow">Chapter ${num(i)} of 08</div><h1>${title}</h1><p class="lead">${description}</p></div><img src="assets/${art}.webp" width="882" height="434" alt="" fetchpriority="high"></div><article>${content}</article>`:content}
<nav class="wrap next" aria-label="Read on">${chapter((i+7)%8,true)}${chapter((i+1)%8)}</nav>
</main>
<footer><div class="wrap">${logo}<div><strong>A proposal by Luke Nathan Hayes</strong><br>Minjerribah, Queensland, Australia</div><div>${link(7)}<a href="https://github.com/auraofintelligence/alpha-infinity">GitHub</a></div></div></footer>
</body></html>`
 writeFileSync(slug+'.html',openExternalLinks(html)+'\n')
}
