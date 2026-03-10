import puppeteer from 'puppeteer';

export async function scrapePlatform(platform, query) {
  console.log(`[Scraper] Starting scrape for ${platform} with query: ${query}`);
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  
  // Standard user agent to avoid basic blocks
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36');
  await page.setViewport({ width: 1280, height: 800 });

  let results = [];
  
  try {
    if (platform === 'blinkit') {
      console.log(`[Blinkit] Searching for ${query}...`);
      // Start navigation but don't wait for networkidle, just domcontentloaded
      await page.goto(`https://blinkit.com/s/?q=${encodeURIComponent(query)}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
      
      // Wait for a few seconds to let the initial payload hydrate and cards appear
      await new Promise(r => setTimeout(r, 6000));
      
      results = await page.evaluate(() => {
        const cards = Array.from(document.querySelectorAll('a[href*="/prn/"]'));
        return cards.map(c => {
          const nameEl = c.querySelector('.tw-text-300');
          const priceEl = c.querySelector('.tw-text-200.tw-font-semibold');
          const imgEl = c.querySelector('img');
          
          const name = nameEl ? nameEl.innerText.trim() : '';
          const rawPrice = priceEl ? priceEl.innerText.replace(/[^0-9]/g, '') : '0';
          const price = parseInt(rawPrice, 10);
          const image = imgEl ? imgEl.src : '';
          
          let weight = '1 unit';
          const weightMatch = name.match(/(\d+\s*(ml|g|kg|l|pcs|packets|g))/i);
          if (weightMatch) weight = weightMatch[1];
          
          return { name, price, mrp: price, weight, image, inStock: true, darkStoreDistance: 1.2, link: c.href };
        }).filter(item => item.name && item.price > 0).slice(0, 8);
      });
      console.log(`[Blinkit] Found ${results.length} items`);
      
    } else if (platform === 'zepto') {
       console.log(`[Zepto] Searching for ${query}...`);
       await page.goto(`https://www.zeptonow.com/search?q=${encodeURIComponent(query)}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
       await new Promise(r => setTimeout(r, 6000));
       
       results = await page.evaluate(() => {
         const cards = Array.from(document.querySelectorAll('a.B4vNQ'));
         return cards.map(c => {
           const imgEl = c.querySelector('img');
           const name = imgEl ? imgEl.alt || '' : (c.querySelector('h5')?.innerText || '');
           const priceEl = c.querySelector('[data-testid="product-card-price"]');
           const rawPrice = priceEl ? priceEl.innerText.replace(/[^0-9]/g, '') : '0';
           const price = parseInt(rawPrice, 10);
           const image = imgEl ? imgEl.src : '';
           
           let weight = '1 unit';
           const weightMatch = name.match(/(\d+\s*(ml|g|kg|l|pcs|packets|g))/i);
           if (weightMatch) weight = weightMatch[1];

           return { name, price, mrp: price, weight, image, inStock: true, darkStoreDistance: 2.1, link: c.href };
         }).filter(item => item.name && item.price > 0).slice(0, 8);
       });
       console.log(`[Zepto] Found ${results.length} items`);
       
    } else if (platform === 'instamart') {
       results = [
         { name: `Swiggy Instamart ${query}`, price: 50, mrp: 55, weight: '1 unit', image: '', inStock: true, darkStoreDistance: 0.8 }
       ];
    }
    
  } catch (err) {
    console.error(`[Scraper] Error scraping ${platform}:`, err.message);
  } finally {
    await browser.close();
  }
  
  return results;
}
