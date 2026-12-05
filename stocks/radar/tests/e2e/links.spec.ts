import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('referral journey works by keyboard without JavaScript and discloses the benefit before leaving', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Links', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/links$/);
  const referral = page.getByRole('article', { name: 'HSA Store' });
  await expect(referral).toContainText('Personal referral');
  await expect(referral).toContainText('I may receive HSA Store loyalty points from qualifying purchases');
  const link = referral.getByRole('link', { name: 'Visit HSA Store' });
  await expect(link).toHaveAttribute('href', 'https://bit.ly/4fbaglj');
  await expect(link).toHaveAttribute('rel', 'sponsored noopener noreferrer');
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAccessibleDescription(/loyalty points/);
  const whoop = page.getByRole('article', { name: 'WHOOP', exact: true });
  await expect(whoop).toContainText('Eligible new members can get one month free');
  await expect(whoop).toContainText('Opens WHOOP in a new tab');
  const whoopLink = whoop.getByRole('link', { name: 'Join WHOOP' });
  await expect(whoopLink).toHaveAttribute('href', 'https://join.whoop.com/EA0BF43A');
  await expect(whoopLink).toHaveAttribute('rel', 'sponsored noopener noreferrer');
  await expect(whoopLink).toHaveAccessibleDescription(/WHOOP membership credit/);
  const labs = page.getByRole('article', { name: 'WHOOP Advanced Labs', exact: true });
  await expect(labs).toContainText('free Basic Health Panel');
  await expect(labs).toContainText('$69 off another test');
  const labsLink = labs.getByRole('link', { name: 'View WHOOP Advanced Labs' });
  await expect(labsLink).toHaveAttribute('href', 'https://shop.whoop.com/advanced-labs/panels?referral=DC6F86D4FC');
  await expect(labsLink).toHaveAttribute('rel', 'sponsored noopener noreferrer');
  await expect(labsLink).toHaveAttribute('target', '_blank');
  await expect(labsLink).toHaveAccessibleDescription(/may receive a benefit/);
  const brick = page.getByRole('article', { name: 'Brick', exact: true });
  await expect(brick).toContainText('Personal referral');
  await expect(brick).toContainText('10% off eligible purchases');
  const brickLink = brick.getByRole('link', { name: 'Get 10% off Brick' });
  await expect(brickLink).toHaveAttribute('href', 'https://www.getbrick.app/Referral73520');
  await expect(brickLink).toHaveAttribute('rel', 'sponsored noopener noreferrer');
  await expect(brickLink).toHaveAttribute('target', '_blank');
  await expect(brickLink).toHaveAccessibleDescription(/may receive a reward/);
  await expect(page.locator('form, iframe, script[src]')).toHaveCount(0);
  await expect(page.locator('a[href*="snapchat"]')).toHaveCount(0);
  await context.close();
});

for (const width of [320, 390, 1440]) {
  test(`referral hub is accessible and usable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/links');
    await expect(page.locator('.primary-navigation a[href="/links"]')).toHaveAttribute('aria-current', 'page');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(result.violations).toEqual([]);
    await page.screenshot({ path: `test-results/links-${width}.png`, fullPage: true });
  });
}

test('Tiny Desk jump link reaches five official YouTube destinations without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/links');
    await page.getByRole('link', { name: 'Tiny Desk', exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/links#tiny-desk$/);
    const picks = page.getByRole('region', { name: 'My Tiny Desk Picks' });
    await expect(picks.getByRole('link')).toHaveCount(5);
    for (const [artist, video] of [
      ['Isaiah Rashad', 'kVzaq0RRYPQ'],
      ['Usher', 'up8ODGFWgFg'],
      ['Daniel Caesar', 'PBKa-AAy_vo'],
      ['Mac Miller', 'QrR_gm6RqCo'],
      ['Charlie Wilson', 'J3jUEB7qmt8'],
    ]) {
      const link = picks.getByRole('link', { name: new RegExp(artist) });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', 'https://www.youtube.com/watch?v=' + video);
    }
  } finally {
    await context.close();
  }
});

test('video references link to the exact items without affiliate parameters', async ({ page }) => {
  await page.goto('/links');
  const jump = page.getByRole('link', { name: 'From my videos', exact: true });
  await jump.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/links#video-references$/);
  const references = page.getByRole('region', { name: 'From my videos' });
  await expect(references.getByRole('link', { name: /Vbewo amber glasses/ }))
    .toHaveAttribute('href', 'https://www.amazon.com/dp/B0F9VBTGS3');
  await expect(references.getByRole('link', { name: /Living in Survival vs. Living in Creation/ }))
    .toHaveAttribute('href', 'https://www.youtube.com/watch?v=MtimAuhyP-M');
});


test('Random Finds works without JavaScript and points to five direct destinations', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/links');
    await page.getByRole('link', { name: 'Random Finds', exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/links#random-finds$/);
    const finds = page.getByRole('region', { name: 'Random Finds' });
    await expect(finds.getByRole('link')).toHaveCount(5);
    for (const [name, href] of [
      ['Jellykit Caption Formatter', 'https://jellykit.site/tools/caption-formatter/'],
      ['The Daily Lineup', 'https://playdailylineup.com/'],
      ['One in a Krillion', 'https://krillion.io/'],
      ['OsirisAI', 'https://osirisai.live/'],
      ['God’s Eye View', 'https://github.com/bilawalsidhu/gods-eye-view'],
    ]) {
      const link = finds.getByRole('link', { name: new RegExp(name) });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', href);
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  } finally {
    await context.close();
  }
});
