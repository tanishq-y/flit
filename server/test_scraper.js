import puppeteer from 'puppeteer';
import fs from 'fs';

async function testBlinkitData() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36');
  
  try {
    await page.goto('https://blinkit.com/s/?q=milk', { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise(r => setTimeout(r, 4000));
    
    const html = await page.evaluate(() => document.body.innerHTML);
    fs.writeFileSync('blinkit_dump.html', html);
    console.log('Saved to blinkit_dump.html');
  } catch(e) {
    console.error(e.message);
  } finally {
    await browser.close();
  }
}

testBlinkitData();
