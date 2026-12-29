// Builds the design guide: website screenshots -> index.html (slides) -> PDF.
// Run from this folder with the site served on :5178 ->  node build.js
const fs = require('fs'), os = require('os'), path = require('path');
const browser = require('./cdp');
const BASE = 'http://127.0.0.1:5178/', PDF = 'Sansun-Design-Guide.pdf';
/* ---------- slides ---------- */
const slides = [];
let part = 'Sansun design guide';
const add = (body, cls = '', foot = true) => slides.push({ body, cls, foot: foot && part });
const head = (t, note = '') => `<div class="head"><h2>${t}</h2>${note && `<p>${note}</p>`}</div>`;
const table = (cols, rows) => `<table><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cols = (items, cls = '') => `<div class="cols ${cls}" style="--n:${items.length}">${items.map(([big, h, p]) =>
  `<div>${big ? `<b class="big">${big}</b>` : ''}<h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`;
const chapters = [];
const divider = (word, line, img) => {
  part = word; chapters.push([word, line, slides.length + 1]);
  add(`<h1>${word.toLowerCase()}</h1><p class="lead">${line}</p>`, `mist" style="--bg:url(img/blur-p03-0.jpg)`, false);
};
const screen = (title, shot, rows) => add(`<h2 class="side">${title}</h2>
  <dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
  <img class="shot" src="shots/${shot}.jpg" alt="${title} screenshot">`, 'screen');

// cover
add(`<h1><em>s</em>ansun</h1><p class="bl">Online brochure<br>design guide</p><p class="br">The Sansun Residences<br>Tangalle, Sri Lanka</p>`, 'cover', false);
const contentsAt = slides.length; add('');
add(`${head('The goal')}<p class="statement">A private online brochure for The Sansun Residences: shown by hand to people who were introduced, walked through by scrolling, and ended with a request for an introduction.</p>
${cols([['', 'Be a brochure', 'One long page that turns like a printed book, with large images and very few words.'],
  ['', 'Be felt', 'Scrolling plays the arrival: beach, building, living room. Then the details.'],
  ['', 'Be handed on', 'One invitation at the end, at the foot of the page.']], 'low')}`);
add(`${head('What is included')}${table(['Item', 'What you get', 'Why'], [
  ['Online brochure', 'One long page, desktop and phone', 'One story reads better than many thin pages'],
  ['Scroll film', 'Your video, played by scrolling', 'The reader sets the pace'],
  ['Floor plans', 'Five residences with sizes and room views', 'Buyers compare layout and area first'],
  ['Amenities and location', 'Every facility and figure from the brochure', 'Proof behind the mood'],
  ['Developer', 'Katana record and four past projects', 'Trust for an off-plan purchase'],
  ['Brand wording', 'Name, headlines and the way the page speaks', 'One voice, quiet and exact'],
  ['Design system', 'Colour, type, components, motion', 'Later pages stay consistent']])}`);

divider('Brand', 'A private address, not a public resort. The brochure speaks the way the building behaves.', 'p04-0.jpg');
add(`${head('Positioning', 'The project promises privacy and does not advertise. The brochure is the one thing that gets passed on, so it must be good enough to hand over.')}
${cols([['', 'Privacy', 'Private lifts, no public lobby, no signage.'], ['', 'Space', 'Homes of 380–598 sqm, gardens up to 273 sqm.'], ['', 'Unscripted care', 'Butler service that anticipates, never performs.'], ['', 'Two horizons', 'East homes face sunrise; west homes face sunset.']], 'low')}`);
const MARK = `<svg viewBox="6 6 94 66" fill="currentColor"><path d="M14 38A28 28 0 0 1 70 38Z"/><path d="M56 45h34M52 52h42M58 59h30M64 66h18" stroke="currentColor" stroke-width="4" fill="none"/></svg>`;
add(`${head('The mark', 'Two half-suns on one horizon: the day, held whole.')}<div class="logo">${MARK}<span>SANSUN</span><small>THE RESIDENCES · TANGALLE</small></div>
${cols([['', 'Setting sun', 'Above the line, the sun going down in the west.'], ['', 'Rising sun', 'Below it, drawn in bands like the floor plates of the tower.'], ['', 'One horizon', 'Both are held on a single line, as the two sets of homes are.']], 'low')}`);
add(`${head('The name', 'Written one way everywhere.')}${table(['Rule', 'Why'], [
  ['The Sansun Residences', 'Residency means a period of stay. Residences is the right word for homes.'],
  ['“The” in running text only', 'The mark reads SANSUN; the full name is used in sentences and legal text.'],
  ['Retire “Sanctuary”', 'It appears twice in the printed brochure and competes with the name.'],
  ['Sansun, a sun said twice', 'Two syllables for two horizons. The origin of the word is still to be confirmed.']])}`);
add(`${head('How it speaks', 'The old brochure wording, and what the page says now.')}${table(['Before', 'Now'], [
  ['Invest in paradise', 'By introduction'],
  ['Request a private viewing', 'Request an introduction'],
  ['Sri Lanka’s first boutique luxury private retreat', 'A private address, not a public resort'],
  ['A sanctuary from ground to sky', 'A private world, from ground to sky'],
  ['Quiet luxury comes as standard', 'Care arrives without being asked'],
  ['Live on the horizon', 'Thirty homes. One horizon.'],
  ['Targeted completion: July 2026', 'Removed until the date is confirmed']])}`);
add(`${head('Voice', 'Written like a private letter, not a sales flyer.')}${table(['We say', 'We never say'], [
  ['Introduction, invitation, by appointment', 'Book now, limited offer, invest today'],
  ['Thirty homes', 'Luxury, world-class, ultimate'],
  ['Exact figures, set small', 'Gold bars and price banners'],
  ['One idea per screen', 'Lists of features']])}`);

divider('Designed', 'Quiet luxury. Large images, a fine serif, very few words.', 'p11-1.jpg');
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return ((x + .05) / (y + .05)).toFixed(1) + ' to 1'; };
add(`${head('Three colours')}<div class="swatches">${[
  ['Night', '#1C1916', '#F2EDE4', 'The one ground, over a blurred lagoon aerial'], ['Shell', '#F2EDE4', '#1C1916', 'Text, lines and selected buttons'],
  ['Gold', '#D4AC3F', '#1C1916', 'Figures and accents, from the brochure']]
  .map(([n, bg, fg, use]) => `<div style="background:${bg};color:${fg}"><h3>${n}</h3><span>${bg}</span><p>${use}</p></div>`).join('')}</div>
${table(['Pair', 'Contrast', 'Passes 4.5 for text'], [['Shell on night', '#F2EDE4', '#1C1916'], ['Gold on night', '#D4AC3F', '#1C1916']]
  .map(([n, a, b]) => [n, ratio(a, b), parseFloat(ratio(a, b)) >= 4.5 ? 'Yes' : 'No']))}`);
add(`${head('Two typefaces')}<div class="two type"><div><b><em>A</em>a</b><h3>Instrument Serif</h3><p>Names, headings and figures. Narrow and high in contrast. Italic only on the first letter of a headline.</p></div>
<div><b class="sans">Aa</b><h3>Inter</h3><p>Everything else: body text, labels, buttons and tables.</p></div></div>
${table(['', ''], [['Headline', 'Up to 176 px on desktop, scales down on phones'], ['Body', '16 px, light weight'], ['Label', '11 px, uppercase, widely spaced']])}`);
add(`${head('One coastal look', 'All images come from your brochure. Sea blue and palm green supply the colour, so the interface adds none.')}
<div class="grid">${['p04-0', 'p06-0', 'p10-1', 'p10-0', 'p10-2', 'p11-1', 'p11-0', 'p08-0'].map(n => `<img src="img/${n}.jpg" alt="Brochure render">`).join('')}</div>`);
add(`${head('The thinking', 'The brochure sells privacy, space and scarcity. The design behaves like a private invitation.')}${table(['Choice', 'Why'], [
  ['Scroll plays the film', 'It feels like arriving, not like watching an advert'],
  ['Very large next to very small type', 'Order without boxes or bold weights'],
  ['Wide margins, one idea per screen', 'Crowding would contradict the promise of seclusion'],
  ['One warm ground throughout', 'Calm, and the landscape never leaves the page'],
  ['A blurred lagoon aerial behind it', 'Depth, with no flat blocks of colour'],
  ['One action', 'An introduction, not a shop']])}`);

divider('Built', 'One page. Every section has one job.', 'p06-0.jpg');
add(`${head('Page map', 'No menu. The page is read from top to bottom, like a book.')}<div class="map"><h3>The Sansun Residences</h3><div>${[
  ['Arrive', 'Scroll film', 'Amenity statement'], ['Vision', 'Philosophy', 'Four figures'], ['Location', 'Ocean and river', 'Water, nature, arrival'], ['Amenities', 'Arrival and pool', 'Gym and yoga', 'Roof'], ['Residences', 'Five plans', 'Room views'], ['Invitation', 'Developer', 'Private viewing']]
  .map(([h, ...l]) => `<div><h3>${h}</h3><p>${l.join('<br>')}</p></div>`).join('')}</div></div>`);
screen('The hero', 'hero', [['What', 'The mark and name on the centre axis, over the tower'], ['Grid', 'Headline bottom-left, a small arrow at the bottom centre'], ['Why so little', 'Swiss restraint: the architecture speaks first']]);
screen('The flight in', 'film', [['What', '96 frames scrubbed by scroll, eased so they glide'], ['Details', 'Headline, then figures, arrive line by line'], ['Reduced motion', 'A still image and normal scrolling']]);
screen('The statement', 'statement', [['What', 'Every amenity in one large sentence'], ['Why', 'The full offer in one read'], ['Behind', 'The same blurred lagoon']]);
screen('The vision', 'vision', [['What', 'Positioning beside one image'], ['Why', 'Answers what this place is'], ['Next', 'Four figures show its scale']]);
screen('Location', 'location', [['What', 'Three numbered rows: water, nature, arrival'], ['Why a list', 'Faster to scan than a paragraph']]);
screen('A pause', 'standard', [['What', 'A full-width pool view with the line set bottom-left'], ['Why', 'A rest between facts']]);
screen('Amenities', 'amenities', [['What', 'Six offset cards'], ['Why offset', 'The eye moves down the page instead of scanning a grid']]);
screen('Floor plans', 'plans', [['What', 'Five residences as light linework'], ['Cards', 'Living, bedroom and balcony views'], ['Sizes', 'Set large, because buyers compare them']]);
screen('Developer', 'developer', [['What', 'Record and four past projects'], ['Why here', 'Trust, just before the invitation']]);
screen('The footer', 'enquire', [['What', 'Mark, name, one line and the facts'], ['Why', 'The page ends like the back of a printed brochure']]);
add(`${head('Why each section is there')}${table(['Section', 'Question it answers', 'What happens next'], [
  ['Hero', 'Where am I?', 'Scroll'], ['Statement', 'What is included?', 'Interest'], ['Vision', 'Why is it different?', 'Trust'], ['Location', 'Where is it?', 'Picture the visit'],
  ['Amenities', 'What will I use?', 'Desire'], ['Floor plans', 'Which home suits me?', 'Choose'], ['Developer', 'Can they deliver?', 'Trust'], ['Invitation', 'How do I see it?', 'Ask for an introduction']])}`);
add(`${head('On a phone', 'Its own layout: one column, plans swipe sideways.')}<div class="phones">${[['hero', 'Hero'], ['vision', 'Vision'], ['amenities', 'Amenities'], ['plans', 'Floor plans']]
  .map(([n, l]) => `<figure><img src="shots/m-${n}.jpg" alt="${l} on a phone"><figcaption>${l}</figcaption></figure>`).join('')}</div>`);

divider('Delivered', 'What happens between yes and live.', 'p10-2.jpg');
add(`${head('How the work runs', 'Dates are agreed once content and scope are confirmed.')}
${cols([['1', 'Confirm', 'Facts, contacts, domain'], ['2', 'Design', 'Final changes to these screens'], ['3', 'Build', 'Page, form, analytics'], ['4', 'Fill', 'Final copy and larger media'], ['5', 'Test', 'Devices, speed, enquiries'], ['6', 'Launch', 'Publish and hand over']], 'low')}`);
add(`${head('Testing and handover')}${table(['Check', 'What we test'], [['Devices', 'Phone, tablet, laptop and wide screen'], ['Browsers', 'Chrome, Safari, Edge and Firefox'], ['Film', 'Smooth scrolling on real phones'], ['Introductions', 'Every request arrives in your inbox'], ['Access', 'Keyboard use, contrast, image descriptions'], ['Speed', 'Opens quickly on a phone connection'], ['Handover', 'Logins, a short guide and a walkthrough']])}`);
add(`${head('In and out', 'A proposed scope, for you to confirm.')}<div class="two"><div><h3>Included</h3>${table([''], ['Design and build of the page', 'Scroll film and floor plans', 'Introduction request form', 'Brand wording', 'Testing and handover'].map(x => [x]))}</div>
<div><h3>Not included</h3>${table([''], ['Booking or payment', 'Photography or new video', 'Paid advertising', 'Domain and hosting fees', 'Ongoing updates, unless agreed'].map(x => [x]))}</div></div>`);
add(`${head('Please confirm')}${table(['We need', 'Why'], [
  ['Completion date', 'The brochure says July 2026, which has passed'], ['Origin of “Sansun”', 'The story behind the name, if there is one'],
  ['Residence sizes', 'The page 14 chart does not match the floor plans'], ['Contact details', 'None are given, so the button has no address'],
  ['A longer video', '4 seconds at 720p gives only 96 frames'], ['Image rights', 'Renders and developer photos'], ['Damaged pages', 'Page 2 and part of page 15 show only grey noise']])}`);
part = ''; add(`<h1><em>s</em>ansun</h1><p class="lead">Approve the direction, confirm the facts,<br>and we start building.</p>`, 'mist end" style="--bg:url(img/blur-p03-0.jpg)', false);

slides[contentsAt] = { foot: 'Sansun design guide', cls: '', body: `${head('Contents')}<div class="toc">${chapters.map(([w, l, n]) => `<a href="#s${n}"><h2>${w}</h2><p>${l}</p><span>${n}</span></a>`).join('')}</div>` };

const CSS = `.logo{display:grid;justify-items:center;gap:14px;margin:30px 0 70px}.logo svg{width:150px}.logo span{font:400 64px 'Instrument Serif',serif;letter-spacing:.24em;margin-right:-.24em}.logo small{font:500 12px Inter;letter-spacing:.4em}
@page{size:1440px 900px;margin:0}
*{box-sizing:border-box;margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{background:#555;font:300 18px/1.6 Inter,Arial,sans-serif;color:#F2EDE4}
section{position:relative;isolation:isolate;width:1440px;height:900px;padding:64px;background:url(img/blur-p03-0.jpg) center/cover;overflow:hidden;break-after:page}
@media screen{section{margin:0 auto 24px;zoom:var(--z,1)}}
h1,h2,h3,b,.lead,.statement,.mid{font-family:'Instrument Serif',Georgia,serif;font-weight:400}
h1{font-size:300px;line-height:.9}h2{font-size:76px;line-height:1}h3{font-size:30px;line-height:1.15;margin-bottom:8px}a{color:inherit;text-decoration:none}
.head{display:flex;justify-content:space-between;align-items:flex-start;gap:60px;margin-bottom:44px}.head p{max-width:470px}
.foot{position:absolute;left:64px;right:64px;bottom:28px;display:flex;justify-content:space-between;font-size:13px}
table{width:100%;border-collapse:collapse}th{font-size:13px;font-weight:400}th,td{text-align:left;vertical-align:top;padding:15px 20px 15px 0;border-bottom:1px solid #F2EDE440}
td:first-child{font-weight:500}
.cols{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:24px}.cols>div{border-top:1px solid #F2EDE440;padding-top:18px}
.cols.low{position:absolute;left:64px;right:64px;bottom:90px}
.big{display:block;font-size:150px;line-height:1.05;color:#D4AC3F}
.statement{font-size:54px;line-height:1.2;max-width:1100px}.mid{font-size:34px;margin-bottom:24px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:20px 48px}.qa>div{border-top:1px solid #F2EDE440;padding:22px 0}
.cover,.mist{color:#F2EDE4}
.mist{background:var(--bg) center/cover}
.cover{background:linear-gradient(#0003,transparent 50%,#000b),url(img/p03-0.jpg) center/cover}
.cover h1{font-size:330px;text-align:center}.bl,.br{position:absolute;bottom:56px;font:32px/1.3 'Instrument Serif',serif}.bl{left:64px}.br{right:64px;text-align:right}
.lead{position:absolute;left:64px;bottom:64px;font-size:36px;line-height:1.3;max-width:800px}
.end h1{text-align:center;margin-top:210px}
.toc a{display:grid;grid-template-columns:560px 1fr 40px;gap:24px;align-items:center;border-top:1px solid #F2EDE440;padding:30px 0}.toc h2{font-size:96px;color:#D4AC3F}
.side{max-width:330px}
dl{position:absolute;left:64px;bottom:90px;width:340px}dl div{border-top:1px solid #F2EDE440;padding:14px 0}dt{font-size:13px}dd{font-size:18px}
.shot{position:absolute;right:64px;top:146px;width:930px;height:581px;object-fit:cover;border:1px solid #F2EDE433}
.swatches{display:grid;grid-template-columns:repeat(3,1fr);margin:0 -64px 24px}.swatches>div{height:360px;padding:40px 48px;display:flex;flex-direction:column}.swatches h3{font-size:52px;margin:0}.swatches p{margin-top:auto}
.type b{display:block;font-size:220px;line-height:1;color:#D4AC3F}.type .sans{font-family:Inter;color:#F2EDE4}.type{margin-bottom:28px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.grid img{width:100%;height:290px;object-fit:cover}
.map>h3{background:#F2EDE4;color:#1C1916;padding:24px 28px;margin:0;font-size:44px}.map>div{display:grid;grid-template-columns:repeat(6,1fr)}
.map>div>div{border:1px solid #F2EDE440;border-top:0;padding:24px 20px;height:420px}
.phones{display:flex;justify-content:space-between}.phones img{width:280px;height:606px;object-fit:cover;border:1px solid #F2EDE433}`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>The Sansun Residences — Online Brochure Design Guide</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500&display=swap">
<style>${CSS}</style></head><body>
${slides.map((s, i) => `<section id="s${i + 1}" class="${s.cls}">${s.body}${s.foot ? `<div class="foot"><span>${s.foot}</span><span>${i + 1}</span></div>` : ''}</section>`).join('\n')}
<script>const fit=()=>document.documentElement.style.setProperty('--z',Math.min(1,innerWidth/1460));addEventListener('resize',fit);fit()</script>
</body></html>`;

/* ---------- screenshots and PDF ---------- */
browser(async ({ cdp, run, open, sleep }) => {
    const save = async name => fs.writeFileSync(`shots/${name}.jpg`, Buffer.from((await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 85 })).data, 'base64'));
    const size = (w, h, mobile) => cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
    fs.mkdirSync('shots', { recursive: true });

    const at = sel => `document.querySelector('${sel}').scrollIntoView({behavior:'instant'})`;
    const film = p => `scrollTo({top:(document.getElementById('film').offsetHeight-innerHeight)*${p},behavior:'instant'})`;
    const shots = { hero: film(0), film: film(.92), statement: at('.amen'), vision: at('#vision .split'), location: at('.rows') + ';scrollBy(0,-260)', standard: at('.standard'),
      amenities: at('.cards') + ';scrollBy(0,-240)', plans: at('#residences .tabs') + ';scrollBy(0,-220)', developer: at('.dev') + ';scrollBy(0,-330)', enquire: at('#enquire') };
    for (const [prefix, w, h, mobile] of [['', 1440, 900, false], ['m-', 390, 844, true]]) {
      await size(w, h, mobile); await open(BASE + 'website.html');
      await run(`document.head.insertAdjacentHTML('beforeend','<style>.reveal{animation:none!important}</style>');document.querySelectorAll('img').forEach(i=>i.loading='eager');document.fonts.ready.then(()=>1)`);
      await sleep(1500);
      for (const [name, js] of Object.entries(shots)) { await run(js); await sleep(2200); await save(prefix + name); }
    }

    fs.writeFileSync('index.html', html);
    await size(1440, 900, false); await open(BASE + 'index.html');
    await run(`Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]).then(()=>1)`);
    const problems = await run(`[...document.querySelectorAll('section')].filter(s=>[...s.querySelectorAll('table,.statement,.two,.cols,.phones,.map,.grid,.toc')].some(e=>e.offsetTop+e.offsetHeight>870)).map(s=>s.id)`);
    console.log(`${slides.length} slides. Overflowing slides: ${problems.join(', ') || 'none'}`);
}).then(() => {
  // Edge's own print switch; Page.printToPDF stalls on this many image-heavy pages
  require('child_process').execFileSync(browser.EXE, ['--headless=new', `--user-data-dir=${fs.mkdtempSync(require('os').tmpdir() + '/pdf-')}`,
    '--no-pdf-header-footer', '--virtual-time-budget=20000', `--print-to-pdf=${__dirname}/${PDF}`, BASE + 'index.html'], { stdio: 'ignore', timeout: 120000 });
  console.log(PDF + ' written');
}).catch(e => { console.error(e.message); process.exit(1); });
