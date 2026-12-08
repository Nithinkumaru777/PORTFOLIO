import { test, expect } from '@playwright/test';
import { PROJECTS } from '../src/content.ts';

const ALL_PATHS = ['/', '/universe/', '/progression/', '/play/', '/now/', '/404.html', ...PROJECTS.map((p) => `/work/${p.slug}/`)];

test.describe('Portfolio pages — zero console errors & internal links', () => {
  for (const path of ALL_PATHS) {
    test(`loads cleanly with no console errors: ${path}`, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });
      page.on('pageerror', (err) => errors.push(err.message));

      const res = await page.goto(path, { waitUntil: 'networkidle' });
      expect(res?.status()).toBeLessThan(400);
      await page.waitForTimeout(300);
      expect(errors, `Console/page errors on ${path}`).toEqual([]);
    });
  }

  test('internal links on home resolve with HTTP 200', async ({ page, request }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const hrefs = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('a[href]')]
        .map((a) => a.getAttribute('href') || '')
        .filter((h) => h && !h.startsWith('http') && !h.startsWith('mailto:') && !h.startsWith('#'))
    );
    const unique = [...new Set(hrefs)];
    for (const h of unique) {
      const url = new URL(h, page.url()).toString();
      const res = await request.get(url);
      expect(res.status(), `Broken internal link: ${h} -> ${url}`).toBe(200);
    }
  });
});

test.describe('Interactive features & Motion Index controls', () => {
  test('theme switch toggles light/dark and persists', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForSelector('mi-topbar .theme-btn');
    const before = await page.evaluate(() => document.documentElement.dataset.theme);
    await page.click('mi-topbar .theme-btn');
    await page.waitForTimeout(150);
    const after = await page.evaluate(() => document.documentElement.dataset.theme);
    expect(after).not.toBe(before);
    await page.reload({ waitUntil: 'networkidle' });
    const persisted = await page.evaluate(() => document.documentElement.dataset.theme);
    expect(persisted).toBe(after);
  });

  test('speed buttons, Pause all, and Reduce motion update global state', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForSelector('mi-topbar .seg');

    await page.click('mi-topbar .seg button[data-speed="2"]');
    const speed = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--speed').trim());
    expect(speed).toBe('2');

    await page.click('mi-topbar .pause-btn');
    expect(await page.evaluate(() => document.documentElement.hasAttribute('data-paused'))).toBe(true);
    await page.click('mi-topbar .pause-btn');
    expect(await page.evaluate(() => document.documentElement.hasAttribute('data-paused'))).toBe(false);

    await page.click('mi-topbar .reduce-sw');
    expect(await page.evaluate(() => document.documentElement.hasAttribute('data-reduced'))).toBe(true);
  });

  test('Show motion credits switch displays linked ANIM-xxx chips', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForSelector('mi-topbar .credits-sw');
    await page.click('mi-topbar .credits-sw');
    const count = await page.locator('.uses-layer .uses-chip').count();
    expect(count).toBeGreaterThan(5);
    const firstHref = await page.locator('.uses-layer .uses-chip').first().getAttribute('href');
    expect(firstHref).toContain('#anim-');
  });

  test('command palette opens with Ctrl+K and navigates to a case study', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForSelector('mi-topbar .tb-search');
    await page.keyboard.press('Control+k');
    const dialog = page.locator('dialog.palette');
    await expect(dialog).toBeVisible();
    await dialog.locator('input').fill('Saakh');
    await page.keyboard.press('Enter');
    await page.waitForURL('**/work/saakh/**');
    await expect(page.locator('h1')).toContainText('Saakh');
  });

  test('hover video preview plays on project card hover', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const card = page.locator('.pgv-card').first();
    await card.scrollIntoViewIfNeeded();
    await card.locator('.pgv-link').hover();
    await page.waitForTimeout(400);
    await expect(card).toHaveClass(/is-playing/);
  });

  test('click-to-copy email button says Copied for 2s', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const btn = page.locator('.copy-email-btn');
    await btn.scrollIntoViewIfNeeded();
    const before = await btn.locator('.copy-email-label').textContent();
    await btn.click();
    await expect(btn.locator('.copy-email-label')).toHaveText('Copied');
    await page.waitForTimeout(2150);
    await expect(btn.locator('.copy-email-label')).toHaveText(before || '');
  });

  test('contact form validates errors and displays success state on mocked POST', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.route('**/formspree.io/**', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) })
    );

    const form = page.locator('.cfs-form');
    await form.scrollIntoViewIfNeeded();
    await form.locator('.cfs-send').click();
    await expect(page.locator('#cfs-name-err')).not.toBeEmpty();

    await page.fill('#cfs-name', 'Rohan Sharma');
    await page.fill('#cfs-email', 'rohan@example.com');
    await page.fill('#cfs-msg', 'Need a booking website and admin dashboard.');
    await form.locator('.cfs-send').click();

    await expect(page.locator('.cfs-done')).toBeVisible();
    await expect(page.locator('.cfs-who')).toHaveText('Rohan');
  });

  test('View source drawer loads real highlighted code', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.click('[data-view-source="hero"]');
    const drawer = page.locator('dialog.src-drawer');
    await expect(drawer).toBeVisible();
    await expect(drawer.locator('.src-code-inner')).toContainText('initHero');
  });

  test('navigating from project card to case study & ?solo= mode & 404', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.pgv-card[data-slug="cabmitra"] .pgv-link').click();
    await page.waitForURL('**/work/cabmitra/**');
    await expect(page.locator('h1')).toContainText('CabMitra');

    await page.goto('/?solo=zygo-cabs', { waitUntil: 'networkidle' });
    await expect(page.locator('.solo-view h1')).toContainText('Zygo Cabs');
    expect(await page.locator('mi-topbar').count()).toBe(0);

    await page.goto('/404.html', { waitUntil: 'networkidle' });
    await expect(page.locator('.notfound h1')).toHaveText('404');
  });

  test('?oneshot cartridge & ?play open BYTE: ONE SHOT full screen and Eject closes it', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.click('.cartridge-btn');
    const overlay = page.locator('.play-overlay');
    await expect(overlay).toBeVisible();
    await expect(overlay.locator('.play-canvas')).toBeVisible();
    await overlay.locator('.cartridge-eject').click();
    await expect(overlay).toHaveCount(0);

    await page.goto('/?oneshot', { waitUntil: 'networkidle' });
    await expect(page.locator('.play-overlay')).toBeVisible();
  });

  test('/universe/ switches selected project planet in Mission Brief HUD', async ({ page }) => {
    await page.goto('/universe/', { waitUntil: 'networkidle' });
    await page.waitForSelector('.uni-list button[data-idx="3"]');
    await page.click('.uni-list button[data-idx="3"]');
    await expect(page.locator('[data-uni="title"]')).toContainText('Saakh');
  });
});

test.describe('BYTE: ONE SHOT game', () => {
  test('starts with Enter, moves, hits, jumps, pauses with Esc, mutes with M, and saves high score', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/play/', { waitUntil: 'networkidle' });
    const shell = page.locator('#play-root');
    await expect(shell).toHaveAttribute('data-game-mode', 'title');
    await expect(shell).toHaveAttribute('data-game-muted', 'true');

    // Start with Enter (also unlocks sound)
    await page.keyboard.press('Enter');
    await expect(shell).toHaveAttribute('data-game-mode', 'playing');
    await expect(shell).toHaveAttribute('data-game-muted', 'false');

    // Move right
    const startX = Number(await shell.getAttribute('data-player-x'));
    await page.keyboard.down('KeyD');
    await page.waitForTimeout(300);
    await page.keyboard.up('KeyD');
    const movedX = await page.evaluate(() => (window as unknown as { __byteGame: { getSnapshot(): { playerX: number } } }).__byteGame.getSnapshot().playerX);
    expect(movedX).toBeGreaterThan(startX);

    // Jump with P
    await page.keyboard.press('KeyP');
    await page.waitForTimeout(60);
    const jumped = await page.evaluate(() => (window as unknown as { __byteGame: { getSnapshot(): { jumping: boolean; playerY: number } } }).__byteGame.getSnapshot());
    expect(jumped.jumping || jumped.playerY < 180).toBe(true);

    // Hit with O
    await page.keyboard.press('KeyO');
    await page.waitForTimeout(40);
    const attacking = await page.evaluate(() => (window as unknown as { __byteGame: { getSnapshot(): { attacking: boolean } } }).__byteGame.getSnapshot().attacking);
    expect(attacking).toBe(true);

    // Pause with Esc
    await page.keyboard.press('Escape');
    await expect(shell).toHaveAttribute('data-game-mode', 'paused');
    await page.keyboard.press('Escape');
    await expect(shell).toHaveAttribute('data-game-mode', 'playing');

    // Mute toggle with M
    await page.keyboard.press('KeyM');
    await expect(shell).toHaveAttribute('data-game-muted', 'true');
    await page.keyboard.press('KeyM');
    await expect(shell).toHaveAttribute('data-game-muted', 'false');

    // Verify high score persistence via localStorage
    await page.evaluate(() => {
      const g = (window as unknown as { __byteGame: { addScore?: (n: number) => void } }).__byteGame;
      if (typeof g.addScore === 'function') g.addScore(250);
    });
    const savedHi = await page.evaluate(() => localStorage.getItem('nk:byte-oneshot-hi'));
    expect(Number(savedHi)).toBeGreaterThanOrEqual(250);
    expect(errors).toEqual([]);
  });
});
