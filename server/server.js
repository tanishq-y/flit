import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { scrapePlatform } from './scraper.js';
// Scaffold scrapers (we will implement these next)

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ═══════════════════════════════════════════════════
// ENDPOINTS
// ═══════════════════════════════════════════════════

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// GET /api/trending
// Returns trending items
app.get('/api/trending', async (req, res) => {
  try {
    const { lat, lng } = req.query;
    // For now, return some hardcoded high-quality trending items
    const trendingList = [
      { id: 't1', name: 'Fresh Mangoes - Alphonso', brand: 'Fresh', category: 'fruits', weight: '1 kg', image: '🥭',
        platforms: {
          blinkit: { price: 350, mrp: 400, inStock: true, darkStoreDistance: 1.2 },
          zepto: { price: 340, mrp: 400, inStock: true, darkStoreDistance: 2.5 }
        }
      },
      { id: 't2', name: 'Amul Gold Milk', brand: 'Amul', category: 'dairy', weight: '500 ml', image: '🥛',
        platforms: {
          blinkit: { price: 34, mrp: 34, inStock: true, darkStoreDistance: 1.2 },
          instamart: { price: 33, mrp: 34, inStock: true, darkStoreDistance: 0.8 }
        }
      },
      { id: 't3', name: 'Lay\'s Magic Masala', brand: 'Lay\'s', category: 'snacks', weight: '52 g', image: '🍟',
        platforms: {
          blinkit: { price: 20, mrp: 20, inStock: true, darkStoreDistance: 1.2 },
          zepto: { price: 20, mrp: 20, inStock: true, darkStoreDistance: 2.5 }
        }
      }
    ];
    res.json({ success: true, data: trendingList });
  } catch (error) {
    console.error('Error fetching trending:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch trending items' });
  }
});

// GET /api/charges
app.get('/api/charges', (req, res) => {
  // Returns platform-specific dynamic charges based on current load (mock dynamic logic)
  const isSurgeHour = new Date().getHours() >= 19 && new Date().getHours() <= 21;
  const surcharge = isSurgeHour ? 15 : 0;
  
  const charges = {
    blinkit: { delivery: 15 + surcharge, platform: 3, handling: 2, freeDeliveryThreshold: 499 },
    zepto: { delivery: 9 + surcharge, platform: 4, handling: 0, freeDeliveryThreshold: 299 },
    instamart: { delivery: 20 + surcharge, platform: 5, handling: 3, freeDeliveryThreshold: 599 },
    bigbasket: { delivery: 0, platform: 0, handling: 0, freeDeliveryThreshold: 99 },
    jiomart: { delivery: 0, platform: 0, handling: 0, freeDeliveryThreshold: 0 }
  };
  res.json({ success: true, data: charges });
});

// Helper to normalize strings for comparison
function normalize(str) {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '').trim();
}

// Logic to aggregate products from multiple platforms
function aggregateResults(platformData) {
  const aggregated = [];
  const pids = Object.keys(platformData);

  pids.forEach(pid => {
    const items = platformData[pid] || [];
    items.forEach(item => {
      // Create a unique key based on normalized name + weight
      const normalizedName = normalize(item.name);
      const normalizedWeight = normalize(item.weight || '');
      // Try to find an existing group
      const existing = aggregated.find(a => {
        const aName = normalize(a.name);
        const aWeight = normalize(a.weight || '');
        // Simple fuzzy match: if name contains 80% other name or vice versa + same weight
        return (aName.includes(normalizedName) || normalizedName.includes(aName)) && aWeight === normalizedWeight;
      });

      if (existing) {
        // Add this platform to existing item
        existing.platforms[pid] = {
          price: item.price,
          mrp: item.mrp,
          inStock: item.inStock,
          darkStoreDistance: item.darkStoreDistance || 0,
          link: item.link
        };
        // Update image if existing is just emoji and new is real URL
        if (existing.image?.length < 5 && item.image?.length > 5) {
          existing.image = item.image;
        }
      } else {
        // Create new aggregated entry
        aggregated.push({
          id: `agg-${Math.random().toString(36).substr(2, 9)}`,
          name: item.name,
          brand: item.brand,
          category: item.category,
          weight: item.weight,
          image: item.image,
          platforms: {
            [pid]: {
              price: item.price,
              mrp: item.mrp,
              inStock: item.inStock,
              darkStoreDistance: item.darkStoreDistance || 0,
              link: item.link
            }
          }
        });
      }
    });
  });

  return aggregated;
}

// GET /api/search
// Triggers live scraping scripts
app.get('/api/search', async (req, res) => {
  try {
    const { q, lat, lng } = req.query;
    if (!q) {
      return res.status(400).json({ success: false, error: 'Query parameter q is required' });
    }
    
    // Execute scrapes in parallel for Blinkit and Zepto
    const [blinkitItems, zeptoItems, instamartItems] = await Promise.all([
      scrapePlatform('blinkit', q).catch(e => []),
      scrapePlatform('zepto', q).catch(e => []),
      scrapePlatform('instamart', q).catch(e => [])
    ]);
    
    const platformData = {
      blinkit: blinkitItems,
      zepto: zeptoItems,
      instamart: instamartItems
    };

    const aggregated = aggregateResults(platformData);
    
    res.json({ success: true, data: aggregated, message: 'Scraping and aggregation successful.' });
  } catch (error) {
    console.error('Error during search:', error);
    res.status(500).json({ success: false, error: 'Search scraping failed' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Flit Backend Server running on http://localhost:${PORT}`);
});
