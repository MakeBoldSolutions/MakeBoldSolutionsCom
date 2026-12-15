// Renders the intro videos to .mp4, one frame at a time, with no audio.
//
// Needs ffmpeg and Google Chrome, plus four packages the website itself does
// not use. Install them in any empty folder and run this script from there:
//
//   npm install puppeteer-core esbuild react@18.3.1 react-dom@18.3.1
//   node <path to repo>/attached_assets/animation/render.mjs home
//   node <path to repo>/attached_assets/animation/render.mjs intro
//
// Add times in seconds to save still images in the current folder instead:
//   node .../render.mjs home 5 12 56
//
// Then run `npm run build` in the repo to copy the videos into docs/.
// Set CHROME_PATH if Chrome is not in the default Windows location.

import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const need = createRequire(join(process.cwd(), 'render-deps.js'));
const esbuild = need('esbuild');
const puppeteer = need('puppeteer-core').default ?? need('puppeteer-core');

const VIDEOS = {
  home: { component: 'MBSHomeVideo', out: join(here, '..', 'Home Intro Video.mp4') },
  intro: { component: 'MBSIntroVideo', out: join(here, 'Make Bold Intro.mp4') },
};
const FPS = 30;
const WORKERS = 8;

const [name, ...stills] = process.argv.slice(2);
const video = VIDEOS[name];
if (!video) {
  console.error(`Usage: node render.mjs <${Object.keys(VIDEOS).join('|')}> [seconds ...]`);
  process.exit(1);
}

const jsx = file => esbuild.transformSync(readFileSync(join(here, file), 'utf8'), { loader: 'jsx' }).code;
const font = (family, weight, file) =>
  `@font-face{font-family:"${family}";font-weight:${weight};src:url(data:font/ttf;base64,${readFileSync(join(here, 'fonts', file)).toString('base64')})}`;
const css = [
  font('Be Vietnam Pro', 500, 'BeVietnamPro-Medium.ttf'),
  font('Be Vietnam Pro', 600, 'BeVietnamPro-SemiBold.ttf'),
  font('Be Vietnam Pro', 700, 'BeVietnamPro-Bold.ttf'),
  font('Be Vietnam Pro', 800, 'BeVietnamPro-ExtraBold.ttf'),
  font('Inter Tight', '100 900', 'InterTight-VariableFont_wght.ttf'),
  'body{margin:0}',
].join('\n');

// Swaps the on-screen player for a bare stage whose time this script controls.
const bareStage = `
  Stage = window.Stage = function ({ width, height, duration, background, children }) {
    const [time, setTime] = React.useState(0);
    window.seek = t => ReactDOM.flushSync(() => setTime(t));
    window.videoDuration = duration;
    return React.createElement('div', { style: { width, height, background, position: 'relative', overflow: 'hidden' } },
      React.createElement(TimelineContext.Provider, { value: { time, duration, playing: false } }, children));
  };`;

const browsers = [];

// Each page gets its own browser: Chrome stops drawing tabs that are not in front.
async function openPage() {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
  });
  browsers.push(browser);
  const [page] = await browser.pages();
  page.on('pageerror', err => { console.error(err); process.exit(1); });
  await page.setViewport({ width: 1920, height: 1080 });
  await page.setContent('<!DOCTYPE html><div id="root"></div>');
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ path: join(dirname(need.resolve('react/package.json')), 'umd/react.production.min.js') });
  await page.addScriptTag({ path: join(dirname(need.resolve('react-dom/package.json')), 'umd/react-dom.production.min.js') });
  await page.addScriptTag({ content: jsx('animations.jsx') });
  await page.addScriptTag({ content: bareStage });
  await page.addScriptTag({ content: jsx('home-intro.jsx') });
  await page.evaluate(async component => {
    await Promise.all([...document.fonts].map(f => f.load()));
    ReactDOM.flushSync(() => ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(window[component])));
  }, video.component);
  return page;
}

async function shoot(page, time, options = {}) {
  await page.evaluate(t => window.seek(t), time);
  return page.screenshot({ type: 'png', optimizeForSpeed: true, ...options });
}

if (stills.length) {
  const page = await openPage();
  for (const t of stills) await shoot(page, Number(t), { path: `${name}-${t}.png` });
} else {
  const pages = [];
  for (let i = 0; i < WORKERS; i++) pages.push(await openPage());
  const total = Math.round(await pages[0].evaluate(() => window.videoDuration) * FPS);
  const ffmpeg = spawn('ffmpeg', [
    '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'png', '-r', String(FPS), '-i', '-',
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', video.out,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const finished = once(ffmpeg, 'close');
  for (let f = 0; f < total; f += WORKERS) {
    const batch = pages.slice(0, total - f).map((page, i) => shoot(page, (f + i) / FPS));
    for (const png of await Promise.all(batch)) {
      if (!ffmpeg.stdin.write(png)) await once(ffmpeg.stdin, 'drain');
    }
    if (f % 300 === 0) console.log(`${f}/${total} frames`);
  }
  ffmpeg.stdin.end();
  const [code] = await finished;
  if (code !== 0) process.exit(code);
  console.log(`Saved ${video.out}`);
}
await Promise.all(browsers.map(b => b.close()));
