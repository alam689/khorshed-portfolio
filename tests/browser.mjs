// Browser tests: drive the built site in headless Chrome or Edge and check that every
// section renders and every interactive feature works, on desktop and on a phone.
import puppeteer from 'puppeteer-core';
import {
  heroMandate, leadershipGroups, sectorsLed, stats, initiatives, initiativeOutcomes, engagements,
} from '../src/data.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function runBrowserTests(url, browserPath, check) {
  const browser = await puppeteer.launch({ executablePath: browserPath, headless: true });
  try {
    await desktop(browser, url, check);
    await phone(browser, url, check);
  } finally {
    await browser.close();
  }
}

// Record console errors and failed requests, and answer contact-form submissions with a
// fake success so that a test run never sends a real message.
async function watch(page) {
  const errors = [];
  const failed = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`));
  page.on('requestfailed', (r) => !r.url().startsWith('mailto:') && failed.push(`FAILED ${r.url()}`));
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    if (req.url().startsWith('https://api.web3forms.com/')) {
      req.respond({ status: 200, contentType: 'application/json', body: '{"success":true}' });
    } else {
      req.continue();
    }
  });
  return { errors, failed };
}

async function scrollThrough(page, step) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= height; y += step) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await wait(60);
  }
}

async function desktop(browser, url, check) {
  const p = await browser.newPage();
  await p.setViewport({ width: 1440, height: 900 });
  const { errors, failed } = await watch(p);
  await p.goto(url, { waitUntil: 'networkidle0' });

  // Hero
  check('Page has a title', (await p.title()).length > 0);
  check('Hero shows the name', (await p.$eval('.hero h1', (e) => e.textContent)).includes('Khorshed Alam'));
  check('Hero shows availability', (await p.$eval('.hero__status', (e) => e.textContent)).includes('CXO-level'));
  check(`Hero mandate tiles = ${heroMandate.length}`, (await p.$$('.mandate li')).length === heroMandate.length);
  check(`Hero leadership groups = ${leadershipGroups.length}`, (await p.$$('.hero__group')).length === leadershipGroups.length);
  check(`Hero sectors = ${sectorsLed.length}`, (await p.$$('.hero__sectors span')).length === sectorsLed.length);
  check(`Hero stats = ${stats.length}`, (await p.$$('.stat')).length === stats.length);

  // Navigation and links
  const navTargets = await p.$$eval('.nav__links a', (as) => as.map((a) => a.getAttribute('href')));
  for (const h of navTargets) {
    check(`Menu link ${h} reaches a section`, await p.$eval(h, (e) => e.offsetHeight > 200).catch(() => false));
  }
  const anchors = await p.$$eval('a[href^="#"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
  const missing = [];
  for (const h of anchors) if (h !== '#' && !(await p.$(h))) missing.push(h);
  check('All in-page links resolve', missing.length === 0, missing.join(', '));
  const unsafe = await p.$$eval('a[target="_blank"]', (as) => as.filter((a) => !/noopener/.test(a.rel)).map((a) => a.href));
  check('New-tab links use rel=noopener', unsafe.length === 0, unsafe.join(', '));

  // Images (alt="" is allowed for decorative images, but the attribute must be present)
  const badImgs = await p.$$eval('img', (is) => is.filter((i) => !i.complete || i.naturalWidth === 0 || !i.hasAttribute('alt')).map((i) => i.src));
  check('Images load and have alt attributes', badImgs.length === 0, badImgs.join(', '));

  // CV download
  const cvHrefs = await p.$$eval('a[download]', (as) => [...new Set(as.map((a) => a.href))]);
  check('CV download link present', cvHrefs.length > 0);
  for (const h of cvHrefs) {
    const [status, size] = await p.evaluate(async (u) => {
      const res = await fetch(u);
      return [res.status, (await res.arrayBuffer()).byteLength];
    }, h);
    check(`CV file downloads (${h.split('/').pop()})`, status === 200 && size > 10000, `${status}, ${size} bytes`);
  }

  // Scroll-in animations
  await scrollThrough(p, 600);
  await wait(900);
  const hidden = await p.$$eval('.reveal', (es) => es.filter((e) => getComputedStyle(e).opacity < 0.99).length);
  check('Every section block becomes visible on scroll', hidden === 0, `${hidden} still hidden`);

  // Initiatives outcome filters
  await p.$eval('#initiatives', (e) => e.scrollIntoView());
  await wait(400);
  const total = initiatives.length;
  check(`Initiatives cards = ${total}`, (await p.$$('.initiative')).length === total);
  const outcomes = await p.$$('.outcome');
  check(`Outcome filters = ${initiativeOutcomes.length}`, outcomes.length === initiativeOutcomes.length);
  for (const o of initiativeOutcomes) {
    const i = initiativeOutcomes.indexOf(o);
    const count = initiatives.filter((it) => it.outcome === o.key).length;
    await outcomes[i].click();
    await wait(450);
    const s = await p.evaluate(() => ({
      match: document.querySelectorAll('.initiative--match').length,
      dim: document.querySelectorAll('.initiative--dim').length,
      pressed: document.querySelectorAll('.outcome[aria-pressed="true"]').length,
      visible: [...document.querySelectorAll('.initiative-wrap')].every((w) => getComputedStyle(w).opacity > 0.99),
    }));
    check(`Filter "${o.label}" highlights its ${count}`, s.match === count && s.dim === total - count && s.pressed === 1 && s.visible, JSON.stringify(s));
  }
  await p.click('.outcomes__reset');
  await wait(450);
  check('"Show all" clears the filter', (await p.$$('.initiative--dim')).length === 0 && (await p.$$('.outcome[aria-pressed="true"]')).length === 0);
  await outcomes[0].click();
  await wait(200);
  await outcomes[0].click();
  await wait(450);
  check('Clicking the active filter again clears it', (await p.$$('.initiative--dim')).length === 0);

  // Back to top
  await p.evaluate(() => window.scrollTo(0, 3000));
  await wait(500);
  check('Back-to-top button appears after scrolling', await p.$eval('.to-top', (e) => e.classList.contains('to-top--show')));
  await p.click('.to-top');
  await wait(1500);
  check('Back-to-top returns to the top', (await p.evaluate(() => window.scrollY)) < 5);

  // Profile assistant
  await p.click('.assist-fab');
  await wait(500);
  check('Assistant opens', !!(await p.$('.assist')));
  const chipCount = (await p.$$('.assist__chips button')).length;
  check('Assistant shows suggestions', chipCount > 0);
  for (let i = 0; i < chipCount; i++) {
    const chips = await p.$$('.assist__msg--bot:first-child .assist__chips button');
    const q = await chips[i].evaluate((e) => e.textContent);
    const before = (await p.$$('.assist__msg--bot')).length;
    await chips[i].click();
    await wait(900);
    const after = await p.$$eval('.assist__msg--bot', (ms) => ({ n: ms.length, last: ms[ms.length - 1].textContent }));
    check(`Assistant answers "${q}"`, after.n > before && after.last.length > 20, after.last.slice(0, 70));
  }
  await p.type('.assist__form input', 'What ERP experience do you have?');
  await p.keyboard.press('Enter');
  await wait(900);
  const last = await p.$$eval('.assist__msg--bot', (ms) => ms[ms.length - 1].textContent);
  check('Assistant answers a typed question', /ERP/i.test(last), last.slice(0, 70));
  await p.click('.assist-fab');
  await wait(400);
  check('Assistant closes', !(await p.$('.assist')));

  // Contact form
  await p.$eval('#contact', (e) => e.scrollIntoView());
  await wait(400);
  const cards = await p.$$('.engage__card');
  check(`Engagement cards = ${engagements.length}`, cards.length === engagements.length);
  await cards[1].click();
  await wait(600);
  const topic = await p.$eval('select[name="topic"]', (e) => e.value);
  check('Engagement card sets the enquiry type', topic === engagements[1].topic, topic);
  const valid = () => p.$eval('.contact__form', (f) => f.checkValidity());
  check('Empty form is rejected', !(await valid()));
  await p.type('input[name="name"]', 'Test Visitor');
  await p.type('input[name="email"]', 'not-an-email');
  check('Invalid email is rejected', !(await valid()));
  await p.$eval('input[name="email"]', (e) => (e.value = ''));
  await p.type('input[name="email"]', 'visitor@example.com');
  await p.type('textarea[name="message"]', 'Automated test message.');
  check('Completed form is accepted', await valid());
  await p.click('.contact__form button[type="submit"]');
  await wait(1200);
  const status = await p.$eval('.contact__form [role="status"]', (e) => e.textContent);
  check('Sending shows a confirmation', /sent|email app/i.test(status), status);

  check('No console or page errors (desktop)', errors.length === 0, errors.join(' | ').slice(0, 300));
  check('No failed requests (desktop)', failed.length === 0, failed.join(' | ').slice(0, 300));
  await p.close();
}

async function phone(browser, url, check) {
  const m = await browser.newPage();
  await m.setViewport({ width: 375, height: 760, isMobile: true, hasTouch: true });
  const { errors } = await watch(m);
  await m.goto(url, { waitUntil: 'networkidle0' });
  await scrollThrough(m, 700);

  const over = await m.evaluate(() => {
    const w = document.documentElement.clientWidth;
    return [...document.querySelectorAll('body *')]
      .filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width && r.right > w + 1 && getComputedStyle(e).position !== 'fixed' && !e.closest('.nav__links');
      })
      .slice(0, 5)
      .map((e) => e.className || e.tagName);
  });
  const fits = await m.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
  check('Phone: no sideways scrolling', over.length === 0 && fits, over.join(', '));

  const tiny = await m.$$eval('button', (es) => es
    .filter((e) => {
      const r = e.getBoundingClientRect();
      const s = getComputedStyle(e);
      return r.width > 0 && s.visibility !== 'hidden' && (r.height < 24 || r.width < 24);
    })
    .map((e) => e.className || e.textContent.trim())
    .slice(0, 8));
  check('Phone: buttons are at least 24px to tap', tiny.length === 0, tiny.join(', '));

  await m.evaluate(() => window.scrollTo(0, 0));
  await wait(300);
  check('Phone: menu button visible', await m.$eval('.nav__toggle', (e) => getComputedStyle(e).display !== 'none'));
  await m.click('.nav__toggle');
  await wait(400);
  check('Phone: menu opens', await m.$eval('.nav__links', (e) => e.classList.contains('nav__links--open')));
  await m.click('.nav__links a[href="#contact"]');
  await wait(1500);
  check('Phone: choosing a link closes the menu', !(await m.$eval('.nav__links', (e) => e.classList.contains('nav__links--open'))));
  const top = await m.evaluate(() => Math.abs(document.querySelector('#contact').getBoundingClientRect().top));
  check('Phone: choosing a link scrolls to its section', top < 120, `${Math.round(top)}px from top`);

  check('No console or page errors (phone)', errors.length === 0, errors.join(' | ').slice(0, 300));
  await m.close();
}
