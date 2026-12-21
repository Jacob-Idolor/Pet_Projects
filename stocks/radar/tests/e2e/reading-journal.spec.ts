import { expect, test, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.use({ javaScriptEnabled: false, reducedMotion: 'reduce' });

test('follow the homepage to the current read, audiobook and earlier journal entries', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Reading journal & bookshelf' }).click();
  await expect(page).toHaveURL(/\/reading$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Reading journal');

  const book = page.getByRole('heading', { level: 2, name: 'The Way of Kings' });
  const audio = page.getByRole('heading', { level: 2, name: 'Morning Star' });
  const progress = page.locator('progress:visible');
  await expect(book).toBeVisible();
  await expect(progress).toHaveAttribute('value', '295');
  await expect(progress).toHaveAttribute('max', '1008');
  await page.locator('label').filter({ hasText: 'Listening' }).click();
  await expect(audio).toBeVisible();
  await expect(book).toBeHidden();
  await page.locator('label').filter({ hasText: 'Reading' }).click();
  await expect(book).toBeVisible();
  await expect(audio).toBeHidden();

  const entries = page.locator('.entries details[name="journal"]');
  await expect(entries).toHaveCount(3);
  await expect(entries.first()).toHaveAttribute('open');
  await entries.last().locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(entries.first()).not.toHaveAttribute('open');
  await expect(entries.last().locator('a[href="https://youtube.com/shorts/5s5W5D6s1lI"]')).toBeVisible();
});

test('each title uses one local cover across the shelf, book details and current selections', async ({ page }) => {
  await page.goto('/reading');
  const covers = new Map<string, string>();
  const books = page.locator('#bookshelf button[aria-haspopup="dialog"]');
  await expect(books).toHaveCount(20);

  async function coverSource(container: Locator) {
    const image = container.locator('img:visible');
    await expect(image).toBeVisible();
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((img: HTMLImageElement) => img.decode());
    const src = await image.getAttribute('src') ?? '';
    expect(src).toMatch(/^\/images\/books\/[\w-]+\.webp$/);
    return src;
  }

  for (const book of await books.all()) {
    const title = await book.locator('strong').innerText();
    const src = await coverSource(book);
    covers.set(title, src);
    await book.click();
    const dialog = page.getByRole('dialog', { name: title, exact: true });
    expect(await coverSource(dialog), title).toBe(src);
    await expect(dialog.locator('figcaption')).toHaveText(/^ISBN 97[89]\d{10}$/);
    await page.keyboard.press('Escape');
  }
  expect(new Set(covers.values()).size).toBe(20);

  const current = page.getByRole('region', { name: 'Current books' });
  for (const mode of ['Reading', 'Listening']) {
    await current.locator('label').filter({ hasText: mode }).click();
    const title = await current.getByRole('heading').innerText();
    expect(await coverSource(current), title).toBe(covers.get(title));
  }
});

test('keyboard readers can change the shelf layout, open a book and dismiss it with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/reading#bookshelf');
  const shelf = page.locator('#bookshelf');
  const firstBook = shelf.locator('li:visible').first();
  const grid = shelf.getByRole('radio', { name: 'Grid view' });
  const list = shelf.getByRole('radio', { name: 'List view' });
  await expect(grid).toBeChecked();
  const gridWidth = await firstBook.evaluate(item => item.clientWidth);
  await grid.focus();
  await page.keyboard.press('ArrowRight');
  await expect(list).toBeChecked();
  await expect.poll(() => firstBook.evaluate(item => item.clientWidth)).toBeGreaterThan(gridWidth);

  const trigger = shelf.getByRole('button', { name: /Morning Star/ });
  const dialog = page.getByRole('dialog', { name: 'Morning Star' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('a[href^="https://www.penguinrandomhouse.com/books/221584/"]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(list).toBeChecked();
});

test('narrow screens can filter the bookshelf, inspect a book and restore the full shelf', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/reading#bookshelf');
  const shelf = page.locator('#bookshelf');
  const books = shelf.locator('li:visible');
  await expect(books).toHaveCount(20);
  for (const [filter, count, title] of [
    ['Current', 2, 'Morning Star'],
    ['Fantasy', 5, 'The Way of Kings'],
    ['Science fiction', 5, 'Dune Messiah'],
    ['Reflection', 8, 'Mastery'],
    ['LitRPG', 2, 'The Gate of the Feral Gods'],
    ['All', 20, 'Morning Star'],
  ] as const) {
    const label = shelf.locator('label').filter({ hasText: filter });
    await expect(label).toContainText(String(count));
    await label.click();
    await expect(books).toHaveCount(count);
    await expect(shelf.getByRole('button', { name: title })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await shelf.getByRole('button', { name: /Morning Star/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Morning Star' });
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth && el.clientWidth <= innerWidth)).toBe(true);
  await dialog.getByRole('button', { name: /Close/ }).click();
  await expect(dialog).toBeHidden();
});

test.describe('Dark mode accessibility', () => {
  // Axe needs JavaScript to run its audit. The interaction tests above run without it.
  test.use({ javaScriptEnabled: true, colorScheme: 'dark' });

  test('audit the listening panel and an open book', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/reading');
    await page.getByRole('radio', { name: 'Reading', exact: true }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('heading', { name: 'Morning Star' })).toBeVisible();
    await expect(page.locator('progress')).toBeHidden();
    const analyze = () => new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect((await analyze()).violations).toEqual([]);
    await page.getByRole('button', { name: /The Name of the Wind/ }).click();
    const dialog = page.getByRole('dialog', { name: 'The Name of the Wind' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link', { name: /Watch the original vote/ })).toBeVisible();
    expect((await analyze()).violations).toEqual([]);
  });
});
