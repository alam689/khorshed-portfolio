// Test runner for `npm test`.
//   npm test            builds the site, serves it locally and tests it
//   npm run test:live   tests the deployed site (or set TEST_URL to any address)
// Browser tests need Chrome or Edge. Set BROWSER_PATH if yours is not found automatically.
import { existsSync } from 'node:fs';
import { build, preview } from 'vite';
import { runContentTests } from './content.mjs';
import { runBrowserTests } from './browser.mjs';

const LIVE_URL = 'https://alam689.github.io/khorshed-portfolio/';

const results = [];
let section = '';
const check = (name, ok, detail = '') => {
  results.push({ section, name, ok: !!ok, detail });
  console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail ? `\n        -> ${detail}` : ''}`);
};

function findBrowser() {
  const candidates = [
    process.env.BROWSER_PATH,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    process.env.LOCALAPPDATA && `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
  ];
  return candidates.find((p) => p && existsSync(p));
}

async function main() {
  const live = process.argv.includes('--live');
  let url = process.env.TEST_URL || (live ? LIVE_URL : null);

  section = 'Content';
  console.log('\nContent');
  runContentTests(check);

  const browserPath = findBrowser();
  if (!browserPath) {
    check('Browser found for browser tests', false, 'Install Chrome or Edge, or set BROWSER_PATH to its executable.');
  } else {
    let server;
    if (!url) {
      console.log('\nBuilding the site...');
      await build({ logLevel: 'warn' });
      server = await preview({ logLevel: 'warn', preview: { port: 4399, strictPort: false, open: false } });
      url = server.resolvedUrls.local[0];
    }
    section = 'Browser';
    console.log(`\nBrowser (${url})`);
    try {
      await runBrowserTests(url, browserPath, check);
    } catch (e) {
      check('Browser tests ran to the end', false, e.message);
    } finally {
      await server?.close();
    }
  }

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length} passed, ${failed.length} failed`);
  process.exit(failed.length ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
