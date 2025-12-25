import { test, expect } from '@playwright/test';

test('sample title', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    console.log("context:", await page.title());
    await expect(page).toHaveTitle(/Online Shopping site/);
});



