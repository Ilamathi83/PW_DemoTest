import { test, expect } from '@playwright/test';

test("Verify the title", async ({page}) =>{
    await page.goto("https://www.sky.com/")
    await expect(page).toHaveTitle(/sky/i);
    console.log("Full title of the page is : ", await page.title());
})