import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';

test('the centered résumé preview is lazy, zoomable and downloads the original PDF', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('link', { name: 'View résumé', exact: true });
  const viewer = page.locator('#resume-viewer');
  const preview = viewer.locator('img');
  await expect(trigger).toHaveAttribute('href', '/resume.pdf');
  await expect(preview).not.toHaveAttribute('src', /.+/);
  await trigger.click();
  await expect(viewer).toBeVisible();
  await expect(viewer).toHaveAccessibleName('Résumé');
  await expect(viewer.getByRole('button', { name: 'Close résumé' })).toBeFocused();
  await expect(viewer.locator('.paper a')).toHaveCount(17);
  await expect(viewer.locator('#resume-text')).toContainText('Yash Chauhan');
  await expect(viewer.getByRole('link', { name: 'Open PDF in a new tab' })).toHaveAttribute('target', '_blank');
  await preview.evaluate((el: HTMLImageElement) => el.decode());
  await viewer.evaluate(async (el) => Promise.all(el.getAnimations().map((animation) => animation.finished)));
  const bounds = await viewer.boundingBox();
  expect(bounds!.width + bounds!.x * 2).toBeCloseTo(page.viewportSize()!.width, 0);
  expect(bounds!.height + bounds!.y * 2).toBeCloseTo(page.viewportSize()!.height, 0);
  const pane = viewer.locator('.paper-scroll');
  const startWidth = await preview.evaluate((el) => el.clientWidth);
  await viewer.getByRole('button', { name: 'Zoom in' }).click();
  await expect(viewer.locator('.scale')).toHaveText('125%');
  expect(await preview.evaluate((el) => el.clientWidth)).toBeGreaterThan(startWidth);
  expect(await pane.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  await viewer.getByRole('button', { name: 'Fit to width' }).click();
  await expect(viewer.getByRole('button', { name: 'Zoom out' })).toBeDisabled();
  await viewer.getByRole('button', { name: 'Links' }).click();
  const links = viewer.getByRole('navigation', { name: 'Résumé links' });
  await expect(links.getByRole('link')).toHaveCount(17);
  await expect(links.getByRole('link', { name: 'Pulse on GitHub' })).toHaveAttribute('href', 'https://github.com/yash-vks-chauhan/Pulse');
  await viewer.getByRole('button', { name: 'Back to résumé' }).click();
  await expect(preview).toBeVisible();
  const saved = page.waitForEvent('download');
  await viewer.getByRole('link', { name: 'Download PDF' }).click();
  const download = await saved;
  expect(download.suggestedFilename()).toBe('Yash_Chauhan_Final_SDE_Resume.pdf');
  expect(fs.readFileSync(await download.path())).toEqual(fs.readFileSync('public/resume.pdf'));
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page).toHaveURL(/\/$/);
});

test('the header, footer, contact card and command palette all open the same viewer', async ({ page }) => {
  await page.goto('/');
  const viewer = page.locator('#resume-viewer');
  const links = page.locator('a[href="/resume.pdf"]:visible').filter({ hasNotText: 'View résumé' });
  const count = await links.count();
  expect(count).toBeGreaterThanOrEqual(page.viewportSize()!.width < 768 ? 2 : 4);
  for (let i = 0; i < count; i++) {
    await links.nth(i).click();
    await expect(viewer).toBeVisible();
    await page.mouse.click(2, 2);
    await expect(viewer).toBeHidden();
  }
  await page.waitForSelector('astro-island[component-url*="/Shell."]:not([ssr])', { state: 'attached' });
  await page.keyboard.press('Control+k');
  await page.getByRole('combobox').fill('resume');
  await page.keyboard.press('Enter');
  await expect(viewer).toBeVisible();
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog')).toHaveCount(1);
  await viewer.getByRole('button', { name: 'Close résumé' }).click();
  await expect(viewer).toBeHidden();
});

for (const colorScheme of ['light', 'dark'] as const) {
  test('the résumé is accessible in ' + colorScheme + ' mode', async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.goto('/work');
    await page.getByRole('link', { name: 'Résumé', exact: true }).first().click();
    await expect(page.locator('.paper a').first()).toBeAttached();
    for (const list of [false, true]) {
      if (list) await page.getByRole('button', { name: 'Links', exact: true }).click();
      const results = await new AxeBuilder({ page }).include('#resume-viewer').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([]);
    }
  });
}

test('the Gridee source opens the résumé after the source sheet closes', async ({ page }) => {
  await page.goto('/');
  await page.waitForSelector('astro-island[component-url*="/Shell."]:not([ssr])', { state: 'attached' });
  const widget = page.locator('[data-cite="gridee-downloads"]:visible').first();
  await widget.click();
  await page.getByRole('dialog').getByRole('link', { name: 'View résumé' }).click();
  await expect(page.locator('#resume-viewer')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(widget).toBeFocused();
});
