const { chromium } = require('@playwright/test');

async function test() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });
  const page = await browser.newPage();
  await page.goto('http://localhost:8100');
  console.log('Title:', await page.title());
  await browser.close();
}

test().catch(err => console.error(err));
