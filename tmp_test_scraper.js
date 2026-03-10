import { scrapePlatform } from './server/scraper.js';

async function test() {
  console.log('Testing Blinkit...');
  const blinkit = await scrapePlatform('blinkit', 'milk');
  console.log('Blinkit Results:', JSON.stringify(blinkit, null, 2));

  console.log('Testing Zepto...');
  const zepto = await scrapePlatform('zepto', 'milk');
  console.log('Zepto Results:', JSON.stringify(zepto, null, 2));
}

test();
