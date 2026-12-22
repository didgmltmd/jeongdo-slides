// 실제 Chrome으로 모든 장·동작을 넘겨 보는 점검. 화면 캡처 없이 DOM으로 위치·글자·오류만 잰다.
// 사용: npm run build && npm run check   (빠르게: npm run check -- --vp 0 과 --vp 1 을 나란히)
//
// 문제(하나라도 있으면 실패)
//  - 안전 여백(판 가장자리 2rem) 밖으로 나간 글자·그림: 프로젝터가 가장자리를 잘라도 보이게
//  - 머리글·단계 띠·쪽 번호와 겹친 본문(글자 · 그림 · 바탕색 있는 상자)
//  - 상자에 잘린 글자(줄임표, 줄 수 제한, 높이 넘침)
//  - 자기를 담은 카드 밖으로 삐져나온 글자
//  - 강조 표기(*)가 글자로 새어 나온 곳
//  - 1.2rem보다 작은 글자 중 일부러 작게 둔 표시(data-fine-print)가 없는 것, 그리고 1rem보다 작은 글자
//  - 못 불러온 그림, 브라우저 오류, 실패한 요청
//  - 발표자 창: 다른 위치로 열어도 청중 화면 위치를 따르는지, 같이 넘어가는지, B로 화면을 가리는지
// 참고(사람이 보고 판단)
//  - 서로 겹친 글자·그림. 일부러 겹친 것은 data-overlay 안에 둔다

import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// --vp 0 / --vp 1: 한 크기만 잰다(두 개를 나란히 돌려 시간을 줄일 때)
const only = process.argv.includes('--vp') ? Number(process.argv[process.argv.indexOf('--vp') + 1]) : null;
const PORT = 4179 + (only ?? 0);
const BASE = `http://127.0.0.1:${PORT}/`;
const VIEWPORTS = [
  { name: '1920×1080', width: 1920, height: 1080 },
  { name: '1280×800', width: 1280, height: 800 },
].filter((_, i) => only === null || i === only);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Windows에서 localhost가 IPv6(::1)로만 붙는 일이 있어 주소를 못 박는다
const preview = spawn(process.execPath, [join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort', '--bypass-lock'], {
  cwd: root,
  stdio: 'ignore',
});

const problems = new Map(); // 같은 내용은 한 번만 적는다
const notes = new Map();
const errors = [];
let browser;

const problem = (key, msg) => problems.set(key, msg);
const ok = (msg) => console.log(`  ✓ ${msg}`);

async function waitServer() {
  for (let i = 0; i < 150; i++) {
    try {
      if ((await fetch(BASE)).ok) return;
    } catch {
      /* 아직 */
    }
    await sleep(100);
  }
  throw new Error('미리보기 서버가 켜지지 않았어요');
}

function watch(page, who) {
  page.on('pageerror', (e) => errors.push(`${who}: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    // 실패한 요청은 아래 response에서 주소와 함께 적는다
    if (m.text().startsWith('Failed to load resource')) return;
    errors.push(`${who}: ${m.text()}`);
  });
  page.on('response', (r) => r.status() >= 400 && errors.push(`${who}: ${r.status()} ${r.url()}`));
  page.on('requestfailed', (r) => !(/\.mp4$/.test(r.url()) && r.failure()?.errorText === 'net::ERR_ABORTED') && errors.push(`${who}: 요청 실패 ${r.url()} (${r.failure()?.errorText})`));
}

/** 지금 장의 글자·그림 위치와 투명도. 변하지 않을 때까지 기다리는 데 쓴다 */
function signature() {
  const slides = document.querySelectorAll('[data-slide]');
  const slide = slides[slides.length - 1];
  if (!slide) return 'none';
  const parts = [slides.length];
  const opacity = (el) => {
    let o = 1;
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
    return Math.round(o * 10);
  };
  const walker = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT);
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    if (!t.textContent.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(t);
    const r = range.getBoundingClientRect();
    parts.push(Math.round(r.left), Math.round(r.top), Math.round(r.width), opacity(t.parentElement));
  }
  for (const img of slide.querySelectorAll('img')) {
    const r = img.getBoundingClientRect();
    parts.push(Math.round(r.left), Math.round(r.top), Math.round(r.width), opacity(img));
  }
  return parts.join(',');
}

async function settle(page) {
  await sleep(900);
  let prev = await page.evaluate(signature);
  for (let i = 0; i < 24; i++) {
    await sleep(250);
    const now = await page.evaluate(signature);
    if (now === prev) return;
    prev = now;
  }
}

/** 지금 장을 잰다(브라우저 안에서 돈다) */
function measure() {
  const canvas = document.querySelector('.deck-canvas');
  const cr = canvas.getBoundingClientRect();
  const rem = cr.width / 120;
  const slides = document.querySelectorAll('[data-slide]');
  const slide = slides[slides.length - 1];
  const at = (b) => `[${Math.round(((b.l - cr.left) / rem) * 16)},${Math.round(((b.t - cr.top) / rem) * 16)}]`;

  const hidden = (el) => {
    let o = 1;
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden') return true;
      o *= Number(cs.opacity);
    }
    return o < 0.15;
  };

  // 넘침을 자르는 조상에 맞춰 보이는 부분만 남긴다. cut이면 일부가 잘려 보인다는 뜻
  const clip = (el, b0) => {
    let b = b0;
    let cut = false;
    for (let n = el.parentElement; n && n !== canvas; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
      const p = n.getBoundingClientRect();
      const nb = { l: Math.max(b.l, p.left), t: Math.max(b.t, p.top), r: Math.min(b.r, p.right), b: Math.min(b.b, p.bottom) };
      if (nb.r - nb.l < 1 || nb.b - nb.t < 1) return { box: null, cut: false };
      if (nb.l > b.l + 2 || nb.t > b.t + 2 || nb.r < b.r - 2 || nb.b < b.b - 2) cut = true;
      b = nb;
    }
    return { box: b, cut };
  };

  const out = { id: slide.dataset.slide, step: Number(slide.dataset.step), outside: [], chrome: [], cut: [], images: [], overlaps: [], leaks: [], small: [] };

  // 글자 크기: 1.2rem 미만은 일부러 작게 둔 표시가 있어야 하고, 1rem 미만은 어디서도 안 된다(고정 요소 포함)
  const sizeCheck = (el, label) => {
    const size = parseFloat(getComputedStyle(el).fontSize) / rem;
    if (size < 0.999) out.small.push(`${label} (${size.toFixed(2)}rem, 1rem 미만)`);
    else if (size < 1.199 && !el.closest('[data-fine-print]')) out.small.push(`${label} (${size.toFixed(2)}rem, 표시 없음)`);
  };

  // 글자는 줄마다 글리프가 차지하는 몸통(위아래 12%를 뺀 높이)으로 잰다
  const inks = [];
  const walker = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT);
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    if (!t.textContent.trim()) continue;
    const el = t.parentElement;
    if (hidden(el)) continue;
    const label = t.textContent.trim().slice(0, 26);
    if (t.textContent.includes('*')) out.leaks.push(label);
    sizeCheck(el, label);
    const range = document.createRange();
    range.selectNodeContents(t);
    for (const r of range.getClientRects()) {
      if (r.width < 2 || r.height < 2) continue;
      const trim = r.height * 0.12;
      const { box, cut } = clip(el, { l: r.left, t: r.top + trim, r: r.right, b: r.bottom - trim });
      if (box) inks.push({ el, box, cut, img: false, label });
    }
  }
  for (const img of slide.querySelectorAll('img')) {
    if (hidden(img)) continue;
    const r = img.getBoundingClientRect();
    if (r.width < 2) continue;
    const { box } = clip(img, { l: r.left, t: r.top, r: r.right, b: r.bottom });
    if (box) inks.push({ el: img, box, cut: false, img: true, label: `그림 ${img.getAttribute('alt')}` });
  }

  const S = 2 * rem;
  for (const k of inks) {
    const b = k.box;
    if (b.l < cr.left + S - 1 || b.t < cr.top + S - 1 || b.r > cr.right - S + 1 || b.b > cr.bottom - S + 1) out.outside.push(`${k.label} ${at(b)}`);
    if (k.cut) out.cut.push(k.label);
    // 글자가 자기를 담은 카드(바탕색 있는 상자) 밖으로 삐져나오면 안 된다. 일부러 띄운 것(absolute)은 뺀다
    if (k.img || k.el.closest('[data-overlay]')) continue;
    for (let n = k.el; n && n !== slide; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundColor !== 'transparent' && !/[,/]\s*0\)$/.test(cs.backgroundColor)) {
        const p = n.getBoundingClientRect();
        if (b.l < p.left - 1 || b.r > p.right + 1 || b.t < p.top - 1 || b.b > p.bottom + 1) out.cut.push(`상자 밖으로 나감: ${k.label}`);
        break;
      }
      if (cs.position === 'absolute' || cs.position === 'fixed') break;
    }
  }
  for (const el of slide.querySelectorAll('.truncate, [class*="line-clamp"]')) {
    if (hidden(el)) continue;
    const over = el.classList.contains('truncate') ? el.scrollWidth > el.clientWidth + 1 : el.scrollHeight > el.clientHeight + 1;
    if (over) out.cut.push(el.textContent.trim().slice(0, 26));
  }

  const hit = (a, b, m = 3) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > m && Math.min(a.b, b.b) - Math.max(a.t, b.t) > m;
  const chromeEls = [...canvas.querySelectorAll('[data-chrome]')].filter((c) => !c.closest('[data-slide]') && !hidden(c));
  const chrome = chromeEls.map((c) => {
    const r = c.getBoundingClientRect();
    return { name: c.dataset.chrome, box: { l: r.left, t: r.top, r: r.right, b: r.bottom } };
  });
  for (const k of inks) for (const c of chrome) if (hit(k.box, c.box, 1)) out.chrome.push(`${c.name} ↔ ${k.label}`);
  for (const c of chromeEls) {
    const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
    for (let t = w.nextNode(); t; t = w.nextNode()) if (t.textContent.trim() && !hidden(t.parentElement)) sizeCheck(t.parentElement, `${c.dataset.chrome}: ${t.textContent.trim().slice(0, 20)}`);
  }

  // 바탕색이 있는 상자(카드 · 알약)도 고정 요소와 겹치거나 안전 여백을 넘으면 안 된다(글자는 안 겹쳐도 상자가 띠를 덮는 일이 있었다)
  for (const el of slide.querySelectorAll('*')) {
    if (el.closest('[data-overlay]') || hidden(el)) continue;
    const bg = getComputedStyle(el).backgroundColor;
    if (!bg || bg === 'transparent' || /,\s*0\)$/.test(bg)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) continue;
    if (r.width > cr.width * 0.9 && r.height > cr.height * 0.9) continue;
    const { box } = clip(el, { l: r.left, t: r.top, r: r.right, b: r.bottom });
    if (!box) continue;
    const label = `상자 "${(el.textContent || '').trim().slice(0, 18) || el.tagName.toLowerCase()}"`;
    for (const c of chrome) if (hit(box, c.box, 2)) out.chrome.push(`${c.name} ↔ ${label}`);
    if (box.l < cr.left + S - 1 || box.t < cr.top + S - 1 || box.r > cr.right - S + 1 || box.b > cr.bottom - S + 1) out.outside.push(`${label} ${at(box)}`);
  }

  const overlay = (el) => !!el.closest('[data-overlay]');
  for (let i = 0; i < inks.length; i++) {
    for (let j = i + 1; j < inks.length; j++) {
      const a = inks[i];
      const b = inks[j];
      if (a.img && b.img) continue;
      if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
      if (overlay(a.el) || overlay(b.el)) continue;
      if (hit(a.box, b.box)) out.overlaps.push(`"${a.label}" ↔ "${b.label}"`);
    }
  }

  for (const img of slide.querySelectorAll('img')) {
    if (!img.complete || img.naturalWidth === 0) out.images.push(img.getAttribute('src'));
  }
  return out;
}

const current = (page) =>
  page.evaluate(() => {
    const s = [...document.querySelectorAll('[data-slide]')].pop();
    return `${s.dataset.slide}#${s.dataset.step}`;
  });

/** 처음부터 끝까지 한 동작씩 넘기며 잰다 */
async function walk(ctx, vp) {
  const page = await ctx.newPage();
  watch(page, `청중 ${vp.name}`);
  await page.goto(`${BASE}#/1/1`);
  await page.waitForSelector('[data-slide="cover"]');

  const seen = [];
  let last = '';
  for (let guard = 0; guard < 200; guard++) {
    await settle(page);
    const r = await page.evaluate(measure);
    const key = `${r.id}#${r.step}`;
    if (key === last) break;
    last = key;
    seen.push(key);
    const where = `${r.id} 동작 ${r.step + 1}`;
    for (const o of r.outside) problem(`${vp.name}|${r.id}|밖|${o.split(' [')[0]}`, `${vp.name} ${where}: 안전 여백 밖 ${o}`);
    for (const o of r.chrome) problem(`${vp.name}|${r.id}|띠|${o}`, `${vp.name} ${where}: 고정 요소와 겹침 ${o}`);
    for (const o of r.cut) problem(`${vp.name}|${r.id}|잘림|${o}`, `${vp.name} ${where}: 잘린 글자 "${o}"`);
    for (const o of r.leaks) problem(`${r.id}|별표|${o}`, `${where}: 강조 표기(*)가 글자로 보임 "${o}"`);
    for (const o of r.small) problem(`${r.id}|작은|${o}`, `${where}: 작은 글자 ${o}`);
    for (const s of r.images) problem(`${vp.name}|그림|${s}`, `${vp.name} ${where}: 그림을 못 불러옴 ${s}`);
    for (const o of r.overlaps) notes.set(`${r.id}|${o}`, `${where}: 겹침 ${o}`);
    // 시연 영상: 제자리에 잠깐 보였다가 판 전체로 커지며 재생되고, 그동안 고정 요소가 숨는지 본다
    const readVideo = () =>
      page.evaluate(() => {
        const v = [...document.querySelectorAll('[data-slide]')].pop().querySelector('video[data-demo]');
        if (!v) return null;
        const canvas = document.querySelector('.deck-canvas');
        const c = canvas.getBoundingClientRect();
        const b = v.getBoundingClientRect();
        const chrome = [...canvas.querySelectorAll('[data-chrome]')].map((e) => Number(getComputedStyle(e).opacity));
        return {
          error: v.error?.code ?? null,
          ready: v.readyState,
          playing: !v.paused && v.currentTime > 0,
          w: v.videoWidth,
          full: Math.abs(b.width - c.width) < 2 && Math.abs(b.height - c.height) < 2,
          chromeHidden: chrome.every((o) => o < 0.05),
        };
      });
    let video = await readVideo();
    for (let i = 0; video && i < 24 && !(video.playing && video.full && video.chromeHidden); i++) {
      await sleep(250);
      video = await readVideo();
    }
    if (video) {
      if (video.error || video.ready < 2 || !video.playing || !video.w) problem(`${vp.name}|${r.id}|영상`, `${vp.name} ${where}: 시연 영상이 돌지 않음 ${JSON.stringify(video)}`);
      else if (!video.full || !video.chromeHidden) problem(`${vp.name}|${r.id}|영상크기`, `${vp.name} ${where}: 시연 영상이 판 전체로 커지지 않았거나 고정 요소가 남음 ${JSON.stringify(video)}`);
      else ok(`${vp.name} ${r.id}: 시연 영상이 판 전체로 커져 재생 중 (${video.w}px)`);
    }
    await page.keyboard.press('ArrowRight');
  }
  ok(`${vp.name}: 동작 ${seen.length}개 (${seen[0]} → ${seen[seen.length - 1]})`);
  return { page, seen };
}

async function main() {
  await waitServer();
  browser = await chromium.launch({ channel: 'chrome', headless: true });

  let first = null;
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, locale: 'ko-KR' });
    const { page, seen } = await walk(ctx, vp);
    if (first && first.join() !== seen.join()) problem(`순서|${vp.name}`, `${vp.name}: 동작 순서가 1920×1080과 달라요`);
    first ??= seen;

    if (vp.width === 1920) {
      // 거꾸로 한 칸: 같은 장의 앞 동작
      await page.keyboard.press('ArrowLeft');
      await sleep(900);
      const back = await current(page);
      if (back !== 'changes#1') problem('뒤로', `뒤로 가기: 마지막 장에서 한 칸 뒤가 ${back} (changes#1여야 함)`);
      else ok('뒤로 가기: 마지막 장 → 앞 장의 마지막 동작');

      // 발표자 창: 다른 위치(#/3/1)를 들고 열려도 먼저 열린 청중 화면의 위치를 따르고, 그 뒤로는 같이 넘어간다
      const want = await page.evaluate(() => location.hash);
      const presenter = await ctx.newPage();
      watch(presenter, '발표자');
      await presenter.goto(`${BASE}?presenter#/3/1`);
      await presenter.waitForSelector('text=메모');
      await sleep(600);
      const got = await presenter.evaluate(() => location.hash);
      if (got !== want) problem('인사', `다른 위치로 연 발표자 창이 청중 화면 위치(${want})를 따르지 않았어요 (${got})`);
      else ok(`다른 위치(#/3/1)로 연 발표자 창도 청중 화면 위치(${want})를 따름`);
      await presenter.keyboard.press('ArrowLeft');
      await sleep(1200);
      const moved = await current(page);
      const aHash = await page.evaluate(() => location.hash);
      const pHash = await presenter.evaluate(() => location.hash);
      if (aHash !== pHash || !moved.startsWith('changes#0')) problem('발표자', `발표자 창에서 '이전'을 눌렀는데 청중 화면이 ${moved} (${aHash} / ${pHash})`);
      else ok(`발표자 창에서 넘기면 청중 화면도 같이 넘어감 (${moved})`);
      await presenter.keyboard.press('b');
      const blackOn = await page.waitForSelector('[data-black]', { timeout: 2000 }).then(() => true, () => false);
      await presenter.keyboard.press('b');
      const blackOff = await page.waitForSelector('[data-black]', { state: 'detached', timeout: 2000 }).then(() => true, () => false);
      if (!blackOn || !blackOff) problem('가림', `발표자 창의 B가 청중 화면에 안 맞음 (켜짐 ${blackOn}, 꺼짐 ${blackOff})`);
      else ok('발표자 창의 B로 청중 화면을 가렸다 풂');
      await presenter.close();
    }
    await ctx.close();
  }


  console.log(`\n문제 ${problems.size}건 · 브라우저 오류 ${errors.length}건 · 참고 ${notes.size}건`);
  for (const p of problems.values()) console.log(`  ✗ ${p}`);
  for (const e of new Set(errors)) console.log(`  ! ${e}`);
  for (const n of notes.values()) console.log(`  · ${n}`);
}

let code = 0;
try {
  await main();
  if (problems.size || errors.length) code = 1;
} catch (err) {
  console.error(`\n  ✗ ${err.stack ?? err.message}`);
  code = 1;
} finally {
  await browser?.close().catch(() => undefined);
  preview.kill();
  process.exit(code);
}
