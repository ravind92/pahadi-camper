// Opens the real game in a browser, starts a trip and makes sure nothing is missing or broken.
import { chromium } from 'playwright';
import { serve } from './server.mjs';
const URL_ = (await serve()).url;
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 480, height: 270 } });
const bad = [];
p.on('pageerror', e => bad.push('error: ' + e.message));
p.on('response', r => r.status() >= 400 && bad.push(r.status() + ' ' + r.url()));
try {
  p.setDefaultTimeout(300000);
  await p.goto(URL_);
  await p.waitForFunction(() => { const l = document.querySelector('#ld'); return !l || l.hidden || getComputedStyle(l).opacity === '0'; });
  const tap = s => p.evaluate(s => document.querySelector(s).click(), s);
  await tap('#tg'); await tap('[data-v="en"]'); await tap('[data-a="b"]'); await tap('#st'); await tap('[data-k="river"]'); await tap('#go');
  await p.waitForFunction(() => /Get in the 4x4/.test(document.querySelector('#todo').textContent));
} catch (e) { bad.push(String(e.message)); }
await b.close();
console.log(bad.length ? 'FAIL\n' + bad.join('\n') : 'PASS: the game opens and a trip starts');
process.exit(bad.length ? 1 : 0);
