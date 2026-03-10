import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, MapPin, ShoppingCart, Moon, Sun, Loader } from 'lucide-react';
import { useLocation } from '../context/LocationContext';
import { useCart } from '../context/CartContext';
import { searchProducts, getBestPrice, getTrendingProducts } from '../data/products';
import { categories } from '../data/platforms';
import ComparisonSheet from '../components/ComparisonSheet';
import BottomNav from '../components/BottomNav';

export default function HomePage() {
  const { address, locality, city, connectedPlatforms, connectedPlatformIds } = useLocation();
  const { addItem, itemCount } = useCart();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Async States
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState([]);
  
  // Default sections
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [popularProducts, setPopularProducts] = useState([]);
  const [freshProducts, setFreshProducts] = useState([]);
  const [snackProducts, setSnackProducts] = useState([]);
  const [isHomeLoading, setIsHomeLoading] = useState(true);

  // Theme Toggle Logic
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Handle Category from URL
  const searchParams = new URLSearchParams(window.location.search);
  const catParam = searchParams.get('cat');

  useEffect(() => {
    async function loadDefaults() {
      setIsHomeLoading(true);
      if (catParam) {
        setActiveCategory(catParam);
        const catResults = await searchProducts('', [catParam], connectedPlatformIds);
        setResults(catResults);
        setIsLoading(false);
      }
      try {
        const [trending, pop, fresh, snackGroup1, snackGroup2, snackGroup3] = await Promise.all([
          getTrendingProducts(),
          searchProducts('amul', connectedPlatformIds),
          searchProducts('Fresh', connectedPlatformIds),
          searchProducts('lay', connectedPlatformIds),
          searchProducts('kurkure', connectedPlatformIds),
          searchProducts('haldiram', connectedPlatformIds)
        ]);
        
        setTrendingProducts(trending || []);
        setPopularProducts(pop.slice(0, 4));
        setFreshProducts(fresh.slice(0, 4));
        
        const allSnacks = [...snackGroup1, ...snackGroup2, ...snackGroup3];
        setSnackProducts(allSnacks.slice(0, 4));
      } finally {
        setIsHomeLoading(false);
      }
    }
    loadDefaults();
  }, [connectedPlatformIds.join(',')]);

  // Async search logic
  useEffect(() => {
    let active = true;
    async function fetchResults() {
      if (!query.trim() && !activeCategory) {
        setResults([]);
        return;
      }
      setIsLoading(true);
      try {
        const term = activeCategory || query;
        const res = await searchProducts(term, connectedPlatformIds);
        if (active) setResults(res);
      } finally {
        if (active) setIsLoading(false);
      }
    }

    const timer = setTimeout(() => {
      fetchResults();
    }, 300); // 300ms debounce

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, activeCategory, connectedPlatformIds.join(',')]);

  const showResults = query.trim().length > 0 || activeCategory;

  const handleCategoryClick = (catId) => {
    setActiveCategory(activeCategory === catId ? null : catId);
    setQuery('');
  };

  const displayLocation = locality || city || address || 'Set location';
  const platformCount = connectedPlatforms.length;

  return (
    <div className="page-container">
      {/* Header */}
      <header className="header">
        <div className="header__top">
          <div className="header__logo">
            <span className="header__logo-icon">⚡</span>
            flit
          </div>
          <div className="header__location" onClick={() => navigate('/')}>
            <MapPin size={14} className="header__location-pin" />
            <span className="header__location-text">
              {displayLocation}
            </span>
            <span className="header__location-arrow">▾</span>
          </div>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              onClick={() => setIsDark(!isDark)}
              style={{
                width: 40, height: 40, borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--surface-hover)', color: 'var(--text-secondary)'
              }}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="header__cart" onClick={() => navigate('/cart')} id="cart-btn">
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="header__cart-badge">{itemCount}</span>
              )}
            </button>
          </div>
        </div>

        {/* Platform pills */}
        {platformCount > 0 && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--sp-2)',
            marginTop: 'var(--sp-2)',
            fontSize: 'var(--fs-xs)',
            color: 'var(--text-secondary)',
            overflow: 'hidden',
          }}>
            <span style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
              Comparing {platformCount} platforms:
            </span>
            <div style={{ display: 'flex', gap: 4, overflow: 'auto' }}>
              {connectedPlatforms.map((p) => (
                <span
                  key={p.id}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 3,
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-pill)',
                    background: p.bgColor,
                    fontWeight: 600,
                    fontSize: 'var(--fs-xs)',
                    whiteSpace: 'nowrap',
                    border: `1px solid ${p.color}30`,
                  }}
                >
                  {p.logo} {p.name.split(' ')[0]}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Search bar */}
        <div className="search-bar">
          <Search size={18} className="search-bar__icon" />
          <input
            type="text"
            className="search-bar__input"
            placeholder='Search "milk", "bread", "maggi", "chips"...'
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveCategory(null);
            }}
            id="search-input"
          />
          {query && (
            <button className="search-bar__clear" onClick={() => setQuery('')}>
              <X size={14} />
            </button>
          )}
        </div>
      </header>

      {/* Categories — scrollable row */}
      <div className="categories">
        {categories.map((cat) => (
          <motion.div
            key={cat.id}
            className={`category-chip ${activeCategory === cat.id ? 'category-chip--active' : ''}`}
            onClick={() => handleCategoryClick(cat.id)}
            whileTap={{ scale: 0.95 }}
            style={{ background: activeCategory === cat.id ? cat.color + '40' : undefined }}
          >
            <span className="category-chip__icon">{cat.icon}</span>
            <span className="category-chip__label">{cat.name}</span>
          </motion.div>
        ))}
      </div>

      {/* Deals Banner — only when not searching */}
      {!showResults && (
        <motion.div
          className="deals-banner"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="deals-banner__title">🔥 Save up to 40% today</h2>
          <p className="deals-banner__text">
            Comparing across {platformCount} platform{platformCount !== 1 ? 's' : ''} to find you the best prices
          </p>
        </motion.div>
      )}

      {/* Search Results */}
      {showResults && (
        <div className="search-results">
          <motion.p
            className="search-results__count"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {!isLoading && <>
              <strong>{results.length}</strong> {results.length === 1 ? 'product' : 'products'} found
              {query && <> for "<strong>{query}</strong>"</>}
              {activeCategory && !query && <> in <strong>{categories.find(c => c.id === activeCategory)?.name}</strong></>}
              {' '}across {platformCount} platforms
            </>}
            {isLoading && <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Loader size={14} className="spin"/> Searching across platforms...</span>}
          </motion.p>

          {isLoading ? (
            <div className="product-grid" style={{ opacity: 0.6 }}>
              {[1, 2, 3, 4].map(i => <SkeletonCard key={i} />)}
            </div>
          ) : results.length > 0 ? (
            <div className="product-grid">
              {results.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={i}
                  onSelect={setSelectedProduct}
                  onAdd={addItem}
                />
              ))}
            </div>
          ) : (
            <div className="empty-search">
              <div className="empty-search__icon">🔍</div>
              <h3 className="empty-search__title">No products found</h3>
              <p className="empty-search__text">
                Try searching for "milk", "bread", "maggi", "chips", or browse categories above
              </p>
            </div>
          )}
        </div>
      )}

      {/* Default content: popular & fresh picks */}
      {!showResults && (
        <div className="search-results">
          {isHomeLoading ? (
            <div className="product-grid" style={{ opacity: 0.6 }}>
              <div className="product-grid__title">🛒 Loading...</div>
              {[1, 2, 3, 4].map(i => <SkeletonCard key={i} />)}
            </div>
          ) : (
            <>
              <div className="product-grid" style={{ paddingBottom: 0 }}>
                {trendingProducts.length > 0 && (
                  <>
                    <div className="product-grid__title" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--primary)' }}>
                      🔥 Trending Near You
                    </div>
                  </>
                )}
              </div>
              {trendingProducts.length > 0 && (
                <div className="trending-scroll">
                  {trendingProducts.map((product, i) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={i}
                      delay={0.05}
                      onSelect={setSelectedProduct}
                      onAdd={addItem}
                    />
                  ))}
                </div>
              )}

              <div className="product-grid">
                {popularProducts.length > 0 && (
                  <>
                    <div className="product-grid__title">🛒 Popular on Flit</div>
                    {popularProducts.map((product, i) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        index={i}
                        delay={0.1}
                        onSelect={setSelectedProduct}
                        onAdd={addItem}
                      />
                    ))}
                  </>
                )}

                {freshProducts.length > 0 && (
                  <>
                    <div className="product-grid__title">🥦 Fresh Picks</div>
                    {freshProducts.map((product, i) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        index={i}
                        delay={0.2}
                        onSelect={setSelectedProduct}
                        onAdd={addItem}
                      />
                    ))}
                  </>
                )}

                {snackProducts.length > 0 && (
                  <>
                    <div className="product-grid__title">🍿 Snack Time</div>
                    {snackProducts.map((product, i) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        index={i}
                        delay={0.3}
                        onSelect={setSelectedProduct}
                        onAdd={addItem}
                      />
                    ))}
                  </>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNav />

      {/* Comparison Sheet */}
      <AnimatePresence>
        {selectedProduct && (
          <ComparisonSheet
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAdd={(product, platformId) => {
              addItem(product, platformId);
              setSelectedProduct(null);
            }}
          />
        )}
      </AnimatePresence>
      <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// SkeletonCard
// ═══════════════════════════════════════════════════
function SkeletonCard() {
  return (
    <div className="product-card" style={{ pointerEvents: 'none' }}>
      <div className="product-card__image-wrap" style={{ background: 'var(--surface-hover)' }}></div>
      <div className="product-card__body">
        <div style={{ height: 12, width: '40%', background: 'var(--border-light)', borderRadius: 4, marginBottom: 8 }}></div>
        <div style={{ height: 16, width: '80%', background: 'var(--border)', borderRadius: 4, marginBottom: 12 }}></div>
        <div style={{ height: 20, width: '30%', background: 'var(--border)', borderRadius: 4, marginBottom: 12 }}></div>
        <div style={{ height: 36, width: '100%', background: 'var(--border)', borderRadius: 8 }}></div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════
// ProductCard — extracted for reuse
// ═══════════════════════════════════════════════════
function ProductCard({ product, index, delay = 0, onSelect, onAdd }) {
  const best = getBestPrice(product);
  const platformCount = Object.keys(product.platforms).length;
  const firstMrp = Object.values(product.platforms)[0]?.mrp || 0;
  const hasDiff = Object.values(product.platforms).some(
    (p) => p.inStock && p.price !== best.price
  );
  const discount = firstMrp > 0
    ? Math.round(((firstMrp - best.price) / firstMrp) * 100)
    : 0;

  const platformColors = {
    blinkit: '#F8CB46',
    zepto: '#7B2FF7',
    instamart: '#FC8019',
    bigbasket: '#84C225',
    jiomart: '#0078AD',
  };

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay + index * 0.04 }}
      onClick={() => onSelect(product)}
      whileTap={{ scale: 0.97 }}
    >
      {hasDiff && (
        <div className="product-card__best-badge">BEST PRICE</div>
      )}
      <div className="product-card__image-wrap">
        <div className="product-card__image-placeholder">
          {product.image?.startsWith('http') || product.image?.startsWith('data:image') ? (
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '4px' }} />
          ) : (
            product.image
          )}
        </div>
        <div className="product-card__platforms">
          {Object.entries(product.platforms).map(([pid, info]) =>
            info.inStock ? (
              <div
                key={pid}
                className="product-card__platform-dot"
                style={{ background: platformColors[pid] || '#ccc' }}
                title={pid}
              />
            ) : null
          )}
        </div>
      </div>
      <div className="product-card__body">
        <div className="product-card__weight">{product.weight}</div>
        <div className="product-card__name">{product.name}</div>
        <div className="product-card__price-row">
          <span className="product-card__price">₹{best.price}</span>
          {discount > 0 && (
            <>
              <span className="product-card__mrp">₹{firstMrp}</span>
              <span className="product-card__discount">{discount}% OFF</span>
            </>
          )}
        </div>
        <div style={{
          fontSize: 'var(--fs-xs)',
          color: 'var(--text-muted)',
          marginTop: 2,
        }}>
          on {platformCount} platform{platformCount > 1 ? 's' : ''}
        </div>
        <button
          className="product-card__add-btn"
          onClick={(e) => {
            e.stopPropagation();
            onAdd(product, best.platformId);
          }}
        >
          + ADD
        </button>
      </div>
    </motion.div>
  );
}
