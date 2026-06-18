const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  page.on('requestfailed', request => console.log('REQUEST FAILED:', request.url(), request.failure().errorText));

  console.log("Navigating...");
  await page.goto('http://localhost:5173');
  await new Promise(r => setTimeout(r, 2000));

  // click "全ての症状を表示" or any element to trigger
  try {
    const btn = await page.$x("//button[contains(., '全ての症状')]");
    if (btn.length > 0) {
      console.log("Found 'Show all symptoms' button, clicking...");
      await btn[0].click();
      await new Promise(r => setTimeout(r, 1000));
    } else {
      console.log("Button not found.");
    }
  } catch (e) {
    console.log("Error clicking:", e);
  }

  await browser.close();
})();
