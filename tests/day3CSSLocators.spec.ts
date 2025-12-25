import { test, expect, Locator} from "@playwright/test";

// id- CSS locator - #idvalue
test("CSS locator with id", async ({page}) =>{
    await page.goto("https://www.sky.com/");
    await expect(page.locator("#masthead-header")).toBeVisible();
})
// class - CSS locator - .classvalue 
test("CSS locator with class", async ({page}) =>{
    await page.goto("https://www.sky.com/");
    const frame=page.frameLocator('iframe[title="SP Consent Message"]');
    await frame.getByRole("button", {name: "Accept all"}).click();
    await page.locator(".search-toggle").click();
     // here added tag name <main> 
})



