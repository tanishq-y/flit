// ═══════════════════════════════════════════════════
// PLATFORMS — with city-level service coverage
// ═══════════════════════════════════════════════════

export const platforms = [
  {
    id: 'blinkit',
    name: 'Blinkit',
    tagline: 'Delivered in 10 minutes',
    color: '#F8CB46',
    bgColor: '#FFF9E6',
    logo: '⚡',
    available: false,
    connected: false,
    deliveryFee: 25,
    platformFee: 5,
    handlingCharge: 4,
    smallCartFee: 30,
    smallCartThreshold: 199,
    freeDeliveryThreshold: 499,
    surgeMultiplier: 1,
    baseETA: [8, 14],
    deepLink: 'https://blinkit.com',
    // Blinkit: top metros + tier-1
    serviceCities: [
      'delhi', 'new delhi', 'noida', 'gurgaon', 'gurugram', 'ghaziabad', 'faridabad', 'greater noida',
      'mumbai', 'navi mumbai', 'thane',
      'bangalore', 'bengaluru',
      'hyderabad', 'secunderabad',
      'pune',
      'kolkata',
      'chennai',
      'ahmedabad',
      'chandigarh', 'mohali', 'panchkula',
      'jaipur',
      'lucknow',
      'indore',
      'kochi',
      'bhopal',
      'visakhapatnam', 'vizag',
      'coimbatore',
      'nagpur',
      'patna',
      'agra',
      'vadodara',
      'surat',
    ],
  },
  {
    id: 'zepto',
    name: 'Zepto',
    tagline: 'Grocery in 10 minutes',
    color: '#7B2FF7',
    bgColor: '#F3EAFF',
    logo: '🟣',
    available: false,
    connected: false,
    deliveryFee: 15,
    platformFee: 6,
    handlingCharge: 5,
    smallCartFee: 25,
    smallCartThreshold: 149,
    freeDeliveryThreshold: 399,
    surgeMultiplier: 1,
    baseETA: [6, 12],
    deepLink: 'https://www.zeptonow.com',
    // Zepto: top metros
    serviceCities: [
      'delhi', 'new delhi', 'noida', 'gurgaon', 'gurugram', 'ghaziabad', 'faridabad', 'greater noida',
      'mumbai', 'navi mumbai', 'thane',
      'bangalore', 'bengaluru',
      'hyderabad', 'secunderabad',
      'pune',
      'kolkata',
      'chennai',
      'ahmedabad',
      'chandigarh', 'mohali',
      'jaipur',
      'lucknow',
      'kochi',
      'indore',
      'coimbatore',
    ],
  },
  {
    id: 'instamart',
    name: 'Swiggy Instamart',
    tagline: 'Minutes mein groceries',
    color: '#FC8019',
    bgColor: '#FFF3E6',
    logo: '🟠',
    available: false,
    connected: false,
    deliveryFee: 29,
    platformFee: 4,
    handlingCharge: 6,
    smallCartFee: 35,
    smallCartThreshold: 199,
    freeDeliveryThreshold: 599,
    surgeMultiplier: 1,
    baseETA: [10, 18],
    deepLink: 'https://www.swiggy.com/instamart',
    // Instamart: similar to Swiggy's food delivery cities
    serviceCities: [
      'delhi', 'new delhi', 'noida', 'gurgaon', 'gurugram', 'ghaziabad', 'faridabad',
      'mumbai', 'navi mumbai', 'thane',
      'bangalore', 'bengaluru',
      'hyderabad', 'secunderabad',
      'pune',
      'kolkata',
      'chennai',
      'ahmedabad',
      'chandigarh',
      'jaipur',
      'lucknow',
      'kochi',
      'coimbatore',
      'indore',
      'nagpur',
      'vadodara',
      'surat',
      'mysore', 'mysuru',
      'visakhapatnam', 'vizag',
    ],
  },
  {
    id: 'bigbasket',
    name: 'BB Now',
    tagline: '10 min delivery',
    color: '#84C225',
    bgColor: '#F0F9E0',
    logo: '🟢',
    available: false,
    connected: false,
    deliveryFee: 30,
    platformFee: 0,
    handlingCharge: 5,
    smallCartFee: 40,
    smallCartThreshold: 299,
    freeDeliveryThreshold: 500,
    surgeMultiplier: 1,
    baseETA: [10, 20],
    deepLink: 'https://www.bigbasket.com',
    // BB Now (quick delivery): limited metros
    serviceCities: [
      'delhi', 'new delhi', 'noida', 'gurgaon', 'gurugram', 'ghaziabad',
      'mumbai', 'navi mumbai', 'thane',
      'bangalore', 'bengaluru',
      'hyderabad',
      'pune',
      'chennai',
      'kolkata',
      'ahmedabad',
      'chandigarh',
      'lucknow',
      'kochi',
      'coimbatore',
      'mysore', 'mysuru',
    ],
  },
  {
    id: 'jiomart',
    name: 'JioMart',
    tagline: 'Desh ki nayi dukaan',
    color: '#0078AD',
    bgColor: '#E6F4FA',
    logo: '🔵',
    available: false,
    connected: false,
    deliveryFee: 0,
    platformFee: 0,
    handlingCharge: 9,
    smallCartFee: 25,
    smallCartThreshold: 199,
    freeDeliveryThreshold: 299,
    surgeMultiplier: 1,
    baseETA: [20, 45],
    deepLink: 'https://www.jiomart.com',
    // JioMart: widest coverage — most Indian cities
    serviceCities: [
      'delhi', 'new delhi', 'noida', 'gurgaon', 'gurugram', 'ghaziabad', 'faridabad', 'greater noida',
      'mumbai', 'navi mumbai', 'thane',
      'bangalore', 'bengaluru',
      'hyderabad', 'secunderabad',
      'pune',
      'kolkata',
      'chennai',
      'ahmedabad',
      'chandigarh', 'mohali', 'panchkula',
      'jaipur',
      'lucknow',
      'indore',
      'kochi',
      'bhopal',
      'visakhapatnam', 'vizag',
      'coimbatore',
      'nagpur',
      'patna',
      'agra',
      'vadodara',
      'surat',
      'mysore', 'mysuru',
      'bhubaneswar',
      'ranchi',
      'guwahati',
      'dehradun',
      'trivandrum', 'thiruvananthapuram',
      'kanpur',
      'varanasi',
      'amritsar',
      'jodhpur',
      'rajkot',
      'madurai',
      'mangalore', 'mangaluru',
    ],
  },
];

// ═══════════════════════════════════════════════════
// CATEGORIES — modeled after Blinkit's actual layout
// ═══════════════════════════════════════════════════

export const categories = [
  { id: 'dairy',      name: 'Milk, Curd & Paneer', icon: '🥛', color: '#E3F2FD' },
  { id: 'bread',      name: 'Bread & Bakery',      icon: '🍞', color: '#FFF8E1' },
  { id: 'fruits',     name: 'Fruits & Vegetables',  icon: '🥬', color: '#E8F5E9' },
  { id: 'colddrinks', name: 'Cold Drinks & Juices', icon: '🥤', color: '#FCE4EC' },
  { id: 'snacks',     name: 'Chips & Namkeen',      icon: '🍿', color: '#FFF3E0' },
  { id: 'biscuits',   name: 'Biscuits & Cookies',   icon: '🍪', color: '#EFEBE9' },
  { id: 'instant',    name: 'Instant & Noodles',    icon: '🍜', color: '#F1F8E9' },
  { id: 'tea',        name: 'Tea, Coffee & More',   icon: '☕', color: '#F3E5F5' },
  { id: 'atta',       name: 'Atta, Rice & Dal',     icon: '🌾', color: '#FFF9C4' },
  { id: 'oil',        name: 'Oil, Ghee & Masala',   icon: '🫒', color: '#FBE9E7' },
  { id: 'dryfruits',  name: 'Dry Fruits & Cereals', icon: '🥜', color: '#F9FBE7' },
  { id: 'chicken',    name: 'Chicken, Meat & Fish', icon: '🍗', color: '#FFEBEE' },
  { id: 'eggs',       name: 'Eggs',                 icon: '🥚', color: '#FFF3E0' },
  { id: 'frozen',     name: 'Frozen & Ice Cream',   icon: '🍦', color: '#E8EAF6' },
  { id: 'cleaning',   name: 'Cleaning & Household', icon: '🧹', color: '#E0F7FA' },
  { id: 'personal',   name: 'Bath & Body',          icon: '🧴', color: '#F3E5F5' },
  { id: 'baby',       name: 'Baby Care',            icon: '🍼', color: '#FCE4EC' },
  { id: 'pharma',     name: 'Pharma & Wellness',    icon: '💊', color: '#E8F5E9' },
  { id: 'pet',        name: 'Pet Care',             icon: '🐾', color: '#EFEBE9' },
  { id: 'stationery', name: 'Paan Corner',          icon: '🌿', color: '#F1F8E9' },
];

// ═══════════════════════════════════════════════════
// UTILITY: check platform availability for a city
// ═══════════════════════════════════════════════════

export function getAvailablePlatforms(city) {
  const c = (city || '').toLowerCase().trim();
  if (!c) return [];
  return platforms.filter((p) =>
    p.serviceCities.some((sc) => c.includes(sc) || sc.includes(c))
  );
}

// Extract city from full address or place name
export function extractCity(addressString) {
  if (!addressString) return '';
  const parts = addressString.split(',').map((s) => s.trim());
  // Try to match known cities in any part
  const allCities = new Set();
  platforms.forEach((p) => p.serviceCities.forEach((c) => allCities.add(c)));

  for (const part of parts) {
    const lower = part.toLowerCase();
    for (const city of allCities) {
      if (lower.includes(city) || city.includes(lower)) {
        return city;
      }
    }
  }
  // Fallback: return second-to-last part (often city in Indian addresses)
  if (parts.length >= 2) return parts[parts.length - 2].toLowerCase();
  return parts[0].toLowerCase();
}
