// ═══════════════════════════════════════════════════
// PRODUCTS — 80+ items across 20 Blinkit-style categories
// ═══════════════════════════════════════════════════

function r(base, spread) {
  // generates a random price variation around base ± spread
  return Math.round(base + (Math.random() - 0.5) * 2 * spread);
}

function mkPlatforms(base, mrp, options = {}) {
  const { outOf = [] } = options;
  const distances = [1.2, 0.8, 2.1, 3.4, 4.2];
  const ids = ['blinkit', 'zepto', 'instamart', 'bigbasket', 'jiomart'];
  const result = {};
  ids.forEach((id, i) => {
    const variation = Math.round(base * (0.92 + Math.random() * 0.16));
    result[id] = {
      price: Math.max(variation, 1),
      mrp,
      inStock: !outOf.includes(id),
      darkStoreDistance: distances[i] + Math.round(Math.random() * 15) / 10,
    };
  });
  return result;
}

const productCatalog = [
  // ═══ dairy — Milk, Curd & Paneer ═══
  { id: 'p001', name: 'Amul Taaza Toned Milk', brand: 'Amul', category: 'dairy', weight: '500 ml', image: '🥛', platforms: mkPlatforms(29, 31) },
  { id: 'p002', name: 'Amul Taaza Toned Milk', brand: 'Amul', category: 'dairy', weight: '1 L', image: '🥛', platforms: mkPlatforms(56, 60) },
  { id: 'p003', name: 'Mother Dairy Full Cream Milk', brand: 'Mother Dairy', category: 'dairy', weight: '500 ml', image: '🥛', platforms: mkPlatforms(32, 34, { outOf: ['instamart'] }) },
  { id: 'p004', name: 'Amul Gold Full Cream Milk', brand: 'Amul', category: 'dairy', weight: '500 ml', image: '🥛', platforms: mkPlatforms(34, 36, { outOf: ['jiomart'] }) },
  { id: 'p005', name: 'Amul Masti Curd', brand: 'Amul', category: 'dairy', weight: '400 g', image: '🥛', platforms: mkPlatforms(35, 38, { outOf: ['jiomart'] }) },
  { id: 'p006', name: 'Amul Paneer (Fresh)', brand: 'Amul', category: 'dairy', weight: '200 g', image: '🧀', platforms: mkPlatforms(90, 95, { outOf: ['jiomart'] }) },
  { id: 'p007', name: 'Chitale Full Cream Milk', brand: 'Chitale', category: 'dairy', weight: '500 ml', image: '🥛', platforms: mkPlatforms(30, 32) },
  { id: 'p008', name: 'Epigamia Greek Yogurt — Strawberry', brand: 'Epigamia', category: 'dairy', weight: '90 g', image: '🍓', platforms: mkPlatforms(45, 50) },
  { id: 'p009', name: 'Amul Butter (Pasteurized)', brand: 'Amul', category: 'dairy', weight: '100 g', image: '🧈', platforms: mkPlatforms(56, 58) },
  { id: 'p010', name: 'Britannia Cheese Slices', brand: 'Britannia', category: 'dairy', weight: '200 g (10 slices)', image: '🧀', platforms: mkPlatforms(120, 135) },
  { id: 'p011', name: 'Mother Dairy Dahi', brand: 'Mother Dairy', category: 'dairy', weight: '400 g', image: '🥛', platforms: mkPlatforms(32, 35) },
  { id: 'p012', name: 'Milky Mist Paneer', brand: 'Milky Mist', category: 'dairy', weight: '200 g', image: '🧀', platforms: mkPlatforms(85, 90) },

  // ═══ bread — Bread & Bakery ═══
  { id: 'p013', name: 'Britannia Whole Wheat Bread', brand: 'Britannia', category: 'bread', weight: '400 g', image: '🍞', platforms: mkPlatforms(45, 50) },
  { id: 'p014', name: 'Harvest Gold White Bread', brand: 'Harvest Gold', category: 'bread', weight: '400 g', image: '🍞', platforms: mkPlatforms(40, 45) },
  { id: 'p015', name: 'Britannia Milk Bread', brand: 'Britannia', category: 'bread', weight: '400 g', image: '🍞', platforms: mkPlatforms(42, 48) },
  { id: 'p016', name: 'English Oven Burger Buns', brand: 'English Oven', category: 'bread', weight: '4 pcs', image: '🍔', platforms: mkPlatforms(60, 70, { outOf: ['bigbasket'] }) },
  { id: 'p017', name: 'Bonn Pav', brand: 'Bonn', category: 'bread', weight: '6 pcs', image: '🍞', platforms: mkPlatforms(30, 35) },

  // ═══ fruits — Fruits & Vegetables ═══
  { id: 'p018', name: 'Banana — Robusta', brand: 'Fresh', category: 'fruits', weight: '1 dozen', image: '🍌', platforms: mkPlatforms(45, 50) },
  { id: 'p019', name: 'Onion', brand: 'Fresh', category: 'fruits', weight: '1 kg', image: '🧅', platforms: mkPlatforms(35, 40) },
  { id: 'p020', name: 'Tomato (Hybrid)', brand: 'Fresh', category: 'fruits', weight: '500 g', image: '🍅', platforms: mkPlatforms(22, 28, { outOf: ['jiomart'] }) },
  { id: 'p021', name: 'Potato', brand: 'Fresh', category: 'fruits', weight: '1 kg', image: '🥔', platforms: mkPlatforms(32, 38) },
  { id: 'p022', name: 'Apple — Shimla', brand: 'Fresh', category: 'fruits', weight: '4 pcs (approx 500g)', image: '🍎', platforms: mkPlatforms(120, 140) },
  { id: 'p023', name: 'Green Capsicum', brand: 'Fresh', category: 'fruits', weight: '250 g', image: '🫑', platforms: mkPlatforms(18, 24) },
  { id: 'p024', name: 'Lemon', brand: 'Fresh', category: 'fruits', weight: '4 pcs', image: '🍋', platforms: mkPlatforms(16, 20) },
  { id: 'p025', name: 'Coriander Leaves', brand: 'Fresh', category: 'fruits', weight: '100 g', image: '🌿', platforms: mkPlatforms(10, 15) },

  // ═══ colddrinks — Cold Drinks & Juices ═══
  { id: 'p026', name: 'Coca-Cola', brand: 'Coca-Cola', category: 'colddrinks', weight: '750 ml', image: '🥤', platforms: mkPlatforms(38, 40) },
  { id: 'p027', name: 'Thums Up', brand: 'Thums Up', category: 'colddrinks', weight: '750 ml', image: '🥤', platforms: mkPlatforms(38, 40) },
  { id: 'p028', name: 'Sprite', brand: 'Sprite', category: 'colddrinks', weight: '750 ml', image: '🥤', platforms: mkPlatforms(38, 40) },
  { id: 'p029', name: 'Real Fruit Juice — Mango', brand: 'Real', category: 'colddrinks', weight: '1 L', image: '🧃', platforms: mkPlatforms(99, 110) },
  { id: 'p030', name: 'Paper Boat Aam Panna', brand: 'Paper Boat', category: 'colddrinks', weight: '200 ml', image: '🧃', platforms: mkPlatforms(30, 35) },
  { id: 'p031', name: 'Maaza', brand: 'Maaza', category: 'colddrinks', weight: '600 ml', image: '🥤', platforms: mkPlatforms(35, 40) },

  // ═══ snacks — Chips & Namkeen ═══
  { id: 'p032', name: "Lay's Classic Salted Chips", brand: "Lay's", category: 'snacks', weight: '52 g', image: '🍟', platforms: mkPlatforms(20, 20) },
  { id: 'p033', name: "Lay's Magic Masala", brand: "Lay's", category: 'snacks', weight: '52 g', image: '🍟', platforms: mkPlatforms(20, 20) },
  { id: 'p034', name: 'Kurkure Masala Munch', brand: 'Kurkure', category: 'snacks', weight: '90 g', image: '🌶️', platforms: mkPlatforms(20, 20, { outOf: ['bigbasket'] }) },
  { id: 'p035', name: 'Haldiram Aloo Bhujia', brand: 'Haldiram', category: 'snacks', weight: '200 g', image: '🥨', platforms: mkPlatforms(68, 75, { outOf: ['jiomart'] }) },
  { id: 'p036', name: 'Haldiram Moong Dal', brand: 'Haldiram', category: 'snacks', weight: '200 g', image: '🥨', platforms: mkPlatforms(65, 72) },
  { id: 'p037', name: 'Pringles Original', brand: 'Pringles', category: 'snacks', weight: '107 g', image: '🍟', platforms: mkPlatforms(149, 169) },

  // ═══ biscuits — Biscuits & Cookies ═══
  { id: 'p038', name: 'Parle-G Biscuits', brand: 'Parle', category: 'biscuits', weight: '250 g', image: '🍪', platforms: mkPlatforms(22, 25) },
  { id: 'p039', name: 'Hide & Seek Chocolate Cookies', brand: 'Parle', category: 'biscuits', weight: '120 g', image: '🍪', platforms: mkPlatforms(35, 40) },
  { id: 'p040', name: 'Oreo Original', brand: 'Cadbury', category: 'biscuits', weight: '120 g', image: '🍪', platforms: mkPlatforms(30, 35) },
  { id: 'p041', name: 'Britannia Good Day Butter', brand: 'Britannia', category: 'biscuits', weight: '200 g', image: '🍪', platforms: mkPlatforms(40, 45) },
  { id: 'p042', name: 'Britannia Marie Gold', brand: 'Britannia', category: 'biscuits', weight: '250 g', image: '🍪', platforms: mkPlatforms(38, 42) },
  { id: 'p043', name: 'Dark Fantasy Choco Fills', brand: 'Sunfeast', category: 'biscuits', weight: '75 g', image: '🍫', platforms: mkPlatforms(40, 45) },

  // ═══ instant — Instant & Noodles ═══
  { id: 'p044', name: 'Maggi 2-Minute Noodles', brand: 'Maggi', category: 'instant', weight: '70 g × 4', image: '🍜', platforms: mkPlatforms(56, 56) },
  { id: 'p045', name: 'Maggi Masala Noodles', brand: 'Maggi', category: 'instant', weight: '70 g', image: '🍜', platforms: mkPlatforms(14, 14) },
  { id: 'p046', name: 'Yippee Noodles Magic Masala', brand: 'Yippee', category: 'instant', weight: '70 g × 4', image: '🍜', platforms: mkPlatforms(52, 56) },
  { id: 'p047', name: 'Top Ramen Curry Noodles', brand: 'Top Ramen', category: 'instant', weight: '70 g × 4', image: '🍜', platforms: mkPlatforms(48, 52, { outOf: ['bigbasket'] }) },
  { id: 'p048', name: 'Knorr Soup — Hot & Sour Veg', brand: 'Knorr', category: 'instant', weight: '11 g', image: '🍲', platforms: mkPlatforms(15, 18) },

  // ═══ tea — Tea, Coffee & More ═══
  { id: 'p049', name: 'Tata Tea Gold', brand: 'Tata', category: 'tea', weight: '500 g', image: '☕', platforms: mkPlatforms(275, 295) },
  { id: 'p050', name: 'Nescafé Classic Coffee', brand: 'Nescafé', category: 'tea', weight: '100 g', image: '☕', platforms: mkPlatforms(245, 265, { outOf: ['zepto'] }) },
  { id: 'p051', name: 'Bru Instant Coffee', brand: 'Bru', category: 'tea', weight: '100 g', image: '☕', platforms: mkPlatforms(230, 250) },
  { id: 'p052', name: 'Red Label Tea', brand: 'Brooke Bond', category: 'tea', weight: '500 g', image: '☕', platforms: mkPlatforms(255, 275) },
  { id: 'p053', name: 'Cadbury Bournvita', brand: 'Cadbury', category: 'tea', weight: '500 g', image: '🍫', platforms: mkPlatforms(230, 260) },

  // ═══ atta — Atta, Rice & Dal ═══
  { id: 'p054', name: 'Aashirvaad Whole Wheat Atta', brand: 'Aashirvaad', category: 'atta', weight: '5 kg', image: '🌾', platforms: mkPlatforms(305, 325) },
  { id: 'p055', name: 'India Gate Basmati Rice', brand: 'India Gate', category: 'atta', weight: '1 kg', image: '🍚', platforms: mkPlatforms(180, 199) },
  { id: 'p056', name: 'Fortune Chakki Fresh Atta', brand: 'Fortune', category: 'atta', weight: '5 kg', image: '🌾', platforms: mkPlatforms(280, 310) },
  { id: 'p057', name: 'Toor Dal', brand: 'Tata', category: 'atta', weight: '1 kg', image: '🫘', platforms: mkPlatforms(140, 160) },
  { id: 'p058', name: 'Moong Dal', brand: 'Tata', category: 'atta', weight: '1 kg', image: '🫘', platforms: mkPlatforms(120, 140) },

  // ═══ oil — Oil, Ghee & Masala ═══
  { id: 'p059', name: 'Fortune Refined Sunflower Oil', brand: 'Fortune', category: 'oil', weight: '1 L', image: '🫒', platforms: mkPlatforms(145, 162) },
  { id: 'p060', name: 'Amul Ghee', brand: 'Amul', category: 'oil', weight: '500 ml', image: '🧈', platforms: mkPlatforms(290, 310) },
  { id: 'p061', name: 'MDH Chana Masala', brand: 'MDH', category: 'oil', weight: '100 g', image: '🌶️', platforms: mkPlatforms(68, 78) },
  { id: 'p062', name: 'Everest Garam Masala', brand: 'Everest', category: 'oil', weight: '100 g', image: '🌶️', platforms: mkPlatforms(85, 95) },
  { id: 'p063', name: 'Saffola Total Edible Oil', brand: 'Saffola', category: 'oil', weight: '1 L', image: '🫒', platforms: mkPlatforms(165, 185) },

  // ═══ dryfruits — Dry Fruits & Cereals ═══
  { id: 'p064', name: 'Happilo Almonds', brand: 'Happilo', category: 'dryfruits', weight: '200 g', image: '🥜', platforms: mkPlatforms(199, 250) },
  { id: 'p065', name: 'Kelloggs Corn Flakes', brand: 'Kelloggs', category: 'dryfruits', weight: '475 g', image: '🥣', platforms: mkPlatforms(195, 220) },
  { id: 'p066', name: 'Kelloggs Chocos', brand: 'Kelloggs', category: 'dryfruits', weight: '375 g', image: '🥣', platforms: mkPlatforms(210, 240) },
  { id: 'p067', name: 'Saffola Oats', brand: 'Saffola', category: 'dryfruits', weight: '500 g', image: '🥣', platforms: mkPlatforms(115, 130) },

  // ═══ chicken — Chicken, Meat & Fish ═══
  { id: 'p068', name: 'Chicken Breast (Boneless)', brand: 'Licious', category: 'chicken', weight: '500 g', image: '🍗', platforms: mkPlatforms(230, 260, { outOf: ['jiomart'] }) },
  { id: 'p069', name: 'Chicken Curry Cut', brand: 'FreshToHome', category: 'chicken', weight: '500 g', image: '🍗', platforms: mkPlatforms(180, 210) },
  { id: 'p070', name: 'Prawns (Cleaned)', brand: 'FreshToHome', category: 'chicken', weight: '250 g', image: '🦐', platforms: mkPlatforms(280, 320, { outOf: ['blinkit', 'jiomart'] }) },

  // ═══ eggs ═══
  { id: 'p071', name: 'Eggs — White (Regular)', brand: 'Country', category: 'eggs', weight: '6 pcs', image: '🥚', platforms: mkPlatforms(42, 48) },
  { id: 'p072', name: 'Eggs — White', brand: 'Country', category: 'eggs', weight: '12 pcs', image: '🥚', platforms: mkPlatforms(78, 90) },
  { id: 'p073', name: 'Eggs — Brown (Protein)', brand: 'Eggoz', category: 'eggs', weight: '6 pcs', image: '🥚', platforms: mkPlatforms(70, 85) },

  // ═══ frozen — Frozen & Ice Cream ═══
  { id: 'p074', name: 'McCain French Fries', brand: 'McCain', category: 'frozen', weight: '420 g', image: '🍟', platforms: mkPlatforms(155, 175, { outOf: ['jiomart'] }) },
  { id: 'p075', name: 'Amul Ice Cream — Vanilla', brand: 'Amul', category: 'frozen', weight: '750 ml', image: '🍦', platforms: mkPlatforms(210, 235) },
  { id: 'p076', name: 'Kwality Walls Cornetto', brand: 'Kwality', category: 'frozen', weight: '110 ml', image: '🍦', platforms: mkPlatforms(40, 45) },
  { id: 'p077', name: 'ITC Aashirvaad Parathas', brand: 'ITC', category: 'frozen', weight: '400 g (5 pcs)', image: '🫓', platforms: mkPlatforms(90, 105) },

  // ═══ cleaning — Cleaning & Household ═══
  { id: 'p078', name: 'Vim Dishwash Gel (Lemon)', brand: 'Vim', category: 'cleaning', weight: '500 ml', image: '🧴', platforms: mkPlatforms(99, 115, { outOf: ['jiomart'] }) },
  { id: 'p079', name: 'Surf Excel Easy Wash', brand: 'Surf Excel', category: 'cleaning', weight: '1 kg', image: '🧹', platforms: mkPlatforms(115, 130) },
  { id: 'p080', name: 'Harpic Toilet Cleaner', brand: 'Harpic', category: 'cleaning', weight: '500 ml', image: '🧹', platforms: mkPlatforms(95, 110) },
  { id: 'p081', name: 'Lizol Floor Cleaner — Citrus', brand: 'Lizol', category: 'cleaning', weight: '500 ml', image: '🧹', platforms: mkPlatforms(112, 130) },
  { id: 'p082', name: 'Scotch-Brite Scrub Pad', brand: 'Scotch-Brite', category: 'cleaning', weight: '3 pcs', image: '🧽', platforms: mkPlatforms(45, 55) },

  // ═══ personal — Bath & Body ═══
  { id: 'p083', name: 'Dove Moisturising Soap', brand: 'Dove', category: 'personal', weight: '100 g', image: '🧼', platforms: mkPlatforms(52, 60) },
  { id: 'p084', name: 'Head & Shoulders Shampoo', brand: 'H&S', category: 'personal', weight: '340 ml', image: '🧴', platforms: mkPlatforms(360, 400) },
  { id: 'p085', name: 'Colgate MaxFresh Toothpaste', brand: 'Colgate', category: 'personal', weight: '150 g', image: '🪥', platforms: mkPlatforms(95, 110) },
  { id: 'p086', name: 'Dettol Handwash', brand: 'Dettol', category: 'personal', weight: '200 ml', image: '🧴', platforms: mkPlatforms(55, 65) },
  { id: 'p087', name: 'Nivea Body Lotion', brand: 'Nivea', category: 'personal', weight: '200 ml', image: '🧴', platforms: mkPlatforms(185, 210) },

  // ═══ baby — Baby Care ═══
  { id: 'p088', name: 'Pampers Diapers (S)', brand: 'Pampers', category: 'baby', weight: '22 pcs', image: '🍼', platforms: mkPlatforms(399, 449) },
  { id: 'p089', name: 'Huggies Wonder Pants (M)', brand: 'Huggies', category: 'baby', weight: '20 pcs', image: '🍼', platforms: mkPlatforms(410, 460) },
  { id: 'p090', name: 'Cerelac Baby Food — Wheat', brand: 'Nestle', category: 'baby', weight: '300 g', image: '🍼', platforms: mkPlatforms(230, 260) },
  { id: 'p091', name: 'Johnson Baby Soap', brand: 'Johnson', category: 'baby', weight: '100 g', image: '🧼', platforms: mkPlatforms(62, 72) },

  // ═══ pharma — Pharma & Wellness ═══
  { id: 'p092', name: 'Dettol Antiseptic Liquid', brand: 'Dettol', category: 'pharma', weight: '250 ml', image: '💊', platforms: mkPlatforms(105, 120) },
  { id: 'p093', name: 'Band-Aid Flexible Fabric', brand: 'Band-Aid', category: 'pharma', weight: '10 pcs', image: '🩹', platforms: mkPlatforms(42, 50) },
  { id: 'p094', name: 'Volini Spray', brand: 'Volini', category: 'pharma', weight: '40 g', image: '💊', platforms: mkPlatforms(110, 130) },
  { id: 'p095', name: 'Dabur Chyawanprash', brand: 'Dabur', category: 'pharma', weight: '500 g', image: '🍯', platforms: mkPlatforms(195, 225) },

  // ═══ pet — Pet Care ═══
  { id: 'p096', name: 'Pedigree Adult Chicken & Veg', brand: 'Pedigree', category: 'pet', weight: '1.2 kg', image: '🐾', platforms: mkPlatforms(310, 360, { outOf: ['zepto'] }) },
  { id: 'p097', name: 'Whiskas Cat Food — Tuna', brand: 'Whiskas', category: 'pet', weight: '480 g', image: '🐾', platforms: mkPlatforms(175, 198) },

  // ═══ stationery — Paan Corner ═══
  { id: 'p098', name: 'Pulse Candy — Guava', brand: 'Pulse', category: 'stationery', weight: '50 pcs', image: '🍬', platforms: mkPlatforms(90, 100) },
  { id: 'p099', name: 'Mentos Rolls — Mint', brand: 'Mentos', category: 'stationery', weight: '9 pcs', image: '🍬', platforms: mkPlatforms(10, 10) },
  { id: 'p100', name: 'Pan Pasand Candy', brand: 'Harnik', category: 'stationery', weight: '50 pcs', image: '🍬', platforms: mkPlatforms(60, 70) },
];

export default productCatalog;

// ═══════════════════════════════════════════════════
// MOCK ASYNC API
// ═══════════════════════════════════════════════════

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export async function searchProducts(query, availablePlatformIds = null) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  
  try {
    const res = await fetch(`http://localhost:3000/api/search?q=${encodeURIComponent(q)}`);
    const json = await res.json();
    
    if (!json.success || !json.data) return [];
    
    let results = json.data; // Backend already aggregated
    
    if (availablePlatformIds && availablePlatformIds.length > 0) {
      results = results.map(product => {
        const filteredPlatforms = {};
        let hasAny = false;
        Object.keys(product.platforms).forEach(pid => {
          if (availablePlatformIds.includes(pid)) {
            filteredPlatforms[pid] = product.platforms[pid];
            hasAny = true;
          }
        });
        if (!hasAny) return null;
        return { ...product, platforms: filteredPlatforms };
      }).filter(Boolean);
    }
    
    return results;
  } catch (err) {
    console.error('API Error:', err);
    // Fallback to local catalog if server is down
    return getLocalSearchFallback(q, availablePlatformIds);
  }
}

// Fallback search logic incase backend is down
async function getLocalSearchFallback(q, availablePlatformIds) {
  await delay(400);
  let results = productCatalog.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );

  if (availablePlatformIds && availablePlatformIds.length > 0) {
    results = results.map((product) => {
      const filteredPlatforms = {};
      let hasAny = false;
      for (const pid of availablePlatformIds) {
        if (product.platforms[pid]) {
          filteredPlatforms[pid] = product.platforms[pid];
          hasAny = true;
        }
      }
      if (!hasAny) return null;
      return { ...product, platforms: filteredPlatforms };
    }).filter(Boolean);
  }
  return results;
}

export async function getTrendingProducts() {
  try {
    const res = await fetch('http://localhost:3000/api/trending');
    const json = await res.json();
    if (json.success && json.data?.length > 0) return json.data;
  } catch (err) {
    console.error('Trending API Error', err);
  }
  // Fallback
  return productCatalog.slice(0, 4);
}

export async function getProductById(id) {
  await delay(200);
  return productCatalog.find((p) => p.id === id);
}

export async function getProductsByCategory(categoryId, availablePlatformIds = null) {
  await delay(400 + Math.random() * 300);
  let results = productCatalog.filter((p) => p.category === categoryId);

  if (availablePlatformIds && availablePlatformIds.length > 0) {
    results = results.map((product) => {
      const filteredPlatforms = {};
      let hasAny = false;
      for (const pid of availablePlatformIds) {
        if (product.platforms[pid]) {
          filteredPlatforms[pid] = product.platforms[pid];
          hasAny = true;
        }
      }
      if (!hasAny) return null;
      return { ...product, platforms: filteredPlatforms };
    }).filter(Boolean);
  }

  return results;
}

export function getBestPrice(product) {
  let best = Infinity;
  let bestPlatform = null;
  for (const [platformId, info] of Object.entries(product.platforms)) {
    if (info.inStock && info.price < best) {
      best = info.price;
      bestPlatform = platformId;
    }
  }
  return { price: best, platformId: bestPlatform };
}
