// Headless Edge/Chrome over the DevTools protocol, no dependencies.
const fs = require('fs'), os = require('os'), path = require('path');
const { spawn } = require('child_process');
const EXE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(fs.existsSync);
const sleep = ms => new Promise(r => setTimeout(r, ms));

module.exports = async function browser(work) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'guide-'));
  const proc = spawn(EXE, ['--headless=new', '--remote-debugging-port=9333', `--user-data-dir=${profile}`, '--hide-scrollbars', 'about:blank']);
  try {
    let target;
    for (let i = 0; i < 50 && !target; i++) { await sleep(200); target = await fetch('http://127.0.0.1:9333/json').then(r => r.json()).then(l => l.find(t => t.type === 'page')).catch(() => null); }
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);
    let id = 0; const waiting = {};
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { waiting[m.id](m); delete waiting[m.id]; } };
    const cdp = (method, params = {}) => new Promise((ok, no) => {
      const timer = setTimeout(() => no(new Error(method + ' timed out')), 60000); // fail loudly instead of hanging
      waiting[++id] = m => { clearTimeout(timer); m.error ? no(new Error(method + ': ' + m.error.message)) : ok(m.result); };
      ws.send(JSON.stringify({ id, method, params }));
    });
    const run = x => cdp('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true })
      .then(r => { if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' in ' + x.slice(0, 80)); return r.result.value; });
    const open = async u => { await cdp('Page.navigate', { url: u }); await sleep(2500); };
    await work({ cdp, run, open, sleep });
    ws.close();
  } finally { proc.kill(); }
};
module.exports.EXE = EXE;
