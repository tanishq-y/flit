import { motion } from 'framer-motion';
import { Clock, MapPin, X } from 'lucide-react';
import { platforms } from '../data/platforms';
import { getBestPrice } from '../data/products';

export default function ComparisonSheet({ product, onClose, onAdd }) {
  const best = getBestPrice(product);

  const rows = platforms
    .map((p) => {
      const info = product.platforms[p.id];
      if (!info) return null;
      return {
        ...p,
        price: info.price,
        mrp: info.mrp,
        inStock: info.inStock,
        darkStoreDistance: info.darkStoreDistance,
        isBest: p.id === best.platformId,
        eta: `${p.baseETA[0]}–${p.baseETA[1]} min`,
      };
    })
    .filter(Boolean)
    .sort((a, b) => {
      if (a.inStock && !b.inStock) return -1;
      if (!a.inStock && b.inStock) return 1;
      return a.price - b.price;
    });

  return (
    <motion.div
      className="comparison-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="comparison-sheet"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="comparison-sheet__handle" />

        <div className="comparison-sheet__header">
          <img
            src={product.image}
            alt={product.name}
            className="comparison-sheet__product-img"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <div className="comparison-sheet__product-info">
            <h3>{product.name}</h3>
            <p>{product.weight} · {product.brand}</p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'var(--bg)',
              borderRadius: 'var(--radius-pill)',
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div className="comparison-sheet__body">
          {rows.map((row, i) => (
            <motion.div
              key={row.id}
              className={`comparison-row ${
                row.isBest ? 'comparison-row--best' : ''
              } ${!row.inStock ? 'comparison-row--unavailable' : ''}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              {row.isBest && (
                <span className="comparison-row__best-tag">★ Best Price</span>
              )}

              <div
                className="comparison-row__logo"
                style={{ background: row.bgColor }}
              >
                {row.logo}
              </div>

              <div className="comparison-row__info">
                <div className="comparison-row__platform">{row.name}</div>
                <div className="comparison-row__meta">
                  <span className="comparison-row__eta">
                    <Clock size={10} /> {row.eta}
                  </span>
                  <span className="comparison-row__distance">
                    <MapPin size={10} /> {row.darkStoreDistance} km
                  </span>
                  <span
                    className={`comparison-row__stock ${
                      row.inStock
                        ? 'comparison-row__stock--in'
                        : 'comparison-row__stock--out'
                    }`}
                  >
                    {row.inStock ? 'In stock' : 'Out of stock'}
                  </span>
                </div>
              </div>

              <div className="comparison-row__price">
                <div className="comparison-row__price-value">₹{row.price}</div>
                {row.price < row.mrp && (
                  <div className="comparison-row__price-mrp">₹{row.mrp}</div>
                )}
              </div>

              {row.inStock && (
                <button
                  className={`comparison-row__add-btn ${
                    row.isBest
                      ? 'comparison-row__add-btn--primary'
                      : 'comparison-row__add-btn--secondary'
                  }`}
                  onClick={() => onAdd(product, row.id)}
                >
                  ADD
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
