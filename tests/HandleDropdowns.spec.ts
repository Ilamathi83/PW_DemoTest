import {test, expect, Locator } from '@playwright/test';

//Verify Product Sorting and Information Retrieval
test("Verify Product Sorting and Information Retrieval", async ({page}) =>{
    await page.goto("https://bstackdemo.com/");

    // select dropdown box
    await page.locator('select').click();

    // verify the dropdown is displayed and enabled
    await expect(page.locator('select')).toBeVisible();
    await expect(page.locator('select')).toBeEnabled();

    // select "Price: High to Low" option
    await page.locator('select').selectOption('lowestprice');

    // retrieve the list of product price elements and print product prices
    const prices = await page.locator('.val').allTextContents();
    console.log("Product Prices after sorting (Low to High): ", prices);

    // retrieve the list of product price elements and print product names
    const names = await page.locator('.shelf-item__title').allTextContents();
    console.log("Product Names after sorting (Low to High): ", names);

    //Verify Product names and their prices count are equal.
    expect(prices.length).toEqual(names.length);

    //Print each product name along with its corresponding price in the console
    for(let i=0; i<prices.length; i++){
        console.log(`${names[i]} : ${prices[i]}`);
    }

    //Access the first element of the product prices list and the first element of the product names list.
   console.log("First element of product name and price is : " + names[0] + " : " + prices[0]);

    // Print the lowest priced product name and its price in the console
    console.log("Lowest priced product is : " + names[names.length - 1] + " : " + prices[prices.length - 1]);


    await page.waitForTimeout(3000);

})