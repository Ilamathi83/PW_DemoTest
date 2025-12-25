import  { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';

// Navigate to URL
test('Navigate to Flight Booking Page', async ({ page }) => {
  await page.goto('https://blazedemo.com/');
});

// Select departure and destination cities
test('Select Departure and Destination Cities', async ({ page }) => {
  await page.goto('https://blazedemo.com/');
  await page.selectOption('select[name="fromPort"]', 'Boston');
  await page.selectOption('select[name="toPort"]', 'London');
});

// Click on Find Flights button
test('Click on Find Flights Button', async ({ page }) => {
  await page.goto('https://blazedemo.com/');
  await page.selectOption('select[name="fromPort"]', 'Boston');
  await page.selectOption('select[name="toPort"]', 'London');
  await page.click('input[type="submit"]');
});

// Extract flight prices and count available flights
test('Extract Flight Prices and Count Available Flights', async ({ page }) => {
  await page.goto('https://blazedemo.com/');
  await page.selectOption('select[name="fromPort"]', 'Boston');
  await page.selectOption('select[name="toPort"]', 'London');
  await page.click('input[type="submit"]');
    const prices = await page.$$eval('table tbody tr td:nth-child(6)', tds => tds.map(td => td.textContent?.trim()));
    console.log('Flight Prices:', prices);
    console.log('Total Number of Available Flights:', prices.length);
});

//Sort the array of prices and determine the flight with the lowest fare.
test('Determine Flight with Lowest Fare', async ({ page }) => {
    await page.goto('https://blazedemo.com/');
    await page.selectOption('select[name="fromPort"]', 'Boston');
    await page.selectOption('select[name="toPort"]', 'London');
    await page.click('input[type="submit"]');
    const prices = await page.$$eval('table tbody tr td:nth-child(6)', tds => tds.map(td => parseFloat(td.textContent?.replace('$', '') || '0')));
    prices.sort((a, b) => a - b);
    console.log('Sorted Flight Prices:', prices);
    console.log('Lowest Fare:', prices[0]);
});

// Book the flight with the lowest fare
test('Book Flight with Lowest Fare', async ({ page }) => {
    await page.goto('https://blazedemo.com/');
    await page.selectOption('select[name="fromPort"]', 'Boston');
    await page.selectOption('select[name="toPort"]', 'London');
    await page.click('input[type="submit"]');
    const prices = await page.$$eval('table tbody tr td:nth-child(6)', tds => tds.map(td => parseFloat(td.textContent?.replace('$', '') || '0')));
    prices.sort((a, b) => a - b);
    const lowestFare = prices[0];
    const rows = await page.$$('table tbody tr');
    for (const row of rows) {
        const priceText = await row.$eval('td:nth-child(6)', td => td.textContent?.trim());
        const price = parseFloat(priceText?.replace('$', '') || '0');
        if (price === lowestFare) {
            const button = await row.$("input[value='Choose This Flight']");
            if (button) {
                await button.click();
            }
            break;
        }
    }
    await page.fill('input#inputName', 'mathi');
    await page.fill('input#address', 'No 18, rp street');
    await page.fill('input#city', 'chennai');
    await page.fill('input#state', 'Tamilnadu');
    await page.fill('input#zipCode', '600063');
    await page.selectOption('select#cardType', 'visa');
    await page.fill('input#creditCardNumber', '12345678901234567');
    await page.fill('input#creditCardMonth', '12');
    await page.fill('input#creditCardYear', '2025');
    await page.fill('input#nameOnCard', 'Ilamathi');
    await page.click('input[type="submit"]');
    const confirmationMessage = await page.textContent('h1');
    expect(confirmationMessage).toBe('Thank you for your purchase today!');
    await page.waitForTimeout(5000);
});

