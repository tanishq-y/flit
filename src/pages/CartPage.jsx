import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Clock,
  MapPin,
  ShoppingCart,
  Trash2,
  ExternalLink,
  Star,
  Minus,
  Plus,
  Copy,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { useState } from 'react';
import BottomNav from '../components/BottomNav';

// Mock Valid Coupons
const MOCK_COUPONS = {
  'FLIT50': { code: 'FLIT50', label: '50% off up to ₹100', discountType: 'PERCENT', discountValue: 50, maxCap: 100 },
  'WELCOME': { code: 'WELCOME', label: 'Flat ₹50 off for new users', discountType: 'FLAT', discountValue: 50 },
};

export default function CartPage() {
  const {
    items,
    appliedCoupon,
    itemCount,
    removeItem,
    updateQuantity,
    clearCart,
    applyCoupon,
    removeCoupon,
    cartComparison,
  } = useCart();
  const { recordOrder } = useUser();
  const navigate = useNavigate();
  const [copiedPlatform, setCopiedPlatform] = useState(null);
  
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = () => {
    setCouponError('');
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    
    if (MOCK_COUPONS[code]) {
      applyCoupon(MOCK_COUPONS[code]);
      setCouponInput('');
    } else {
      setCouponError('Invalid coupon code');
    }
  };

  const handleOrder = (comp) => {
    recordOrder(comp.platformId, items, comp.grandTotal);
    
    // Construct deep link: usually apps accept a search query parameter
    // e.g., blinkit.com/s/?q=Amul+Milk
    const primaryItem = items[0]?.product?.name || '';
    const query = encodeURIComponent(primaryItem);
    
    let url = comp.deepLink;
    if (url.includes('blinkit')) url = `${comp.deepLink}/s/?q=${query}`;
    if (url.includes('zepto')) url = `${comp.deepLink}/search?q=${query}`;
    // fallback or generic for others
    
    window.open(url, '_blank');
  };

  const handleCopyCart = (comp) => {
    const text = items
      .map((i) => `${i.product.name} (${i.product.weight}) x${i.quantity}`)
      .join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopiedPlatform(comp.platformId);
      setTimeout(() => setCopiedPlatform(null), 2000);
    });
  };

  return (
    <div className="page-container">
      {/* Header */}
      <header className="header">
        <div className="header__top">
          <button
            onClick={() => navigate('/home')}
            style={{
              background: 'var(--bg)',
              borderRadius: 'var(--radius-md)',
              width: 36,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowLeft size={18} />
          </button>
          <div className="header__logo" style={{ flex: 1 }}>
            <ShoppingCart size={20} />
            My Cart
          </div>
        </div>
      </header>

      <div className="cart-page">
        {items.length === 0 ? (
          <motion.div
            className="cart-page__empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="cart-page__empty-icon">🛒</div>
            <h2 className="cart-page__empty-title">Your cart is empty</h2>
            <p className="cart-page__empty-text">
              Add items from the search page to compare prices across platforms
            </p>
            <button
              className="location-page__gps-btn"
              onClick={() => navigate('/home')}
              style={{ marginTop: 'var(--sp-6)', maxWidth: 280, marginInline: 'auto' }}
            >
              Start Shopping
            </button>
          </motion.div>
        ) : (
          <>
            {/* Cart Header */}
            <div className="cart-page__header">
              <h1 className="cart-page__title">
                Your Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})
              </h1>
              <button className="cart-page__clear" onClick={clearCart}>
                <Trash2 size={12} style={{ marginRight: 4, verticalAlign: -1 }} />
                Clear all
              </button>
            </div>

            {/* Cart Items */}
            {items.map((item, i) => (
              <motion.div
                key={item.product.id}
                className="cart-item"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="cart-item__img"
                  onError={(e) => {
                    e.target.src = '';
                    e.target.style.background = 'var(--bg)';
                    e.target.alt = '📦';
                  }}
                />
                <div className="cart-item__info">
                  <div className="cart-item__name">{item.product.name}</div>
                  <div className="cart-item__weight">{item.product.weight}</div>
                </div>
                <div className="cart-item__qty">
                  <button
                    className="cart-item__qty-btn"
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity - 1)
                    }
                  >
                    <Minus size={14} />
                  </button>
                  <span className="cart-item__qty-count">{item.quantity}</span>
                  <button
                    className="cart-item__qty-btn"
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1)
                    }
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </motion.div>
            ))}

            {/* Coupons Section */}
            <div style={{ background: 'var(--surface)', margin: 'var(--sp-4) 0', padding: 'var(--sp-3)', borderRadius: 'var(--radius-lg)', border: '1.5px dashed var(--border-light)' }}>
              <h3 style={{ fontSize: 'var(--fs-sm)', marginBottom: 'var(--sp-2)' }}>Offers & Coupons</h3>
              {appliedCoupon ? (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--success)20', color: 'var(--primary-dark)', padding: 'var(--sp-2) var(--sp-3)', borderRadius: 'var(--radius-md)' }}>
                  <div>
                    <strong style={{ display: 'block' }}>{appliedCoupon.code} applied!</strong>
                    <span style={{ fontSize: 'var(--fs-xs)' }}>{appliedCoupon.label}</span>
                  </div>
                  <button onClick={removeCoupon} style={{ color: 'var(--danger)', fontSize: 'var(--fs-xs)', background: 'transparent', fontWeight: 600 }}>REMOVE</button>
                </div>
              ) : (
                <div>
                  <div style={{ display: 'flex', gap: 'var(--sp-2)' }}>
                    <input 
                      type="text" 
                      placeholder="Enter FLIT50 or WELCOME" 
                      value={couponInput}
                      onChange={(e) => {
                        setCouponInput(e.target.value);
                        setCouponError('');
                      }}
                      style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 'var(--sp-2)', textTransform: 'uppercase' }}
                    />
                    <button 
                      onClick={handleApplyCoupon}
                      style={{ background: 'var(--primary)', color: 'white', padding: '0 var(--sp-4)', borderRadius: 'var(--radius-md)', fontWeight: 600 }}
                    >
                      APPLY
                    </button>
                  </div>
                  {couponError && <div style={{ color: 'var(--danger)', fontSize: 'var(--fs-xs)', marginTop: '4px' }}>{couponError}</div>}
                </div>
              )}
            </div>

            {/* Cart Comparison */}
            <div className="cart-comparison">
              <h2 className="cart-comparison__title">
                <Star size={20} style={{ color: 'var(--accent)' }} />
                Price Comparison
              </h2>

              {cartComparison.map((comp, i) => {
                const isBest = i === 0;
                return (
                  <motion.div
                    key={comp.platformId}
                    className={`cart-comparison-card ${
                      isBest ? 'cart-comparison-card--best' : ''
                    }`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                  >
                    {/* Platform Header */}
                    <div className="cart-comparison-card__header">
                      <div className="cart-comparison-card__platform">
                        <div
                          className="cart-comparison-card__logo"
                          style={{
                            background:
                              comp.platformColor + '20',
                          }}
                        >
                          {comp.platformLogo}
                        </div>
                        <span className="cart-comparison-card__name">
                          {comp.platformName}
                        </span>
                      </div>
                      {isBest && (
                        <span className="cart-comparison-card__best-tag">
                          <Star size={10} /> Best Deal
                        </span>
                      )}
                      {comp.unavailableCount > 0 && (
                        <span className="cart-comparison-card__unavailable">
                          <AlertCircle size={10} style={{ marginRight: 2 }} />
                          {comp.unavailableCount} unavailable
                        </span>
                      )}
                    </div>

                    {/* Fee Breakdown */}
                    <div className="cart-comparison-card__rows">
                      <div className="cart-comparison-card__row">
                        <span>Item Total</span>
                        <span>₹{comp.itemSubtotal}</span>
                      </div>
                      <div
                        className={`cart-comparison-card__row ${
                          comp.deliveryFee === 0 ? 'cart-comparison-card__row--free' : ''
                        }`}
                      >
                        <span>Delivery Fee</span>
                        <span>
                          {comp.deliveryFee === 0 ? 'FREE' : `₹${comp.deliveryFee}`}
                        </span>
                      </div>
                      <div className="cart-comparison-card__row">
                        <span>Platform Fee</span>
                        <span>₹{comp.platformFee}</span>
                      </div>
                      <div className="cart-comparison-card__row">
                        <span>Handling Charge</span>
                        <span>₹{comp.handlingCharge}</span>
                      </div>
                      {comp.smallCartFee > 0 && (
                        <div className="cart-comparison-card__row">
                          <span>Small Cart Fee</span>
                          <span>₹{comp.smallCartFee}</span>
                        </div>
                      )}
                      {comp.discountAmount > 0 && (
                        <div className="cart-comparison-card__row" style={{ color: 'var(--success)', fontWeight: 600 }}>
                          <span>Coupon Discount</span>
                          <span>-₹{comp.discountAmount}</span>
                        </div>
                      )}
                    </div>

                    <div className="cart-comparison-card__divider" />

                    {/* Grand Total */}
                    <div className="cart-comparison-card__total">
                      <span className="cart-comparison-card__total-label">
                        Grand Total
                      </span>
                      <span className="cart-comparison-card__total-value">
                        ₹{comp.grandTotal}
                      </span>
                    </div>

                    {/* Meta */}
                    <div className="cart-comparison-card__meta">
                      <span className="cart-comparison-card__eta">
                        <Clock size={12} /> {comp.etaMin}–{comp.etaMax} min
                      </span>
                      <span className="cart-comparison-card__avail">
                        {comp.allAvailable ? (
                          <>
                            <CheckCircle2 size={12} style={{ color: 'var(--success)' }} />
                            All items available
                          </>
                        ) : (
                          <>
                            <AlertCircle size={12} style={{ color: 'var(--danger)' }} />
                            {comp.unavailableCount} items missing
                          </>
                        )}
                      </span>
                    </div>

                    {/* Actions */}
                    <button
                      className={`cart-comparison-card__order-btn ${
                        isBest
                          ? 'cart-comparison-card__order-btn--primary'
                          : 'cart-comparison-card__order-btn--secondary'
                      }`}
                      onClick={() => handleOrder(comp)}
                    >
                      <ExternalLink size={16} />
                      Order on {comp.platformName}
                    </button>

                    <button
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 'var(--sp-2)',
                        width: '100%',
                        padding: 'var(--sp-2)',
                        marginTop: 'var(--sp-2)',
                        background: 'transparent',
                        color: 'var(--text-muted)',
                        fontSize: 'var(--fs-xs)',
                        fontWeight: 500,
                      }}
                      onClick={() => handleCopyCart(comp)}
                    >
                      <Copy size={12} />
                      {copiedPlatform === comp.platformId
                        ? 'Cart copied to clipboard! ✓'
                        : 'Copy cart items'}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Bottom Nav */}
      <BottomNav />
    </div>
  );
}
