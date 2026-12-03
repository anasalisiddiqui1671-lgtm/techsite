import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const SCREENSHOT_DIR = path.resolve(process.cwd(), 'docs/screenshots');
const PREVIEW_PORT = 4173;
const BASE_URL = `http://127.0.0.1:${PREVIEW_PORT}`;

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server still starting
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

async function main() {
  let playwright;
  try {
    playwright = await import('playwright');
  } catch {
    console.error(
      'Playwright is not installed. Run:\n  npm install -D playwright && npx playwright install chromium\nThen re-run: npm run screenshots'
    );
    process.exit(1);
  }

  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

  const buildProc = spawn('npm', ['run', 'build'], { stdio: 'inherit', shell: true });
  await new Promise((resolve, reject) => {
    buildProc.on('exit', (code) =>
      code === 0 ? resolve() : reject(new Error(`Build failed with code ${code}`))
    );
  });

  const previewProc = spawn(
    'npx',
    ['vite', 'preview', '--port', String(PREVIEW_PORT), '--host', '127.0.0.1'],
    { stdio: 'ignore', shell: true }
  );

  try {
    await waitForServer(BASE_URL);
    const browser = await playwright.chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '01-hero-pakistan.png'),
      fullPage: false,
    });

    await page.locator('#featured').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '02-featured-and-categories.png'),
      fullPage: false,
    });

    await page.locator('#featured article').first().click();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, '03-inspection-escrow-modal.png'),
      fullPage: false,
    });

    await browser.close();
    console.log(`Screenshots saved to ${SCREENSHOT_DIR}`);
  } finally {
    previewProc.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
