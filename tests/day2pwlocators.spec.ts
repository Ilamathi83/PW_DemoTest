import { test, expect, Locator } from '@playwright/test';

//alt text locator - When working with img and area elements that use an alt text.
test("Verify the image", async ({page}) =>{
    await page.goto("https://www.sky.com/");
    const image: Locator = page.getByAltText("A League of Their Own");
    //case insensitive - to ignore the case we can use / at start and end -- above statement can be written as (\s is for space)
    //const image: Locator = page.getByAltText(/a\s+league\s+of\s+their\s+own/i); or just give the space directly i.e., /a league of their own/i
    await expect(image).toBeVisible();
     
})

//Role locator - to locate any text on the page
test("accept cookies", async ({page}) =>{
    await page.goto("https://www.sky.com/");
    const frame=page.frameLocator('iframe[title="SP Consent Message"]');
    //await expect(page.getByRole("button", {name: "Accept all"})).toBeVisible();
    await frame.getByRole("button", {name: "Accept all"}).click();
})
//Text locator - to locate any element with test id attribute
test("Text locator", async ({page}) =>{
    await page.goto("https://www.sky.com/");
    const frame=page.frameLocator('iframe[title="SP Consent Message"]');
    await frame.getByRole("button", {name: "Accept all"}).click();
    await page.getByText(/get that sky feeling with essential tv/i).click();
    await expect(page.getByText(/sky deals/i)).toBeVisible();
}) 

test("sample locator", async ({page}) =>{
    await page.goto("https://www.sky.com/");
    const frame=page.frameLocator('iframe[title="SP Consent Message"]');
    await frame.getByRole("button", {name: "Accept all"}).click();
    await page.getByRole("link", {name: 'Mobile'}).nth(1).click();
    await expect(page.getByRole("heading", {name: /mobile phone deals/i})).toBeVisible();
    
}) 


// placeholder
test("fill values in search box", async ({page}) =>{
    await page.goto("https://www.sky.com/");
    const frame=page.frameLocator('iframe[title="SP Consent Message"]');
    await frame.getByRole("button", {name: "Accept all"}).click();
    await page.getByRole('button', { name: 'Open Search' }).click();
    await page.getByPlaceholder('Enter your search').fill('iphone');
})