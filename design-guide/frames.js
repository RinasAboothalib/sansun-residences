// Cuts img/film.mp4 into the image sequence the hero scrubs. Serve this folder on :5178, then: node frames.js
const fs = require('fs'), browser = require('./cdp');
const N = 96; // keep in step with FRAMES in website.html

browser(async ({ run, open }) => {
  fs.mkdirSync('img/frames', { recursive: true });
  await open('http://127.0.0.1:5178/website.html');
  await run(`(async()=>{window.v=document.createElement('video');v.muted=true;
    v.src=URL.createObjectURL(await (await fetch('img/film.mp4')).blob());await new Promise(r=>v.onloadeddata=r);
    window.c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;})()`);
  for (let i = 0; i < N; i++) {
    const url = await run(`(async()=>{await new Promise(r=>{v.onseeked=r;v.currentTime=(v.duration-.05)*${i}/${N - 1}+.001});
      c.getContext('2d').drawImage(v,0,0);return c.toDataURL('image/webp',.78)})()`);
    fs.writeFileSync(`img/frames/f${String(i).padStart(3, '0')}.webp`, Buffer.from(url.split(',')[1], 'base64'));
  }
  console.log(N + ' frames written');
}).catch(e => { console.error(e.message); process.exit(1); });
