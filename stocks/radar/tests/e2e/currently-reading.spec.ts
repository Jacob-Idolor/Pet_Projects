import { test, expect } from '@playwright/test';

for (const width of [320, 390, 1440]) {
  test(`current read is accessible without scripts at ${width}px`, async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width, height: 900 } });
    const baseURL = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4321';
    await page.goto(baseURL + '/about');
    await page.getByRole('link', { name: "See what I'm reading now", exact: true }).click();
    await expect(page).toHaveURL(/#currently-reading$/);
    const shelf = page.getByRole('region', { name: 'Reading & listening', exact: true });
    await expect(shelf).toBeVisible();
    await expect(shelf.getByRole('heading', { name: 'The Way of Kings', exact: true })).toBeVisible();
    await expect(shelf).toContainText('Brandon Sanderson');
    const audiobook = shelf.getByRole('listitem').filter({ has: page.getByRole('heading', { name: 'Morning Star', exact: true }) });
    await expect(audiobook).toContainText('Listening');
    await expect(audiobook).toContainText('Pierce Brown');
    const audioCover = audiobook.getByRole('img', { name: 'Cover of Morning Star' });
    await expect(audioCover).toHaveAttribute('src', '/images/books/morning-star.webp');
    await expect(audiobook).toContainText('Del Rey paperback cover');
    await expect(shelf).toContainText('Audience pick');
    await expect(shelf.getByRole('link', { name: /More books on Goodreads/ })).toHaveAttribute('href', 'https://www.goodreads.com/user/show/109460896-jacob');
    await expect(shelf.getByRole('link', { name: /About the book The Way of Kings/ })).toHaveAttribute('href', 'https://www.brandonsanderson.com/pages/wok');
    const cover = shelf.getByRole('img', { name: 'Cover of The Way of Kings' });
    await expect(cover).toBeVisible();
    await expect(cover).toHaveAttribute('src', '/images/books/the-way-of-kings.webp');
    await cover.scrollIntoViewIfNeeded();
    await expect.poll(() => cover.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBe(320);
    await expect(shelf).toContainText('Cover art by Michael Whelan');
    await expect(shelf.locator('iframe, script')).toHaveCount(0);
    const dimensions = await page.locator('html').evaluate(el => [el.scrollWidth, el.clientWidth]);
    expect(dimensions[0]).toBeLessThanOrEqual(dimensions[1] + 1);
    await page.close();
  });
}
