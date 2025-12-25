import {test, expect, Locator } from '@playwright/test';
import { link } from 'fs';

// to read the input value - we can use .inputValue() method

test("actions", async ({page}) =>{
    await page.goto("https://www.sky.com/");
    const frame=page.frameLocator('iframe[title="SP Consent Message"]');
    await frame.getByRole("button", {name: "Accept all"}).click();
    await page.getByRole('link', { name: 'Sky TV' }).click();
    const iframe=page.frameLocator('iframe[title="SP Consent Message"]');
    await iframe.getByRole("button", {name: "Accept all"}).click();
    await page.getByText("Get Started").click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.locator('label:has-text("24 months")').click();
    await page.locator('button[aria-label="Add Sky Essential TV"]').click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForTimeout(3000);
})