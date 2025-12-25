import { test, expect } from '@playwright/test';

//Locators
// 1. Page.getByaltText
test('is logo visible', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    const logo = page.getByAltText('Amazon');
    await expect(logo).toBeVisible();
});

// 2. Page.getByText
test('is text visible', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    const text = page.getByText('Hello, sign in');
    await expect(text).toBeVisible();
});

// 3. Page.getByRole
test('is search box visible', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    await page.getByRole('combobox', { name: 'Search' }).click();
    await expect(page.getByRole('combobox', { name: 'Search' })).toBeVisible();
    await page.locator('#twotabsearchtextbox').fill('iphone');
});

