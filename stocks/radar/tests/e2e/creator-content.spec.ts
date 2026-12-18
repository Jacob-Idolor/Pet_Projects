// Prepared for coordinated Chrome QA; do not launch while another task owns Chrome.
import { test, expect } from '@playwright/test';

for (const [width, height] of [[320, 568], [390, 844], [768, 1024], [1280, 720], [1440, 900]]) {
  test(`the reading update image and watch action fit the first screen at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const feature = page.getByRole('region', { name: 'The Way of Kings: Page 295 Update', exact: true });
    const heading = feature.getByRole('heading', { level: 1 });
    await expect(heading).toContainText('You picked the book.');
    await expect(heading).toContainText('I’m 295 pages in.');
    const watch = feature.getByRole('link', { name: /^Watch my reading update/ });
    await expect(watch).toHaveAttribute('href', 'https://www.youtube.com/shorts/wye6T4tjHm0');
    await expect(watch).toHaveAttribute('target', '_blank');
    await expect(watch).toHaveAttribute('rel', 'noopener noreferrer');
    const image = watch.getByRole('img', { name: /The Way of Kings: Page 295 reading update cover/ });
    await expect(image).toHaveAttribute('src', /\/_astro\/.+\.webp/);
    await expect(image).toHaveAttribute('loading', 'eager');
    await expect(image).toHaveAttribute('fetchpriority', 'high');
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    await expect(image).toHaveCSS('object-fit', 'cover');
    expect(await image.evaluate(el => el.clientWidth > el.clientHeight)).toBe(true);
    await expect(image).toBeInViewport({ ratio: 1 });
    await expect(watch).toBeInViewport({ ratio: 1 });
    await page.screenshot({ path: `test-results/home-first-screen-${width}.png` });
    await feature.screenshot({ path: `test-results/reading-shelf-chrome-${width}.png` });
  });
}

test('earlier book vote and public video links render without embeds', async ({ page }) => {
  await page.goto('/');
  const vote = page.locator('details').filter({ hasText: 'Earlier: Pick My Next Book' });
  const earlier = vote.locator('summary');
  await expect(vote.getByRole('link')).toHaveCount(0);
  await earlier.click();
  await expect(vote.getByRole('link', { name: /Facebook/ })).toHaveAttribute('href', 'https://www.facebook.com/reel/1177645378281616');
  await expect(vote.getByRole('link')).toHaveCount(4);
  await earlier.click();
  await expect(vote.getByRole('link')).toHaveCount(0);
  await expect(page.locator('#recent-videos article')).toHaveCount(3);
  await expect(page.locator('iframe, form, script[src]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://stockswatch.cc/social/j-sol-share.png');
  await page.goto('/social/j-sol-share.png');
  await page.screenshot({ path: 'test-results/share-image-chrome.png' });
});

test('Threads is prominent and has only one profile card on Links', async ({ page }) => {
  const profile = 'https://www.threads.com/@jakejustjacob';
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const quickLink = page.locator('#book-vote').getByRole('link', { name: /Follow along on Threads/ });
    await expect(quickLink).toBeVisible();
    await expect(quickLink).toHaveAttribute('href', profile);
    await expect(quickLink).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(page.locator('#watch').getByRole('link', { name: /Threads/ })).toHaveAttribute('href', profile);
  }
  await page.goto('/links#watch');
  const threads = page.getByRole('link', { name: /Threads/ });
  await expect(threads).toHaveCount(1);
  await expect(threads).toHaveAttribute('href', profile);
});

test('the X profile is a plain external link on Home and Links', async ({ page }) => {
  const profile = 'https://x.com/ItsJSol';
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const homeCard = page.locator(`#watch a[href="${profile}"]`);
    await expect(homeCard).toBeVisible();
    await expect(homeCard).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(page.locator(`a[href="${profile}"]`)).toHaveCount(1);
  }
  await page.goto('/links#watch');
  const card = page.locator(`#watch a[href="${profile}"]`);
  await expect(card).toHaveCount(1);
  await expect(card).toBeVisible();
  await expect(card).toHaveAttribute('rel', 'noopener noreferrer');
});

test('shared responsive navigation preserves Stories and Watch anchors', async ({ page }) => {
  await page.goto('/');
  for (const [label, href] of [['Stories', '/#stories'], ['Watch', '/#recent-videos']]) {
    await expect(page.locator('.primary-navigation').getByRole('link', { name: label, exact: true })).toHaveAttribute('href', href);
  }
});

test('creator About context precedes preserved engineering and consulting', async ({ page }) => {
  await page.goto('/about');
  await expect(page.locator('.about-intro')).toContainText('Books, personal reflections, gaming');
  await expect(page.getByRole('heading', { name: 'Engineering & consulting' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Why stockswatch/i })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: /What I.m reading and writing/ })).toBeVisible();
  await expect(page.locator('#profiles a[href="https://www.facebook.com/profile.php?id=61596047859545"]')).toHaveCount(1);
  await expect(page.locator('.about-story a[href="/consulting"]')).toHaveCount(1);
});

for (const width of [320, 390, 768]) {
  test(`visible mobile anchors focus unobscured targets repeatedly at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const navigation = page.getByRole('navigation', { name: 'Primary' });
    await expect(page.locator('[popover], .menu-toggle')).toHaveCount(0);
    for (const [label, id] of [['Stories', 'stories'], ['Watch', 'recent-videos'], ['Stories', 'stories'], ['Watch', 'recent-videos']]) {
      const link = navigation.getByRole('link', { name: label, exact: true });
      await expect(link).toBeVisible();
      const size = await link.boundingBox();
      expect(size?.height).toBeGreaterThanOrEqual(44);
      await link.click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      const target = page.locator(`#${id}`);
      await expect(target).toBeFocused();
      await expect(target).toBeInViewport();
      const geometry = await target.boundingBox();
      expect(geometry?.y).toBeGreaterThanOrEqual(0);
      await page.screenshot({ path: `test-results/mobile-anchor-${id}-${width}.png` });
    }
  });
}
