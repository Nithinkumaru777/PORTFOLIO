import { existsSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { PROJECTS, SERVICES, SITE } from '../src/content.ts';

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

  test('palette commands set speed, Pause all, Reduce motion and motion credits', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForSelector('mi-topbar .tb-search');
    const run = async (query: string) => {
      await page.keyboard.press('Control+k');
      await page.locator('dialog.palette input').fill(query);
      await page.keyboard.press('Enter');
    };
    const attr = (name: string) => page.evaluate((n) => document.documentElement.hasAttribute(n), name);

    await run('speed 2');
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--speed').trim())).toBe('2');

    await run('pause all');
    expect(await attr('data-paused')).toBe(true);
    await run('resume all');
    expect(await attr('data-paused')).toBe(false);

    await run('reduce motion');
    expect(await attr('data-reduced')).toBe(true);

    await run('motion credits');
    expect(await page.locator('.uses-layer .uses-chip').count()).toBeGreaterThan(5);
    expect(await page.locator('.uses-layer .uses-chip').first().getAttribute('href')).toContain('#anim-');
  });

  test('top bar keeps only navigation, search, theme and the hire button', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const bar = page.locator('mi-topbar');
    await expect(bar.locator('.tb-cta')).toHaveAttribute('href', '#contact');
    expect(await bar.locator('.seg, .pause-btn, .reduce-sw, .credits-sw').count()).toBe(0);
  });

  test('every service has its own icon and a real example, and no row is left half empty', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const cards = page.locator('.svc-card');
    await expect(cards).toHaveCount(SERVICES.length);
    await expect(cards.filter({ hasText: '3D house walk-throughs' }).locator('.svc-proof')).toContainText('Arunodaya Residence');
    for (const s of SERVICES) {
      for (const name of s.proof.split(', ')) expect(PROJECTS.some((p) => p.title.startsWith(name)), `${s.title}: ${name} is not a project`).toBe(true);
    }
    expect(await page.locator('.svc-ico svg').count()).toBe(SERVICES.length);
    for (const width of [390, 600, 800, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const tops = await cards.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
      const rows = [...new Set(tops)].map((t) => tops.filter((x) => x === t).length);
      expect(new Set(rows).size, `rows at ${width}px: ${rows}`).toBe(1);
    }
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
    test.skip(SITE.email.endsWith('@example.com'), 'No public email set in content.ts yet, so the button is hidden.');
    await page.goto('/', { waitUntil: 'networkidle' });
    const btn = page.locator('.copy-email-btn');
    await btn.scrollIntoViewIfNeeded();
    const before = await btn.locator('.copy-email-label').textContent();
    await btn.click();
    await expect(btn.locator('.copy-email-label')).toHaveText('Copied');
    await page.waitForTimeout(2150);
    await expect(btn.locator('.copy-email-label')).toHaveText(before || '');
  });

  test('placeholder email and WhatsApp are never published', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const html = await page.content();
    expect(html).not.toContain('@example.com');
    expect(html).not.toContain('wa.me/910000000000');
  });

  test('contact form validates errors and displays success state on mocked POST', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.route('**/formspree.io/**', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) })
    );

    const form = page.locator('.cfs-form');
    await form.evaluate((f: HTMLFormElement) => { f.dataset.endpoint = 'https://formspree.io/f/test'; });
    await form.scrollIntoViewIfNeeded();
    await form.locator('.cfs-send').click();
    await expect(page.locator('#cfs-name-err')).not.toBeEmpty();

    await page.fill('#cfs-name', 'Rohan Sharma');
    await page.fill('#cfs-email', 'rohan@company.in');
    await page.fill('#cfs-msg', 'Need a booking website and admin dashboard.');
    await form.locator('.cfs-send').click();

    await expect(page.locator('.cfs-done')).toBeVisible();
    await expect(page.locator('.cfs-who')).toHaveText('Rohan');
  });

  test('contact form without an endpoint hands the brief to the mail app', async ({ page }) => {
    test.skip(Boolean(SITE.contactEndpoint), 'A form endpoint is configured.');
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.evaluate(() => {
      // Record the mailto URL instead of leaving the page.
      window.open = ((url: string) => { (window as any).__mailto = url; return null; }) as typeof window.open;
    });
    await page.fill('#cfs-name', 'Rohan Sharma');
    await page.fill('#cfs-email', 'rohan@company.in');
    await page.fill('#cfs-msg', 'Need a booking website.');
    await page.locator('.cfs-send').click();
    await expect(page.locator('.cfs-net-err')).toContainText('email app');
    const url = await page.evaluate(() => (window as any).__mailto as string);
    expect(url).toMatch(/^mailto:/);
    expect(decodeURIComponent(url)).toContain('Need a booking website.');
  });

  test('navigating from project card to case study & ?solo= mode & 404', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.pgv-card[data-slug="cabmitra"] .pgv-link').click();
    await page.waitForURL('**/work/cabmitra/**');
    await expect(page.locator('h1')).toContainText('Driver Mitra Taxi');
    await expect(page.locator('.cs-shot').first()).toBeVisible();

    for (const p of PROJECTS) {
      await page.goto(`/work/${p.slug}/`, { waitUntil: 'domcontentloaded' });
      expect(await page.locator('main').textContent(), `TODO published on /work/${p.slug}/`).not.toContain('TODO');
      await page.goto(`/?solo=${p.slug}`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.solo-view');
      expect(await page.locator('.solo-view').textContent(), `TODO published in solo ${p.slug}`).not.toContain('TODO');
    }

    await page.goto('/?solo=zygo-cabs', { waitUntil: 'networkidle' });
    await expect(page.locator('.solo-view h1')).toContainText('Zygo Cabs');
    expect(await page.locator('mi-topbar').count()).toBe(0);

    await page.goto('/404.html', { waitUntil: 'networkidle' });
    await expect(page.locator('.notfound h1')).toHaveText('404');
  });

  test('home hero shows name, what I do and a hire button above the fold on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });
    for (const sel of ['.hns-name', '.hero-line', '.hero-cta .cta', 'mi-topbar .tb-cta']) {
      const box = await page.locator(sel).first().boundingBox();
      expect(box, sel).not.toBeNull();
      expect(box!.y + box!.height, `${sel} is below the fold`).toBeLessThanOrEqual(844);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

    for (const p of PROJECTS) {
      await page.goto(`/work/${p.slug}/`, { waitUntil: 'networkidle' });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `/work/${p.slug}/ overflows at 390px`).toBeLessThanOrEqual(390);
    }
  });

  test('home has a visible way into the 3D view, and every planet texture loads there', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('.hero .hero-3d')).toBeVisible();
    await expect(page.locator('mi-topbar a[href$="universe/"]')).toBeVisible();

    const textures: number[] = [];
    page.on('response', (r) => { if (r.url().includes('/textures/')) textures.push(r.status()); });
    await page.locator('.hero .hero-3d').click();
    await page.waitForURL('**/universe/**');
    await page.waitForLoadState('networkidle');
    // One map per project (all different worlds) + sun + sky + Earth clouds/normal + Saturn ring.
    expect(new Set(PROJECTS.map((p) => p.planet)).size, 'two projects share a planet').toBe(PROJECTS.length);
    expect(textures.length).toBeGreaterThanOrEqual(PROJECTS.length + 5);
    expect(textures.every((s) => s === 200), `texture statuses: ${textures}`).toBe(true);
  });

  test('on the 3D page the name in the top bar is readable in both themes', async ({ page }) => {
    // WCAG relative-luminance contrast between the brand name and the top bar behind it.
    const contrast = () =>
      page.evaluate(() => {
        // Handles both rgb(255 255 255) and color(srgb 1 1 1), which color-mix() computes to.
        const rgb = (c: string) => (c.match(/[\d.]+/g) ?? []).slice(0, 3).map((v) => Number(v) * (c.startsWith('color(') ? 255 : 1));
        const lum = ([r, g, b]: number[]) => {
          const f = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
          return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
        };
        const fg = lum(rgb(getComputedStyle(document.querySelector('mi-topbar .brand b')!).color));
        const bg = lum(rgb(getComputedStyle(document.querySelector('mi-topbar')!).backgroundColor));
        return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
      });
    for (const theme of ['light', 'dark']) {
      await page.addInitScript((t) => localStorage.setItem('nk:theme', t), theme);
      await page.goto('/universe/', { waitUntil: 'networkidle' });
      expect(await contrast(), `${theme} theme`).toBeGreaterThan(4.5);
    }
  });

  test('?play opens BYTE: ONE SHOT full screen and Eject closes it', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.fun-card [data-open-play]').click();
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
    await page.locator('.uni-list button', { hasText: 'Saakh' }).click();
    await expect(page.locator('[data-uni="title"]')).toContainText('Saakh');
  });

  test('on a phone the 3D view still shows the row of project buttons', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/universe/', { waitUntil: 'networkidle' });
    const buttons = page.locator('.uni-list button');
    await expect(buttons).toHaveCount(PROJECTS.length);
    const list = (await page.locator('.uni-list').boundingBox())!;
    const first = (await buttons.first().boundingBox())!;
    expect(list.height, 'the row is squeezed to nothing').toBeGreaterThanOrEqual(first.height);
    await buttons.last().click();
    await expect(page.locator('[data-uni="title"]')).toHaveText(PROJECTS.at(-1)!.title);
  });
});

/** The two designs of the house, each with its own walk-through served from this site. */
const HOUSES = [
  { slug: 'arunodaya', folder: 'house', label: 'Walk through the house', other: 'arunodaya-2' },
  { slug: 'arunodaya-2', folder: 'house-2', label: 'Walk through Arunodaya 2.0', other: 'arunodaya' },
];

test.describe('CANDY: the assistant on his PC', () => {
  test('home shows it as the latest project, on a full row of its own', async ({ page }) => {
    expect(PROJECTS.filter((p) => p.latest).map((p) => p.slug), 'exactly one project is the latest').toEqual(['candy']);
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('.hero-feature')).toHaveAttribute('href', './work/candy/');
    await expect(page.locator('.hero-feature')).toContainText('CANDY');
    const card = (await page.locator('.pgv-card[data-slug="candy"]').boundingBox())!;
    const grid = (await page.locator('.pgv-grid').boundingBox())!;
    expect(card.width, 'the card takes the whole row').toBeGreaterThan(grid.width - 4);
  });

  test('its case study plays the film and shows every screen', async ({ page }) => {
    const missing: string[] = [];
    page.on('response', (r) => { if (r.status() >= 400) missing.push(r.url()); });
    await page.goto('/work/candy/', { waitUntil: 'networkidle' });
    await page.locator('.cs-cover').scrollIntoViewIfNeeded();
    await expect.poll(() => page.locator('.cs-cover video').evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0.3);
    const shots = page.locator('.cs-shot img');
    await expect(shots).toHaveCount(7);
    for (const img of await shots.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth), await img.getAttribute('src') ?? '').toBe(1440);
    }
    expect(missing).toEqual([]);
  });

  test('a link to the code only shows once the repo is public', async ({ page }) => {
    const project = PROJECTS.find((p) => p.slug === 'candy')!;
    await page.goto('/work/candy/', { waitUntil: 'networkidle' });
    const code = page.locator('.cs-hero a', { hasText: 'View the code' });
    if (project.repoUrl!.startsWith('TODO')) await expect(code).toHaveCount(0);
    else await expect(code).toHaveAttribute('href', project.repoUrl!);
  });
});

test.describe('Arunodaya: the houses you can walk through', () => {
  test('home shows 2.0 beside the first house, each with its own way in', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const boxes = [];
    for (const h of HOUSES) {
      const card = page.locator(`.pgv-card[data-slug="${h.slug}"]`);
      await expect(card.locator('.pgv-demo')).toHaveAttribute('href', `./${h.folder}/`);
      await expect(card.locator('.pgv-demo')).toContainText(h.label);
      boxes.push((await card.boundingBox())!);
    }
    expect(Math.abs(boxes[0].y - boxes[1].y), 'the two houses are not in one row').toBeLessThan(2);
    expect(boxes[1].x, '2.0 stands to the right of the first design').toBeGreaterThan(boxes[0].x + boxes[0].width - 2);
  });

  test('each case study opens its own house and leads to the other design', async ({ page }) => {
    for (const h of HOUSES) {
      await page.goto(`/work/${h.slug}/`, { waitUntil: 'networkidle' });
      await expect(page.locator('.cs-hero .cta')).toHaveText(h.label);
      await expect(page.locator('.cs-hero .cta')).toHaveAttribute('href', `../../${h.folder}/`);
      await expect(page.locator('.cs-hero .cta-ghost', { hasText: 'design' })).toHaveAttribute('href', `../../work/${h.other}/`);
      await expect(page.locator('.cs-hero .cta-ghost', { hasText: 'View the code' })).toHaveAttribute('href', new RegExp(`/houses/${h.slug}$`));
      expect(existsSync(`houses/${h.slug}/README.md`)).toBe(true);
    }
  });

  test('the sitemap lists every case study and both houses', async ({ request }) => {
    const xml = await (await request.get('/sitemap.xml')).text();
    for (const p of PROJECTS) expect(xml).toContain(`<loc>${SITE.url}/work/${p.slug}/</loc>`);
    for (const h of HOUSES) expect(xml).toContain(`<loc>${SITE.url}/${h.folder}/</loc>`);
  });

  for (const h of HOUSES) {
    test(`/${h.folder}/ is complete: every file it needs is served, and nothing loads from another site`, async ({ request }) => {
      const html = await (await request.get(`/${h.folder}/`)).text();
      expect(html).toContain('<a class="home" href="../">');
      expect(html).toContain(`href="../work/${h.slug}/"`);
      expect(html).toContain(`<link rel="canonical" href="${SITE.url}/${h.folder}/">`);
      const loaded = [...html.matchAll(/<(?:script|link)\b[^>]*>/g)].map((m) => m[0]).filter((t) => !t.includes('rel="canonical"') && !t.includes('rel="icon"'));
      for (const tag of loaded) expect(tag).not.toMatch(/(?:src|href)="(?:https?:)?\/\//);
      for (const file of ['house.js', 'anek-latin.woff2', 'share.jpg']) expect((await request.get(`/${h.folder}/${file}`)).headers()['content-type'], file).not.toContain('text/html');
      // scene.json lists the size of every file it was built with; its own size changes when notes are reworded.
      const { bytes, rooms } = (await (await request.get(`/${h.folder}/scene.json`)).json()) as { bytes: Record<string, number>; rooms: object[] };
      const files = Object.entries(bytes).filter(([f]) => f !== 'scene.json');
      expect(files.length).toBeGreaterThan(30);
      for (const [file, size] of files) expect((await (await request.get(`/${h.folder}/${file}`)).body()).length, file).toBe(size);
      // Notes written to the owner of the plans are reworded for visitors.
      const notes = html.slice(html.indexOf('How this follows'), html.indexOf('Real-world objects'));
      expect(notes.length).toBeGreaterThan(500);
      expect(notes).not.toMatch(/\byours?\b/i);
      for (const r of rooms) expect(JSON.stringify(r)).not.toMatch(/\byours?\b|as you drew/i);
    });

    test(`/${h.folder}/ opens, lets you in and says where you are`, async ({ page }) => {
      test.setTimeout(240_000); // without a graphics card the first picture takes a while
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.setViewportSize({ width: 640, height: 360 });
      await page.goto(`/${h.folder}/?q=low`);
      await expect(page.locator('body')).toHaveAttribute('data-ui', 'start', { timeout: 180_000 });
      await expect(page.locator('a.home')).toBeVisible();
      await page.locator('#walkin').click();
      await expect(page.locator('body')).toHaveAttribute('data-ui', 'walk', { timeout: 60_000 });
      await expect(page.locator('#where')).toHaveText('Outside, east road', { timeout: 60_000 });
      expect(errors).toEqual([]);
    });

    test(`the film of ${h.slug} plays while in view and its button stops it`, async ({ page }) => {
      await page.goto(`/work/${h.slug}/`, { waitUntil: 'networkidle' });
      const button = page.locator('.cs-film-btn');
      const paused = () => page.locator('.cs-cover video').evaluate((v: HTMLVideoElement) => v.paused);
      await page.locator('.cs-cover').scrollIntoViewIfNeeded();
      await expect(button).toHaveText('Pause film');
      expect(await paused()).toBe(false);
      await button.click();
      await expect(button).toHaveText('Play film');
      expect(await paused()).toBe(true);
      // The visitor's choice holds after scrolling away and back.
      await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
      await page.locator('.cs-cover').scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      expect(await paused()).toBe(true);
    });
  }

  test('with reduced motion the film waits for the visitor', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/work/arunodaya-2/', { waitUntil: 'networkidle' });
    await page.locator('.cs-cover').scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    expect(await page.locator('.cs-cover video').evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    await page.locator('.cs-film-btn').click();
    await expect(page.locator('.cs-film-btn')).toHaveText('Pause film');
  });
});

test.describe('Byte companion (chat)', () => {
  const lastReply = (page: import('@playwright/test').Page) => page.locator('.bb-msg.is-bot:not(.is-typing)').last();
  const askByte = async (page: import('@playwright/test').Page, q: string) => {
    const before = await page.locator('.bb-msg.is-bot:not(.is-typing)').count();
    await page.fill('#bb-in', q);
    await page.keyboard.press('Enter');
    await expect(page.locator('.bb-msg.is-bot:not(.is-typing)')).toHaveCount(before + 1);
    return lastReply(page);
  };

  test('clicking Byte opens a chat where Byte asks what you want to know', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const btn = page.locator('.bb-btn');
    await expect(btn).toBeVisible();
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await expect(lastReply(page)).toContainText('What would you like to know about Nithin?');
    await expect(page.locator('.bb-chip')).toHaveCount(5);
    await expect(page.locator('#bb-in')).toBeFocused();

    await page.locator('.bb-chip', { hasText: 'Show me his projects' }).click();
    await expect(lastReply(page)).toContainText('Driver Mitra Taxi');
    await expect(lastReply(page)).toContainText('CipherGuard');

    await page.keyboard.press('Escape');
    await expect(page.locator('.bb-panel')).toBeHidden();
    await expect(btn).toBeFocused();
  });

  test('answers about a project, a technology, hiring and unknown questions', async ({ page }) => {
    await page.goto('/now/', { waitUntil: 'networkidle' });
    await page.locator('.bb-btn').click();
    await expect(lastReply(page)).toContainText('What would you like to know');

    const project = await askByte(page, 'tell me about cipherguard');
    await expect(project).toContainText('IPsec');
    await expect(project.locator('a', { hasText: 'Open CipherGuard' })).toHaveAttribute('href', /work\/cipherguard\/$/);

    // "The house" is answered with the newest design and a way to the first one.
    const house = await askByte(page, 'can I see the house?');
    await expect(house).toContainText('Arunodaya Residence 2.0');
    await expect(house.locator('a', { hasText: 'Walk through Arunodaya 2.0' })).toHaveAttribute('href', /\/house-2\/$/);
    await expect(house.locator('a', { hasText: 'See the first design' })).toHaveAttribute('href', /work\/arunodaya\/$/);

    await expect(await askByte(page, 'Does he use React?')).toContainText('Yes, he works with React');
    await expect(await askByte(page, 'how do I hire him')).toContainText('taking new projects');
    await expect(await askByte(page, 'qwzx plorf')).toContainText('not in my memory');
  });

  test('knows CANDY, by its name and by what it is', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.bb-btn').click();
    await expect(lastReply(page)).toContainText('What would you like to know');
    for (const q of ['tell me about candy', 'what is this voice assistant?', 'did he build a jarvis?']) {
      const reply = await askByte(page, q);
      await expect(reply, q).toContainText('works a Windows PC');
      await expect(reply.locator('a', { hasText: 'Open CANDY' }), q).toHaveAttribute('href', /work\/candy\/$/);
    }
  });

  test('the two designs of the house are not mixed up', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.bb-btn').click();
    await expect(lastReply(page)).toContainText('What would you like to know');
    for (const q of ['tell me about Arunodaya Residence 2.0', 'what is new in arunodaya 2.0.', 'show me the second house', 'is there a home theatre?']) {
      await expect((await askByte(page, q)).locator('a', { hasText: 'Open Arunodaya' }), q).toHaveAttribute('href', /work\/arunodaya-2\/$/);
    }
    for (const q of ['tell me about the first house', 'show me the first design', 'tell me about Arunodaya Residence']) {
      await expect((await askByte(page, q)).locator('a', { hasText: 'Open Arunodaya' }), q).toHaveAttribute('href', /work\/arunodaya\/$/);
    }
  });

  test('a price question gets the price answer, even when it names a house or a film', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.bb-btn').click();
    await expect(lastReply(page)).toContainText('What would you like to know');
    for (const q of ['I am a builder, what does a house walk-through cost?', 'how much for an ad film?']) {
      const reply = await askByte(page, q);
      await expect(reply, q).toContainText('fixed price');
      await expect(reply.locator('a', { hasText: 'Start a project' }), q).toHaveAttribute('href', /#contact$/);
    }
    await expect(await askByte(page, 'will the house run on a cheap phone?')).toContainText('Arunodaya Residence');
  });

  test('someone asking about their own house is offered the service, with the example and a way to start', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.bb-btn').click();
    await expect(lastReply(page)).toContainText('What would you like to know');
    for (const q of ['can he make a 3D walk-through of my house?', 'can he do this for our new villa', 'can he turn my floor plans into 3d']) {
      const reply = await askByte(page, q);
      await expect(reply, q).toContainText(SERVICES.find((s) => s.iconKey === 'house')!.description);
      await expect(reply.locator('a', { hasText: 'Walk through Arunodaya 2.0' }), q).toHaveAttribute('href', /\/house-2\/$/);
      await expect(reply.locator('a', { hasText: 'Walk through the house' }), q).toHaveAttribute('href', /\/house\/$/);
      await expect(reply.locator('a', { hasText: 'Start a project' }), q).toHaveAttribute('href', /#contact$/);
    }
    await expect(await askByte(page, 'can he redo my home page?')).not.toContainText('floor plans');
  });

  test('typed HTML is shown as text, never rendered', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.bb-btn').click();
    await expect(lastReply(page)).toContainText('What would you like to know');
    await askByte(page, '<img src=x onerror="window.__pwned=1">');
    await expect(page.locator('.bb-msg.is-me').last()).toHaveText('<img src=x onerror="window.__pwned=1">');
    expect(await page.locator('.bb-log img').count()).toBe(0);
    expect(await page.evaluate(() => (window as any).__pwned)).toBeUndefined();
  });

  test('no answer leaks TODO text or placeholder contact details', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.bb-btn').click();
    await expect(lastReply(page)).toContainText('What would you like to know');
    const questions = ['who is nithin', 'what does it cost', 'how does he work', 'what can he build', 'how do I hire him', ...PROJECTS.map((p) => `tell me about ${p.title}`)];
    for (const q of questions) {
      const text = (await (await askByte(page, q)).textContent()) ?? '';
      expect(text, q).not.toContain('TODO');
      expect(text, q).not.toContain('@example.com');
    }
  });

  test('is not shown on the game or the 3D view', async ({ page }) => {
    for (const path of ['/play/', '/universe/']) {
      await page.goto(path, { waitUntil: 'networkidle' });
      expect(await page.locator('.buddy').count(), path).toBe(0);
    }
  });
});

test.describe('Sky, scroll Byte and themed cursor', () => {
  const opacity = (page: import('@playwright/test').Page, sel: string) =>
    page.locator(sel).evaluate((el) => Number(getComputedStyle(el).opacity));

  test('light mode shows the sun and clouds, dark mode the moon and stars', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('nk:theme', 'light'));
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('.sky .sky-sun')).toHaveCount(1);
    // Phones, tablets and low-power machines get a lighter sky with four clouds instead of nine.
    expect(await page.locator('.sky .sky-cloud').count()).toBeGreaterThanOrEqual(4);
    await expect.poll(() => opacity(page, '.sky-day')).toBe(1);
    await expect.poll(() => opacity(page, '.sky-night')).toBe(0);
    // Only the visible sky exists, so the hidden one costs nothing.
    await expect(page.locator('.sky .sky-moon')).toHaveCount(0);

    await page.click('mi-topbar .theme-btn');
    await expect.poll(() => opacity(page, '.sky-night')).toBe(1);
    await expect.poll(() => opacity(page, '.sky-day')).toBe(0);
    await expect(page.locator('.sky .sky-moon')).toHaveCount(1);
    // After the cross-fade the day sky is removed.
    await expect(page.locator('.sky .sky-sun')).toHaveCount(0, { timeout: 3000 });
    // The sky never blocks clicks on the page.
    expect(await page.locator('.sky').evaluate((el) => getComputedStyle(el).pointerEvents)).toBe('none');
  });

  test('Byte walks down as the page scrolls and clicking it goes back to the top', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const bot = page.locator('.scroll-byte .sb-bot');
    await expect(bot).toBeVisible();
    const yAt = () => bot.evaluate((el) => el.getBoundingClientRect().top);
    const top = await yAt();

    await page.evaluate(() => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) / 2));
    await expect.poll(yAt).toBeGreaterThan(top + 100);
    await expect(bot).toHaveAttribute('aria-label', /Back to top \(\d+% scrolled\)/);

    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect.poll(() => page.locator('.sb-bot .sb-armR').evaluate((el) => getComputedStyle(el).animationName)).toContain('wave');

    await bot.click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(5);
  });

  test('pixel cursor follows the mouse, turns into a hand on links, and swaps its badge with the theme', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('nk:theme', 'light'));
    await page.goto('/', { waitUntil: 'networkidle' });
    const cur = page.locator('.pcur');
    expect(await page.locator('body').evaluate((el) => getComputedStyle(el).cursor)).toBe('none');

    await page.mouse.move(200, 600);
    await expect(cur).toBeVisible();
    await expect(cur).toHaveAttribute('data-shape', 'arrow');
    const box = await cur.boundingBox();
    expect(Math.abs(box!.x - 200)).toBeLessThan(2); // arrow tip sits on the pointer
    expect(Math.abs(box!.y - 600)).toBeLessThan(2);
    expect(box!.height).toBeGreaterThan(40); // bigger than a normal cursor
    await expect(cur.locator('.pc-arrow .pc-sun').first()).toBeVisible();

    const link = await page.locator('.hero-cta a').first().boundingBox();
    await page.mouse.move(link!.x + 20, link!.y + 20);
    await expect(cur).toHaveAttribute('data-shape', 'hand');

    await page.click('mi-topbar .theme-btn');
    await page.mouse.move(200, 600);
    await expect(cur.locator('.pc-arrow .pc-star').first()).toBeVisible();
    await expect(cur.locator('.pc-arrow .pc-sun').first()).toBeHidden();

    // Text fields keep the native text cursor.
    await page.locator('#cfs-name').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200); // smooth scrolling must settle before measuring
    const field = await page.locator('#cfs-name').boundingBox();
    await page.mouse.move(field!.x + 10, field!.y + 10);
    await page.mouse.move(field!.x + 14, field!.y + 12);
    await expect(cur).toBeHidden();
    expect(await page.locator('#cfs-name').evaluate((el) => getComputedStyle(el).cursor)).toBe('text');
  });

  test('the cursor leaves a visible, fading pixel path', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const points = () => page.locator('.ptrail').evaluate((c) => Number((c as HTMLCanvasElement).dataset.points ?? 0));
    for (let i = 0; i < 16; i++) await page.mouse.move(300 + i * 30, 400 + (i % 4) * 12);
    await expect.poll(points).toBeGreaterThan(10);
    await expect.poll(points, { timeout: 3000 }).toBe(0); // fades out after the mouse stops
  });

  test('reduced motion keeps the sky gently moving, without the path or shooting stars', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => localStorage.setItem('nk:theme', 'light'));
    await page.goto('/', { waitUntil: 'networkidle' });
    expect(await page.locator('.sky-cloud').first().evaluate((el) => getComputedStyle(el).animationName)).toBe('sky-drift');
    // Shooting stars live in the night sky.
    await page.click('mi-topbar .theme-btn');
    await expect(page.locator('.sky-shoot').first()).toBeAttached();
    expect(await page.locator('.sky-shoot').first().evaluate((el) => getComputedStyle(el).display)).toBe('none');
    for (let i = 0; i < 12; i++) await page.mouse.move(300 + i * 25, 400);
    expect(await page.locator('.ptrail').evaluate((c) => Number((c as HTMLCanvasElement).dataset.points ?? 0))).toBe(0);

    // The site's own switch overrides the OS setting.
    await page.keyboard.press('Control+k');
    await page.locator('dialog.palette input').fill('reduce motion');
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => document.documentElement.hasAttribute('data-reduced'))).toBe(false);
    expect(await page.locator('.sky-shoot').first().evaluate((el) => getComputedStyle(el).display)).not.toBe('none');
  });
});

test.describe('Opening animation', () => {
  test('Byte boots the portfolio, then the intro opens onto the page and remembers it played', async ({ page }) => {
    await page.goto('/?intro', { waitUntil: 'domcontentloaded' });
    const intro = page.locator('.intro');
    await expect(intro).toBeVisible();
    await expect(intro.locator('.intro-byte svg').first()).toBeVisible();
    await expect(intro.locator('.intro-name')).toHaveText(/Nithin\s*Kumar\s*U/);
    await expect(intro.locator('.intro-line')).toHaveText('Ready!', { timeout: 5000 });
    await expect(intro).toHaveCount(0, { timeout: 5000 });
    expect(await page.evaluate(() => sessionStorage.getItem('nk:intro'))).toBe('1');
    expect(await page.evaluate(() => document.documentElement.hasAttribute('data-intro'))).toBe(false);
    // Hero letters were paused behind the intro and run afterwards.
    expect(await page.locator('.hns-name .ch').first().evaluate((el) => getComputedStyle(el).animationPlayState)).toBe('running');
  });

  test('Escape skips the intro immediately', async ({ page }) => {
    await page.goto('/?intro', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.intro')).toBeVisible();
    const t0 = Date.now();
    await page.keyboard.press('Escape');
    await expect(page.locator('.intro')).toHaveCount(0);
    expect(Date.now() - t0).toBeLessThan(1500);
  });

  test('reduced motion gets the calm version (name visible, fades out, no iris)', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/?intro', { waitUntil: 'domcontentloaded' });
    expect(await page.evaluate(() => document.documentElement.dataset.intro)).toBe('calm');
    await expect.poll(() => page.locator('.intro-name span').first().evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1);
    await expect(page.locator('.intro')).toHaveCount(0, { timeout: 5000 });
  });

  test('never plays on the game or the 3D view', async ({ page }) => {
    for (const path of ['/universe/?intro', '/play/?intro']) {
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(await page.locator('.intro').count(), path).toBe(0);
    }
  });
});

test.describe('Animations on devices that ask for reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  const reduced = (page: import('@playwright/test').Page) => page.evaluate(() => document.documentElement.hasAttribute('data-reduced'));
  const moves = (page: import('@playwright/test').Page, sel: string) =>
    page.locator(sel).first().evaluate(async (el) => {
      const a = getComputedStyle(el).transform;
      await new Promise((r) => setTimeout(r, 900));
      return getComputedStyle(el).transform !== a;
    });

  test('the sky stays gently alive before the visitor chooses', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('nk:theme', 'light'));
    await page.goto('/', { waitUntil: 'networkidle' });
    expect(await reduced(page)).toBe(true);
    expect(await moves(page, '.sky-cloud')).toBe(true);
  });

  test('"Turn animations on" restores full motion and is remembered', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('nk:theme', 'light'));
    await page.goto('/', { waitUntil: 'networkidle' });
    const prompt = page.locator('.motion-prompt');
    await expect(prompt).toBeVisible();
    await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle' }), prompt.locator('.mp-on').click()]);
    expect(await reduced(page)).toBe(false);
    await expect(page.locator('.motion-prompt')).toHaveCount(0);
    expect(await page.locator('.hns-name .ch').first().evaluate((el) => getComputedStyle(el).animationName)).toBe('hns-rise');
    expect(await moves(page, '.sky-core')).toBe(true);
    await page.mouse.move(600, 400); await page.mouse.move(700, 420); await page.mouse.move(820, 440);
    await expect.poll(() => page.locator('.ptrail').evaluate((c) => Number((c as HTMLCanvasElement).dataset.points ?? 0))).toBeGreaterThan(0);

    await page.reload({ waitUntil: 'networkidle' });
    expect(await reduced(page)).toBe(false);
    await expect(page.locator('.motion-prompt')).toHaveCount(0);
  });

  test('"Keep it calm" is remembered too', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.motion-prompt .mp-calm').click();
    await expect(page.locator('.motion-prompt')).toHaveCount(0);
    await page.reload({ waitUntil: 'networkidle' });
    expect(await reduced(page)).toBe(true);
    await expect(page.locator('.motion-prompt')).toHaveCount(0);
  });

  test('the 3D planets orbit once full motion is chosen, whatever the OS says', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('nk:reduced', '0'));
    await page.goto('/universe/', { waitUntil: 'networkidle' });
    const shot = () => page.locator('.uni-canvas').screenshot();
    const a = await shot();
    await page.waitForTimeout(1200);
    expect(Buffer.compare(a, await shot())).not.toBe(0);
  });
});

test.describe('No stray motion-credit tags', () => {
  test('hovering an animated element does not pop up a "uses ANIM" tag', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.hns-name').hover();
    await page.waitForTimeout(900);
    expect(await page.locator('.uses-chip').count()).toBe(0);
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
