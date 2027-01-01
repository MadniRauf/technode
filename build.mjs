// Writes the finished site into docs/. Run: npm run build
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { build, transform } from 'esbuild';
import { guides, site, products, courses, courseKinds, services, steps, work, parts, answers, reviews, videos } from './src/content.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const t = (p) => Array.isArray(p) ? `<span class="en">${esc(p[0])}</span><span class="ur" lang="ur">${esc(p[1]).replace(/\d{4}-\d{7}/, '<span class="num">$&</span>')}</span>` : esc(p);
const icon = (n) => readFileSync(`node_modules/bootstrap-icons/icons/${n}.svg`, 'utf8').replace(/ width="16" height="16"/, '').replace('<svg', '<svg aria-hidden="true"').replace(/ class="[^"]*"/, '').replace(/\s*\n\s*/g, '');
const wa = icon('whatsapp');
const follow = ['Follow our WhatsApp channel', 'واٹس ایپ چینل فالو کریں'];
const size = (name) => { const b = readFileSync(`docs/img/${name}.webp`), k = b.toString('latin1', 12, 16); // width and height, so nothing jumps while loading
  if (k === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (k === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]; };
const img = (name, alt, extra = 'loading="lazy"') => { const [w, h] = size(name); return `<img src="img/${name}.webp" width="${w}" height="${h}" alt="${esc(alt)}" ${extra}>`; };

// every WhatsApp link carries its own message, in both languages
const link = (m) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(m)}`;
const about = (en, ur) => [`Assalam o Alaikum, I want details about ${en}.`, `السلام علیکم، مجھے ${ur} کے بارے میں معلومات چاہیے۔`];
const hello = ['Assalam o Alaikum, I saw your website and want to ask something.', 'السلام علیکم، میں نے آپ کی ویب سائٹ دیکھی ہے، مجھے کچھ پوچھنا ہے۔'];
const software = ['Assalam o Alaikum, I need software for my business.', 'السلام علیکم، مجھے اپنے کاروبار کے لیے سافٹ ویئر چاہیے۔'];
const admission = ['Assalam o Alaikum, I want to take admission in a course.', 'السلام علیکم، مجھے کورس میں داخلہ لینا ہے۔'];
const courseMsg = (c) => about(`the course: ${c.name[0]}`, `کورس ${c.name[1]}`);
const href = (m) => `href="${esc(link(m[0]))}" data-wa-ur="${esc(link(m[1]))}" target="_blank" rel="noopener"`;
const waBtn = (m, label = ['Ask on WhatsApp', 'واٹس ایپ پر پوچھیں'], cls = 'btn y') => `<a class="${cls}" ${href(m)}>${wa}<span>${t(label)}</span></a>`;
const btn = (to, label) => `<a class="btn o" href="${to}">${t(label)}</a>`;

const pages = [['index.html', ['Home', 'ہوم']], ...products.map((p) => [p.file, p.short]), ['software.html', ['Your business', 'آپ کا کاروبار']], ['services.html', ['Services', 'خدمات']], ['courses.html', ['Courses', 'کورسز']], ['videos.html', ['Videos', 'ویڈیوز']], ['guides.html', ['Guides', 'گائیڈز']], ['about.html', ['About', 'تعارف']], ['contact.html', ['Contact', 'رابطہ']]];
const early = `(function(d,l){try{l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')}catch(e){}l=l||((navigator.language||'').slice(0,2)==='ur'?'ur':'en');if(l==='ur'){d.lang='ur';d.dir='rtl'}if(/netlify\\.app$/.test(location.hostname))d.classList.add('badge')})(document.documentElement)`;

function page(file, { title, desc, theme = '', body, ask = hello, bare = '', head = '', card = '', ur }) {
  // a page with its own card is shared in Urdu: Facebook shows this picture, and a tap on it opens the page
  const at = site.url + (file === 'index.html' ? '' : file), [st, sd] = ur || [title, desc];
  const full = `<!doctype html>
<html lang="en" dir="ltr"${theme && ` data-theme="${theme}"`}>
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(st)}"><meta property="og:description" content="${esc(sd)}">
<meta property="og:image" content="${site.url}img/${card ? `share/${card}` : 'share'}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:url" content="${at}${card ? '?lang=ur' : ''}"><meta name="twitter:card" content="summary_large_image">
${bare ? '' : `<link rel="canonical" href="${at}">`}<link rel="icon" href="img/icon.png"><link rel="apple-touch-icon" href="img/icon.png">
<link rel="preload" href="fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<script>${early}</script><link rel="stylesheet" href="css/style.css">${head}
</head>
<body>
${bare || `<a class="skip" href="#main">${t(['Skip to the content', 'سیدھا مواد پر جائیں'])}</a>
<header class="top"><div class="wrap">
<a class="brand" href="index.html">${img('seal', '', '')}<span>Tech<b>Node</b></span></a>
<nav aria-label="Main"><ul id="nav">${pages.slice(1).map(([f, n]) => `<li><a href="${f}"${f === file ? ' aria-current="page"' : ''}>${t(n)}</a></li>`).join('')}</ul></nav>
<button class="lang" type="button"><span class="en">English</span><span class="ur" lang="ur">اردو</span></button>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">${t(['Menu', 'مینو'])}</button>
</div></header>
<main id="main">${body}</main>
<footer class="end"><div class="wrap">
<div><a class="brand" href="index.html">${img('seal', '', 'loading="lazy"')}<span>Tech<b>Node</b></span></a>
<p>${t(['Software by Abdul Rauf (MCS), and computer courses at TechNode Computer Education & English Language Center.', 'عبدالرؤف (ایم سی ایس) کے سافٹ ویئر، اور ٹیکنوڈ کمپیوٹر ایجوکیشن اینڈ انگلش لینگویج سینٹر کے کورسز۔'])}</p>
<p>${t(site.address)}</p>
<div class="icons"><a ${href(ask)} aria-label="WhatsApp">${wa}</a>${site.social.map(([i, n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${n}">${icon(i)}</a>`).join('')}</div></div>
<div><h2>${t(['Software', 'سافٹ ویئر'])}</h2><ul>${products.map((p) => `<li><a href="${p.file}">${t(p.name)}</a></li>`).join('')}<li><a href="software.html">${t(['Software for your business', 'آپ کے کاروبار کا سافٹ ویئر'])}</a></li><li><a href="services.html">${t(['All services', 'تمام خدمات'])}</a></li></ul></div>
<div><h2>${t(['TechNode', 'ٹیکنوڈ'])}</h2><ul>${pages.slice(6).map(([f, n]) => `<li><a href="${f}">${t(n)}</a></li>`).join('')}<li><a href="${esc(site.channel)}" target="_blank" rel="noopener">${t(['WhatsApp channel', 'واٹس ایپ چینل'])}</a></li><li><a class="num" href="tel:+${site.whatsapp}">${site.phone}</a></li></ul></div>
</div></footer>
<a class="wa" ${href(ask)} aria-label="WhatsApp ${site.phone}">${wa}</a>`}
<script type="module" src="js/app.js"></script>
<script>(function(t,s){if(!t)return;s=document.createElement('script');s.type='module';s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon',JSON.stringify({token:t}));document.body.append(s)})(${JSON.stringify(site.counters)}[location.hostname])</script>
</body>
</html>
`;
  writeFileSync(`docs/${file}`, full);
}

const head = (h, p) => `<div class="head"><h2>${t(h)}</h2>${p ? `<p class="lead">${t(p)}</p>` : ''}</div>`;
const stage = (kind, pic, alt) => `<div class="stage" data-stage="${kind}">${img(pic, alt, 'fetchpriority="high"')}</div>`;
function film(id) {
  const v = videos[id], own = existsSync(`docs/media/${id}.mp4`);
  return own ? `<div class="film"><video controls preload="none" playsinline poster="media/${id}.webp" src="media/${id}.mp4" aria-label="${esc(v.t[0])}"></video></div>`
    : `<div class="film"><button class="film yt" type="button" data-id="${id}" aria-label="Play: ${esc(v.t[0])}">${img('yt-' + id, '')}</button></div>`;
}
const films = (ids) => `<div class="films">${ids.map((id) => `<article>${film(id)}<h3><span>${t(videos[id].t)}</span>${videos[id].d ? `<span class="num">${videos[id].d}</span>` : ''}</h3></article>`).join('')}</div>`;
const flow = (list) => `<ol class="flow">${list.map(([a, b]) => `<li><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join('')}</ol>`;
const channelBtn = () => `<a class="btn o" href="${esc(site.channel)}" target="_blank" rel="noopener">${icon('megaphone-fill')}<span>${t(follow)}</span></a>`;
const closing = (h, p, m, more = '') => `<section class="band"><div class="wrap">${head(h, p)}<div class="btns">${waBtn(m, [`WhatsApp ${site.phone}`, `واٹس ایپ ${site.phone}`])}${more}${channelBtn()}</div></div></section>`;

// ---- home
const business = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': ['LocalBusiness', 'EducationalOrganization'], name: 'TechNode Computer Education & English Language Center', alternateName: 'ٹیکنوڈ کمپیوٹر ایجوکیشن', url: site.url, image: `${site.url}img/share.jpg`, telephone: `+${site.whatsapp}`, hasMap: site.map, founder: { '@type': 'Person', name: 'Abdul Rauf' }, address: { '@type': 'PostalAddress', streetAddress: 'Shah Faisal Street, near Memon Hospital', addressLocality: 'Tando Adam', addressRegion: 'Sindh', addressCountry: 'PK' }, sameAs: site.social.map(([, , u]) => u.split('?')[0]) })}</script>`;
page('index.html', {
  head: business,
  title: 'Abdul Rauf | TechNode: business software and computer courses, Tando Adam',
  desc: 'Hospital, catering and solar management software, custom software and websites, and computer courses in Tando Adam. WhatsApp 0300-3350311.',
  body: `<section class="hero"><div class="wrap"><div>
<h1><span class="en">Software that runs your business. <em>Courses that start your career.</em></span><span class="ur" lang="ur">سافٹ ویئر جو آپ کا کاروبار چلائے۔ <em>کورسز جو آپ کا مستقبل بنائیں۔</em></span></h1>
<p class="lead">${t(['I am Abdul Rauf, MCS. I build management software and teach computer skills at TechNode in Tando Adam, with 25 years of experience.', 'میں عبدالرؤف، ایم سی ایس۔ ٹنڈو آدم میں ٹیکنوڈ پر کاروباری سافٹ ویئر بناتا اور کمپیوٹر سکھاتا ہوں، 25 سالہ تجربے کے ساتھ۔'])}</p>
<div class="btns">${waBtn(hello, [`WhatsApp ${site.phone}`, `واٹس ایپ ${site.phone}`])}${btn('#software', ['See the software', 'سافٹ ویئر دیکھیں'])}</div></div>
${stage('core', 'hms-dashboard', 'Dashboard of the hospital management system')}</div></section>
<section id="software"><div class="wrap">${head(['Three programs, each built for one trade', 'تین پروگرام، ہر ایک اپنے کام کے لیے'], ['Real screens, filled with practice data.', 'اصل سکرینیں، مشق کے ڈیٹا کے ساتھ۔'])}
${products.map((p) => `<article class="prod" data-theme="${p.id}"><div><h3>${t(p.name)}</h3><p>${t(p.line)}</p><div class="btns">${btn(p.file, ['Look inside', 'اندر سے دیکھیں'])}${waBtn(about(...p.ask))}</div></div><div class="shot tilt">${img(p.shots[0][0], p.name[0] + ', ' + p.shots[0][1][0])}</div></article>`).join('')}
<div class="light"><div class="btns">${btn('software.html', ['Another trade? See software made for yours', 'آپ کا کام الگ ہے؟ اپنے کاروبار کا سافٹ ویئر دیکھیں'])}</div></div></div></section>
<section class="mist light"><div class="wrap">${head(['Learn at TechNode', 'ٹیکنوڈ پر سیکھیں'], ['Practical classes in our own lab, from the first day at a computer to professional work.', 'ہماری اپنی لیب میں عملی کلاسیں، کمپیوٹر کے پہلے دن سے لے کر پروفیشنل کام تک۔'])}
<ul class="keys">${['dit', 'acit', 'office', 'graphic', 'video', 'web', 'fullstack', 'python', 'marketing', 'freelancing', 'accounting', 'english', 'kids'].map((id) => courses.find((c) => c.id === id)).map((c) => `<li><a href="course-${c.id}.html"><span class="cap">${esc(c.key)}</span><span>${t(c.name)}</span></a></li>`).join('')}</ul>
<div class="btns">${btn('courses.html', ['All courses and what is in them', 'تمام کورسز اور ان کے حصے'])}</div></div></section>
<section class="band"><div class="wrap two"><div>${head(['Two minutes with TechNode', 'ٹیکنوڈ کے ساتھ دو منٹ'], ['The classroom, the subjects and the results, in Urdu.', 'کلاس روم، کورسز اور طلبہ کی کامیابی، اردو میں۔'])}<div class="btns">${btn('videos.html', ['All videos', 'تمام ویڈیوز'])}</div></div>${film('technode-promo')}</div></section>
<section><div class="wrap">${head(['Already at work in these businesses', 'یہ کاروبار ہمارا سافٹ ویئر استعمال کر رہے ہیں'])}<ul class="logos">${work.map((w) => `<li>${img(w[3], w[2])}</li>`).join('')}</ul></div></section>
<section class="me"><div class="wrap">${img('rauf', 'Abdul Rauf')}<div class="txt"><h2>${t(['One person to talk to', 'بات کریں براہِ راست'])}</h2><p class="lead">${t(['You explain the work to the same person who writes the program, installs it and trains your staff.', 'آپ کام اُسی کو سمجھاتے ہیں جو پروگرام لکھتا ہے، لگاتا ہے اور آپ کے عملے کو سکھاتا ہے۔'])}</p><div class="btns">${btn('about.html', ['About Abdul Rauf', 'عبدالرؤف کا تعارف'])}</div></div></div></section>
<section><div class="wrap">${head(['What students say', 'طلبہ کیا کہتے ہیں'])}<div class="says">${reviews.map(([n, q]) => `<figure lang="en" dir="ltr"><blockquote>${esc(q)}</blockquote><figcaption>${n}</figcaption></figure>`).join('')}</div></div></section>
${closing(['Tell me what you need', 'بتائیں آپ کو کیا چاہیے'], ['Software for your business, or a seat in the next class.', 'کاروبار کے لیے سافٹ ویئر، یا اگلی کلاس میں داخلہ۔'], hello)}`,
});

const book = JSON.parse(readFileSync('src/guides.json', 'utf8'));
const guideList = (id) => `<ul class="guides">${guides.filter((g) => g[1] === id).map(([k, , l, n, d]) => `<li><a href="guide-${k}.html"><h3>${t(n)}</h3><p>${t(d)}</p><small>${t([`${book[k].n} pages, in ${l === 'ur' ? 'Urdu' : 'English'}`, `${book[k].n} صفحے، ${l === 'ur' ? 'اردو' : 'انگریزی'} میں`])}</small></a></li>`).join('')}</ul>`;

// ---- the three programs
for (const p of products) {
  const m = about(...p.ask);
  page(p.file, {
    title: `${p.name[0]} | TechNode, Abdul Rauf`, desc: p.line[0], theme: p.id, ask: m, card: p.id, ur: [`${p.name[1]} | ٹیکنوڈ`, p.line[1]],
    body: `<section class="hero"><div class="wrap"><div><h1>${t(p.name)}</h1><p class="lead">${t(p.line)}</p><div class="btns">${waBtn(m, ['Ask for a demo', 'ڈیمو کے لیے پوچھیں'])}${btn('#video', ['Watch the video', 'ویڈیو دیکھیں'])}</div></div>${stage(p.id, p.shots[0][0], p.name[0])}</div></section>
<section><div class="wrap">${head(p.flowTitle, p.about)}${flow(p.flow)}</div></section>
<section class="mist"><div class="wrap">${head(['The screens', 'سکرینیں'], ['Taken from the program itself, with practice data.', 'خود پروگرام سے لی گئیں، مشق کے ڈیٹا کے ساتھ۔'])}
<div class="screens"><div class="names" role="tablist" aria-label="Screens">${p.shots.map(([f, n], i) => `<button type="button" role="tab" id="t-${f}" aria-controls="${f}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${t(n)}</button>`).join('')}</div>
<div>${p.shots.map(([f, n, d], i) => `<div role="tabpanel" id="${f}" aria-labelledby="t-${f}"${i ? ' hidden' : ''}><div class="shot tilt">${img(f, `${p.name[0]}: ${n[0]}`)}</div><p>${t(d)}</p></div>`).join('')}</div></div></div></section>
<section><div class="wrap">${head(['What it covers', 'اس میں کیا کیا ہے'])}<div class="feat">${p.features.map(([h, l]) => `<div><h3>${t(h)}</h3><ul>${l.map((x) => `<li>${t(x)}</li>`).join('')}</ul></div>`).join('')}</div></div></section>
<section class="mist" id="video"><div class="wrap">${head(['Watch it working', 'چلتا ہوا دیکھیں'])}${films(p.videos)}</div></section>
${guides.some((g) => g[1] === p.id) ? `<section><div class="wrap">${head(['Guides to read', 'پڑھنے کی گائیڈز'])}${guideList(p.id)}</div></section>` : ''}
${closing(['See it on your own work', 'اپنے کام پر چلتا دیکھیں'], ['Send a message, and I will show you the program with an example from your business.', 'ایک پیغام بھیجیں، میں آپ کے کاروبار کی مثال سے پروگرام دکھاؤں گا۔'], m)}`,
  });
}

// ---- software.html: the page an advertisement opens
const trades = [...products.map((p) => [p.short, p.file]), ...work.map((w) => [w[0]])];
page('software.html', { title: 'Software made for your business | TechNode, Abdul Rauf', desc: 'Bills, stock, credit, salaries and profit in one program, made around the way you already work. WhatsApp 0300-3350311.', ask: software, card: 'software', ur: ['آپ کے کاروبار کا اپنا سافٹ ویئر | ٹیکنوڈ', 'بل، اسٹاک، ادھار، تنخواہیں اور منافع، سب ایک ہی پروگرام میں۔'],
  body: `<section class="hero"><div class="wrap"><div><h1><span class="en">Close the register. <em>See the whole business on one screen.</em></span><span class="ur" lang="ur">رجسٹر بند کریں۔ <em>پورا کاروبار ایک سکرین پر دیکھیں۔</em></span></h1><p class="lead">${t(['Bills, stock, credit, salaries and profit in one program, made around the way you already work.', 'بل، اسٹاک، ادھار، تنخواہیں اور منافع، سب ایک پروگرام میں، آپ کے اپنے طریقے کے مطابق۔'])}</p><div class="btns">${waBtn(software, ['Ask for a demo', 'ڈیمو کے لیے پوچھیں'])}${btn('#tell', ['Tell me your work', 'اپنا کام بتائیں'])}</div></div>${stage('core', 'solar-deal', 'A sales screen from software made by TechNode')}</div></section>
<section class="mist"><div class="wrap">${head(['Take the parts you need', 'جو حصہ چاہیے، وہی لیں'], ['Real screens from programs already made, filled with practice data.', 'پہلے سے بنے ہوئے پروگراموں کی اصل سکرینیں، مشق کے ڈیٹا کے ساتھ۔'])}<div class="parts">${parts.map(([f, h, d]) => `<article>${img(f, h[0])}<h3>${t(h)}</h3><p>${t(d)}</p></article>`).join('')}</div></div></section>
<section class="band" id="video"><div class="wrap two"><div>${head(['Forty seconds, and you know what it does', 'چالیس سیکنڈ میں سمجھیں'], ['Abdul Rauf explains it himself, in Urdu.', 'عبدالرؤف خود بتا رہے ہیں۔'])}<div class="btns">${waBtn(software, ['Ask for a demo', 'ڈیمو کے لیے پوچھیں'])}</div></div>${film('software-promo')}</div></section>
<section><div class="wrap two"><div>${head(['Made for work like yours', 'آپ جیسے کاروبار کے لیے'], ['These have already been made. If your trade is not here, tell me how it runs.', 'یہ سب بن چکے ہیں۔ آپ کا کام اس فہرست میں نہیں تو بتائیں وہ کیسے چلتا ہے۔'])}</div><ul class="trades">${trades.map(([n, f]) => `<li>${f ? `<a href="${f}">${t(n)}</a>` : t(n)}</li>`).join('')}</ul></div></section>
<section class="band"><div class="wrap">${head(['How a job goes', 'کام کیسے ہوتا ہے'])}${flow(steps)}</div></section>
<section><div class="wrap">${head(['Already at work in these businesses', 'یہ کاروبار ہمارا سافٹ ویئر استعمال کر رہے ہیں'])}<ul class="logos">${work.map((w) => `<li>${img(w[3], w[2])}</li>`).join('')}</ul></div></section>
<section class="mist"><div class="wrap two" style="align-items:start">${head(['Before you ask', 'لوگ اکثر یہ پوچھتے ہیں'])}<div class="faq">${answers.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join('')}</div></div></section>
<section class="band" id="tell"><div class="wrap two" style="align-items:start"><div>${head(['Tell me how your work runs', 'بتائیں آپ کا کام کیسے چلتا ہے'], ['WhatsApp opens with your message written. You press send.', 'واٹس ایپ آپ کے لکھے پیغام کے ساتھ کھلے گا۔ بس سینڈ دبائیں۔'])}<div class="btns">${waBtn(software, [`WhatsApp ${site.phone}`, `واٹس ایپ ${site.phone}`])}</div></div>
<form id="ask" data-to="${site.whatsapp}"><label><span>${t(['Your name', 'آپ کا نام'])}</span><input name="name" autocomplete="name"></label>
<label><span>${t(['Your business', 'آپ کا کاروبار'])}</span><select name="what">${[['Software for a shop', 'دکان کا سافٹ ویئر'], ['Software for wholesale or distribution', 'ہول سیل یا ڈسٹری بیوشن کا سافٹ ویئر'], ['Software for a factory or mill', 'فیکٹری یا مل کا سافٹ ویئر'], ['Software for a hospital or clinic', 'ہسپتال یا کلینک کا سافٹ ویئر'], ['Software for a school', 'اسکول کا سافٹ ویئر'], ['Software for catering', 'پکوان سینٹر کا سافٹ ویئر'], ['Software for a solar business', 'سولر کے کام کا سافٹ ویئر'], ['Software for another business', 'کسی اور کاروبار کا سافٹ ویئر']].map((p) => `<option data-ur="${esc(p[1])}">${esc(p[0])}</option>`).join('')}</select></label>
<fieldset><legend>${t(['Which parts?', 'کون سے حصے چاہئیں؟'])}</legend>${parts.map(([, h]) => `<label class="tick"><input type="checkbox" name="part" value="${esc(h[0])}" data-ur="${esc(h[1])}"><span>${t(h)}</span></label>`).join('')}</fieldset>
<label><span>${t(['Anything else', 'کوئی اور بات'])}</span><textarea name="more" rows="3"></textarea></label>
<button class="btn y" type="submit">${wa}<span>${t(['Open WhatsApp', 'واٹس ایپ کھولیں'])}</span></button></form></div></section>` });

// ---- services
page('services.html', { title: 'Services | Custom software, websites, design | TechNode', desc: 'Custom Windows software, websites, mobile apps, design, promo videos and support by Abdul Rauf, Tando Adam.', ask: software,
  body: `<section class="hero flat"><div class="wrap"><div><h1>${t(['Made for the way you work', 'آپ کے کام کے مطابق'])}</h1><p class="lead">${t(['Software, websites, design and video, from one place in Tando Adam.', 'سافٹ ویئر، ویب سائٹ، ڈیزائن اور ویڈیو، ٹنڈو آدم میں ایک ہی جگہ سے۔'])}</p><div class="btns">${waBtn(software, ['Discuss your work', 'اپنا کام بتائیں'])}</div></div></div></section>
<section><div class="wrap svc">${services.map(([h, d, tags, ask]) => `<article><h3>${t(h)}</h3><p>${t(d)}</p><ul class="tags">${tags.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${waBtn(about(...ask), undefined, 'more')}</article>`).join('')}</div></section>
<section class="band"><div class="wrap">${head(['How a job goes', 'کام کیسے ہوتا ہے'])}${flow(steps)}</div></section>
<section class="mist"><div class="wrap">${head(['Other software already delivered', 'دوسرے تیار شدہ سافٹ ویئر'], ['Besides the hospital, catering and solar systems.', 'ہسپتال، پکوان اور سولر سسٹم کے علاوہ۔'])}<div class="work">${work.map(([h, d, c, l]) => `<article>${img(l, c)}<h3>${t(h)}</h3><p>${t(d)}</p><small>${c}</small></article>`).join('')}</div>
<p style="margin-top:2rem">${t(['Also made: land and property registry in Sindhi for stamp vendors, and online stores with payment.', 'اس کے علاوہ: اسٹامپ وینڈر کے لیے سندھی میں زمین اور جائیداد کی رجسٹری، اور ادائیگی والے آن لائن اسٹور۔'])}</p></div></section>
${closing(['Do you keep it in a register or in Excel?', 'کیا آپ کا حساب رجسٹر یا ایکسل میں ہے؟'], ['Send a picture of the page on WhatsApp. That is enough to start.', 'اُس صفحے کی تصویر واٹس ایپ پر بھیج دیں۔ شروع کرنے کے لیے اتنا کافی ہے۔'], software)}` });

// ---- courses
page('courses.html', { title: 'Computer courses in Tando Adam | TechNode Computer Education', desc: 'DIT, ACIT, CIT, MS Office, graphic designing, video editing, web development, Python, English language and more at TechNode, Tando Adam.', ask: admission, card: 'courses', ur: ['کمپیوٹر اور انگلش کورسز | ٹیکنوڈ، ٹنڈو آدم', `${courses.length} کورسز، عملی کام کے ساتھ۔ داخلے جاری ہیں۔`],
  body: `<section class="hero"><div class="wrap"><div><h1>${t(['Pick a key. Start learning.', 'اپنا کورس چنیں، آج ہی شروع کریں'])}</h1><p class="lead">${t([`${courses.length} courses, taught step by step with practical work. Press any course to ask about its fee and timing.`, `${courses.length} کورسز، عملی کام کے ساتھ۔ فیس اور وقت پوچھنے کے لیے کسی بھی کورس کو دبائیں۔`])}</p><div class="btns">${waBtn(admission, ['Ask about admission', 'داخلے کے لیے پوچھیں'])}</div></div>${stage('keys', 'class-1', 'Students in the TechNode lab')}</div></section>
<section class="mist"><div class="wrap">${head(['All courses', 'تمام کورسز'])}
<div class="filter" role="group" aria-label="Kind of course"><button type="button" data-kind="all" aria-pressed="true">${t(['All', 'سب'])}</button>${courseKinds.map(([k, n]) => `<button type="button" data-kind="${k}" aria-pressed="false">${t(n)}</button>`).join('')}</div>
<div class="courses">${courses.map((c) => `<article class="course" id="${c.id}" data-kind="${c.kind}"><div class="row"><span class="cap" aria-hidden="true">${esc(c.key)}</span>${c.time ? `<span class="time">${t(c.time)}</span>` : ''}</div><h3><a href="course-${c.id}.html">${t(c.name)}</a></h3><ul class="tags">${c.parts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${waBtn(courseMsg(c), ['Fee and timing on WhatsApp', 'فیس اور وقت واٹس ایپ پر'], 'more')}</article>`).join('')}</div></div></section>
<section><div class="wrap">${head(['In the classroom', 'کلاس روم میں'])}<div class="room">${img('class-1', 'Students working at computers in the TechNode lab')}${img('class-2', 'A class watching a lesson on the screen')}${img('class-3', 'Girls’ class at work in the lab')}${img('class-4', 'Students working side by side')}${img('class-5', 'Students taking notes in class')}${img('class-6', 'Evening class at the computers')}</div></div></section>
<section class="mist"><div class="wrap">${head(['Free lessons', 'مفت اسباق'])}${films(['technode-lab', 'technode-promo', 'TT_m9yx7EwY', 'JcBhdT7lBGM', 'hrOXqdNy1FU'])}</div></section>
${closing(['Not sure which course fits?', 'سمجھ نہیں آ رہا کون سا کورس لیں؟'], ['Tell me what you studied and what you want to do. I will suggest one.', 'بتائیں آپ نے کیا پڑھا ہے اور کیا کرنا چاہتے ہیں۔ مشورہ مل جائے گا۔'], admission)}` });

// ---- one page for each course, so a post about it opens on it
const lab = { base: ['class-7', 'class-2'], design: ['class-1', 'class-6'], web: ['class-2', 'class-4'], money: ['class-6', 'class-7'], lang: ['class-5', 'class-3'] };
for (const c of courses) {
  const m = courseMsg(c), near = courses.filter((o) => o.kind === c.kind && o !== c);
  page(`course-${c.id}.html`, { title: `${c.name[0]} | TechNode, Tando Adam`, desc: `${c.name[0]}${c.time ? ` (${c.time[0]})` : ''} at TechNode, Tando Adam: ${c.parts.join(', ')}.`, ask: m, card: `course-${c.id}`,
    ur: [`${c.name[1]} | ٹیکنوڈ، ٹنڈو آدم`, `${c.time ? `${c.time[1]}۔ ` : ''}عملی کام کے ساتھ۔ فیس اور وقت کے لیے یہاں دبائیں۔`],
    body: `<section class="hero flat"><div class="wrap two"><div><span class="cap big" aria-hidden="true">${esc(c.key)}</span><h1>${t(c.name)}</h1>${c.time ? `<p class="lead">${t(c.time)}</p>` : ''}<div class="btns">${waBtn(m, ['Fee and timing on WhatsApp', 'فیس اور وقت واٹس ایپ پر'])}${btn('courses.html', ['All courses', 'تمام کورسز'])}</div></div>${img(lab[c.kind][0], 'Students at work in the TechNode lab', 'class="pic" fetchpriority="high"')}</div></section>
<section><div class="wrap two"><div>${head(['What is in it', 'اس میں کیا سکھایا جاتا ہے'], ['Taught step by step, with practical work on the computer.', 'قدم بہ قدم، کمپیوٹر پر عملی کام کے ساتھ۔'])}<ul class="learn">${c.parts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>${img(lab[c.kind][1], 'A TechNode class', 'class="pic" loading="lazy"')}</div></section>
<section class="mist"><div class="wrap">${head(['Similar courses', 'ملتے جلتے کورسز'])}<ul class="keys">${near.map((o) => `<li><a href="course-${o.id}.html"><span class="cap">${esc(o.key)}</span><span>${t(o.name)}</span></a></li>`).join('')}</ul></div></section>
${closing(['Ask before you decide', 'فیصلے سے پہلے پوچھ لیں'], ['Fee, timing and the next batch, answered on WhatsApp.', 'فیس، وقت اور اگلی کلاس، سب واٹس ایپ پر پوچھیں۔'], m)}` });
}

// ---- videos
const group = (g) => Object.keys(videos).filter((k) => videos[k].g === g);
page('videos.html', { title: 'Videos | TechNode', desc: 'Introductions, software demos and free computer lessons in Urdu by Abdul Rauf.',
  body: `<section class="hero flat"><div class="wrap"><div><h1>${t(['Watch before you ask', 'پوچھنے سے پہلے دیکھ لیں'])}</h1><p class="lead">${t(['Every video is in Urdu.', 'تمام ویڈیوز اردو میں ہیں۔'])}</p></div></div></section>
<section><div class="wrap">${head(['Introductions', 'تعارف'])}${films(group('promo'))}</div></section>
<section class="mist"><div class="wrap">${head(['Software demos', 'سافٹ ویئر ڈیمو'])}${films(group('demo'))}</div></section>
<section><div class="wrap light">${head(['Lessons', 'اسباق'])}${films(group('lesson'))}<div class="btns"><a class="btn o" href="${esc(site.social[3][2])}" target="_blank" rel="noopener">${icon('youtube')}<span>${t(['Subscribe on YouTube', 'یوٹیوب پر سبسکرائب کریں'])}</span></a></div></div></section>
${closing(['Seen something close to your work?', 'اپنے کام جیسی کوئی چیز نظر آئی؟'], null, hello)}` });

// ---- guides: read here, page by page, as pictures. The files themselves are never on the site.
page('guides.html', { title: 'Software guides in Urdu | TechNode', desc: 'Step by step guides in Urdu for the Hospital Management System and the Pakwan and Catering Software. Read them free on this page.',
  body: `<section class="hero flat"><div class="wrap"><div><h1>${t(['Stuck on a screen? Read it here', 'کہیں اٹک گئے؟ یہاں پڑھ لیں'])}</h1><p class="lead">${t(['Every guide opens on your phone. Choose the job from the list, and it takes you to that page.', 'ہر گائیڈ موبائل پر کھل جاتی ہے۔ فہرست سے اپنا کام چنیں، سیدھا اسی صفحے پر پہنچ جائیں گے۔'])}</p></div></div></section>
${products.filter((p) => guides.some((g) => g[1] === p.id)).map((p, i) => `<section${i % 2 ? '' : ' class="mist"'} id="${p.id}"><div class="wrap">${head(p.name)}${guideList(p.id)}</div></section>`).join('')}
${closing(['Did not find the answer?', 'جواب نہیں ملا؟'], ['Send a picture of the screen on WhatsApp.', 'سکرین کی تصویر واٹس ایپ پر بھیج دیں۔'], hello, btn('videos.html', ['Watch the videos', 'ویڈیوز دیکھیں']))}` });
for (const [k, pid, l, n, d, v] of guides) {
  const b = book[k], p = products.find((x) => x.id === pid), m = [`Assalam o Alaikum, I am reading the guide "${n[0]}" (${p.name[0]}) and need help.`, `السلام علیکم، میں گائیڈ "${n[1]}" (${p.name[1]}) پڑھ رہا ہوں، مجھے مدد چاہیے۔`];
  page(`guide-${k}.html`, { title: `${n[0]}: ${p.name[0]} (${n[1]}) | TechNode`, desc: `${d[0]} ${b.n} pages in ${l === 'ur' ? 'Urdu' : 'English'}.`, theme: pid, ask: m,
    body: `<section class="hero flat guide-top"><div class="wrap"><div><p><a href="guides.html#${pid}">${t(['All guides', 'تمام گائیڈز'])}</a></p><h1>${t(n)}</h1><p class="lead">${t(p.name)}</p><p>${t(d)}</p><div class="btns">${v ? `<a class="btn y" href="https://www.youtube.com/watch?v=${v}" target="_blank" rel="noopener">${icon('youtube')}<span>${t(['Watch the video', 'ویڈیو دیکھیں'])}</span></a>` : ''}${waBtn(m, ['Ask about this', 'اس بارے میں پوچھیں'], v ? 'btn o' : 'btn y')}</div></div></div></section>
<section class="mist"><div class="wrap reader"><details class="toc" open><summary>${t(['Contents', 'فہرست'])}</summary><ol dir="${l === 'ur' ? 'rtl' : 'ltr'}">${b.toc.map(([at, a, u]) => `<li><a href="#p${at}"><span>${u ? `<bdi lang="en">${esc(a)}</bdi> <bdi lang="ur">${esc(u)}</bdi>` : `<bdi${l === 'ur' ? ' lang="ur"' : ' lang="en"'}>${esc(a)}</bdi>`}</span><b>${at}</b></a></li>`).join('')}</ol></details>
<div><p class="pinch">${t(['Spread two fingers on a page to enlarge it.', 'صفحہ بڑا کرنے کے لیے اس پر دو انگلیاں پھیلائیں۔'])}</p><div class="sheets" data-pages="guide-pages/${k}/" style="--w:${b.w};--h:${b.h}">${Array.from({ length: b.n }, (_, i) => `<div class="sheet" id="p${i + 1}" role="img" aria-label="Page ${i + 1} of ${b.n}"></div>`).join('')}</div></div>
<noscript><p>Please turn on JavaScript to read the pages.</p></noscript></div></section>
<div class="pager" hidden><a href="#main">${t(['Contents', 'فہرست'])}</a><span class="num"><b>1</b> / ${b.n}</span></div>
${closing(['Still stuck?', 'اب بھی مشکل ہے؟'], ['Send a picture of the screen on WhatsApp.', 'سکرین کی تصویر واٹس ایپ پر بھیج دیں۔'], m)}` });
}

// ---- about
const cv = [
  [['Teaching', 'تدریس'], ['25 years of teaching computer skills: DIT and CIT, office work, web and graphic designing, video editing, digital marketing and programming.', '25 سال سے کمپیوٹر کی تعلیم: ڈی آئی ٹی، سی آئی ٹی، آفس، ویب اور گرافک ڈیزائننگ، ویڈیو ایڈیٹنگ، ڈیجیٹل مارکیٹنگ اور پروگرامنگ۔']],
  [['Software', 'سافٹ ویئر'], ['More than 10 years of desktop software with VB.NET: point of sale, pharmacy, flour mill, school, clinic, hospital, catering, solar, and land registry in Sindhi.', '10 سال سے زیادہ عرصے سے وی بی ڈاٹ نیٹ میں سافٹ ویئر: پی او ایس، فارمیسی، آٹا چکی، اسکول، کلینک، ہسپتال، پکوان، سولر، اور سندھی میں زمین کی رجسٹری۔']],
  [['Languages', 'پروگرامنگ زبانیں'], ['VB.NET', 'VB6', 'C#', 'ASP.NET Core MVC', 'React', 'JavaScript', 'HTML', 'CSS', 'PHP', 'Python'], 1],
  [['Data and tools', 'ڈیٹا اور ٹولز'], ['SQL Server', 'MySQL', 'MongoDB', 'Entity Framework', 'LINQ', 'DevExpress', 'Bootstrap', 'WordPress'], 1],
  [['Design and video', 'ڈیزائن اور ویڈیو'], ['Photoshop', 'Illustrator', 'CorelDRAW', 'InPage', 'Canva', 'Premiere Pro', 'Camtasia', 'Filmora', 'Vyond'], 1],
  [['Education', 'تعلیم'], ['MCS (Software Technology), Al-Khair University. M.A. Economics, B.Com and B.Sc., University of Sindh, Jamshoro.', 'ایم سی ایس (سافٹ ویئر ٹیکنالوجی)، الخیر یونیورسٹی۔ ایم اے اکنامکس، بی کام اور بی ایس سی، سندھ یونیورسٹی جامشورو۔']],
  [['Certificates', 'سرٹیفکیٹ'], ['Microsoft Azure Developer. MCSE, hardware and networking. One-year computer diploma, Faith Computer Hyderabad.', 'مائیکروسافٹ ایژر ڈویلپر۔ ایم سی ایس ای، ہارڈویئر اور نیٹ ورکنگ۔ ایک سالہ کمپیوٹر ڈپلومہ، فیتھ کمپیوٹر حیدرآباد۔']],
];
page('about.html', { title: 'About Abdul Rauf | TechNode Computer Education', desc: 'Abdul Rauf, MCS: software developer and computer teacher in Tando Adam with 25 years of experience.',
  body: `<section class="hero"><div class="wrap"><div><h1>${t(['Abdul Rauf, teacher and developer', 'عبدالرؤف، استاد اور ڈویلپر'])}</h1><p class="lead">${t(['I founded TechNode Computer Education & English Language Center in Tando Adam. In the day I write software for local businesses, and I teach the same skills to students.', 'میں نے ٹنڈو آدم میں ٹیکنوڈ کمپیوٹر ایجوکیشن اینڈ انگلش لینگویج سینٹر قائم کیا۔ مقامی کاروباروں کے لیے سافٹ ویئر لکھتا ہوں، اور وہی ہنر طلبہ کو سکھاتا ہوں۔'])}</p><div class="btns">${waBtn(hello, ['Message me', 'مجھے پیغام بھیجیں'])}</div></div>${img('rauf-photo', 'Abdul Rauf', 'class="photo" fetchpriority="high"')}</div></section>
<section><div class="wrap">${head(['Experience and skills', 'تجربہ اور مہارت'])}<dl class="cv">${cv.map(([k, v, tags]) => `<dt>${t(k)}</dt><dd>${tags ? `<ul class="tags">${v.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${t(v)}</p>`}</dd>`).join('')}</dl></div></section>
<section class="mist"><div class="wrap">${head(['The institute', 'ادارہ'], ['TechNode teaches computer skills, English and school subjects in one place. Its motto: Learn today, lead tomorrow.', 'ٹیکنوڈ میں کمپیوٹر، انگریزی اور اسکول کے مضامین ایک ہی جگہ پڑھائے جاتے ہیں۔ نعرہ: آج سیکھیں، کل رہنما بنیں۔'])}<div class="room">${img('class-2', 'A class watching a lesson on the screen')}${img('class-1', 'Students working at computers')}${img('class-3', 'Girls’ class at work in the lab')}</div><div class="btns light">${btn('courses.html', ['See the courses', 'کورسز دیکھیں'])}</div></div></section>
${closing(['Work with me, or learn from me', 'مجھ سے کام کروائیں، یا سیکھیں'], null, hello)}` });

// ---- contact
const opt = (p) => `<option data-ur="${esc(p[1])}">${esc(p[0])}</option>`;
page('contact.html', { title: 'Contact | TechNode, Tando Adam', desc: `WhatsApp ${site.phone}. ${site.address[0]}.`,
  body: `<section class="hero"><div class="wrap" style="align-items:start"><div><h1>${t(['Message me on WhatsApp', 'واٹس ایپ پر پیغام بھیجیں'])}</h1><p class="lead">${t(['Fill this in and WhatsApp opens with your message written. You press send.', 'یہ خانے بھریں، واٹس ایپ آپ کے لکھے پیغام کے ساتھ کھلے گا۔ بس سینڈ دبائیں۔'])}</p>
<ul class="ways" style="margin-top:2rem"><li><a ${href(hello)}>${wa}<span class="num">${site.phone}</span></a></li><li><a href="${esc(site.channel)}" target="_blank" rel="noopener">${icon('megaphone-fill')}<span>${t(follow)}</span></a></li><li><a href="tel:+${site.whatsapp}">${icon('telephone-fill')}<span>${t(['Call', 'کال کریں'])}</span></a></li><li><a href="${esc(site.map)}" target="_blank" rel="noopener">${icon('geo-alt-fill')}<span>${t(site.address)}</span></a></li>${site.social.map(([i, n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${icon(i)}<span>${n}</span></a></li>`).join('')}</ul></div>
<form id="ask" data-to="${site.whatsapp}"><label><span>${t(['Your name', 'آپ کا نام'])}</span><input name="name" autocomplete="name"></label>
<label><span>${t(['What do you need?', 'آپ کو کیا چاہیے؟'])}</span><select name="what">${[...products.map((p) => p.name), ['Other software for my business', 'کاروبار کے لیے دوسرا سافٹ ویئر'], ['A website or app', 'ویب سائٹ یا ایپ'], ['Design or video', 'ڈیزائن یا ویڈیو'], ...courses.map((c) => [`Course: ${c.name[0]}`, `کورس: ${c.name[1]}`])].map(opt).join('')}</select></label>
<label><span>${t(['Anything else', 'کوئی اور بات'])}</span><textarea name="more" rows="4"></textarea></label>
<button class="btn y" type="submit">${wa}<span>${t(['Open WhatsApp', 'واٹس ایپ کھولیں'])}</span></button></form></div></section>` });

// ---- wa.html: the address to share; it goes straight to the chat
const shared = { ...Object.fromEntries(courses.map((c) => [`c=${c.id}`, courseMsg(c)])), ...Object.fromEntries(products.map((p) => [`p=${p.id}`, about(...p.ask)])) };
page('wa.html', { title: 'WhatsApp TechNode, Abdul Rauf', desc: 'Software for your business and computer courses in Tando Adam. Tap to chat.',
  head: `<noscript><meta http-equiv="refresh" content="0;url=${esc(link(hello[0]))}"></noscript>`,
  bare: `<main class="go">${img('seal', '', '')}<h1>${t(['Opening WhatsApp', 'واٹس ایپ کھل رہا ہے'])}</h1><p>${t(['If nothing happens, press the button.', 'اگر نہ کھلے تو بٹن دبائیں۔'])}</p>${waBtn(hello, [`WhatsApp ${site.phone}`, `واٹس ایپ ${site.phone}`])}<a href="index.html">${t(['Look at the website instead', 'ویب سائٹ دیکھیں'])}</a></main>
<script>(function(m,q,k,u){q=new URLSearchParams(location.search);k=q.get('c')?'c='+q.get('c'):'p='+q.get('p');u=document.documentElement.lang==='ur'?1:0;var t=Object.hasOwn(m,k)?m[k]:m.hi;var a=document.querySelector('.btn');a.href='https://wa.me/${site.whatsapp}?text='+encodeURIComponent(t[0]);a.dataset.waUr='https://wa.me/${site.whatsapp}?text='+encodeURIComponent(t[1]);if(!q.has('stay'))location.replace(u?a.dataset.waUr:a.href)})(${JSON.stringify({ hi: hello, ...shared }).replace(/</g, '\\u003c')})</script>` });
page('404.html', { title: 'Page not found | TechNode', desc: 'This page does not exist.', bare: `<main class="go">${img('seal', '', '')}<h1>${t(['This page does not exist', 'یہ صفحہ موجود نہیں'])}</h1><a class="btn y" href="index.html">${t(['Go to the home page', 'ہوم پیج پر جائیں'])}</a></main>` });

// ---- files
for (const d of ['js', 'css', 'fonts']) mkdirSync(`docs/${d}`, { recursive: true });
const F = 'node_modules/@fontsource-variable/';
copyFileSync(F + 'archivo/files/archivo-latin-wdth-normal.woff2', 'docs/fonts/archivo.woff2');
copyFileSync(F + 'noto-nastaliq-urdu/files/noto-nastaliq-urdu-arabic-wght-normal.woff2', 'docs/fonts/nastaliq.woff2');
await build({ entryPoints: ['src/scene.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', outfile: 'docs/js/scene.js', legalComments: 'none' });
writeFileSync('docs/js/app.js', (await transform(readFileSync('src/app.js', 'utf8'), { minify: true, target: 'es2022' })).code);
writeFileSync('docs/css/style.css', (await transform(readFileSync('src/style.css', 'utf8'), { loader: 'css', minify: true })).code);
writeFileSync('docs/.nojekyll', '');
writeFileSync('docs/googlea801445ab437ef85.html', 'google-site-verification: googlea801445ab437ef85.html'); // Google Search Console: never remove
writeFileSync('docs/robots.txt', `User-agent: *\nAllow: /\nDisallow: /guide-pages/\nSitemap: ${site.url}sitemap.xml\n`);
writeFileSync('docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...pages, ...courses.map((c) => [`course-${c.id}.html`]), ...guides.map(([k]) => [`guide-${k}.html`])].map(([f]) => `<url><loc>${site.url}${f === 'index.html' ? '' : f}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join('')}</urlset>\n`);
// llms.txt: a plain summary that AI assistants can read
const facts = [
  '# TechNode: software and computer courses by Abdul Rauf, Tando Adam, Pakistan', '',
  `> ${site.address[0]}. WhatsApp ${site.phone}. Abdul Rauf (MCS) has 25 years of experience. He makes Windows business software, websites and apps, and teaches computer courses in the classroom and online. Every page is in English and Urdu (add ?lang=ur).`, '',
  '## Software', ...products.map((p) => `- [${p.name[0]} (${p.name[1]})](${site.url}${p.file}): ${p.line[0]}`), `- [Software made for your business](${site.url}software.html): billing, stock, credit, salaries and profit in one program`, '',
  '## Services', ...services.map(([n, d]) => `- [${n[0]} (${n[1]})](${site.url}services.html): ${d[0]}`), '',
  '## Courses', ...courses.map((c) => `- [${c.name[0]} (${c.name[1]})](${site.url}course-${c.id}.html): ${c.parts.join(', ')}`), '',
  '## Guides', ...guides.map(([k, p, l, n, d]) => `- [${products.find((x) => x.id === p).short[0]}: ${n[0]} (${n[1]})](${site.url}guide-${k}.html): ${d[0]} ${book[k].n} pages in ${l === 'ur' ? 'Urdu' : 'English'}.`), '',
  '## More', `- [Videos](${site.url}videos.html)`, `- [About Abdul Rauf](${site.url}about.html)`, `- [Contact](${site.url}contact.html)`, ...site.social.map(([, n, u]) => `- [${n}](${u.split('?')[0]})`), ''];
writeFileSync('docs/llms.txt', facts.join('\n'));
console.log(`built ${pages.length + 2 + courses.length + guides.length} pages, ${courses.length} courses`);
