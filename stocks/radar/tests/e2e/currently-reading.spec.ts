import { test, expect } from '@playwright/test';

for (const width of [320, 390, 1440]) {
  test(`current read is accessible without scripts at ${width}px`, async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width, height: 900 } });
    const baseURL = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4321';
    await page.goto(baseURL + '/about');
    await page.getByRole('link', { name: "See what I'm reading now", exact: true }).click();
    await expect(page).toHaveURL(/#currently-reading$/);
    const shelf = page.getByRole('region', { name: 'Currently reading', exact: true });
    await expect(shelf).toBeVisible();
    await expect(shelf.getByRole('heading', { name: 'The Way of Kings', exact: true })).toBeVisible();
    await expect(shelf).toContainText('Brandon Sanderson');
    await expect(shelf).toContainText('Audience pick');
    await expect(shelf.getByRole('link', { name: /More books on Goodreads/ })).toHaveAttribute('href', 'https://www.goodreads.com/user/show/109460896-jacob');
    await expect(shelf.getByRole('link', { name: /About the book/ })).toHaveAttribute('href', 'https://www.brandonsanderson.com/pages/wok');
    await expect(shelf.locator('iframe, script, img')).toHaveCount(0);
    const dimensions = await page.locator('html').evaluate(el => [el.scrollWidth, el.clientWidth]);
    expect(dimensions[0]).toBeLessThanOrEqual(dimensions[1] + 1);
    await page.close();
  });
}
