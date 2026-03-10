import { useNavigate, useLocation } from 'react-router-dom';
import { Search, LayoutGrid, ShoppingCart, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { itemCount } = useCart();

  const navItems = [
    { id: 'explore', label: 'Explore', icon: Search, path: '/home' },
    { id: 'categories', label: 'Categories', icon: LayoutGrid, path: '/categories' },
    { id: 'cart', label: 'Cart', icon: ShoppingCart, path: '/cart', badge: itemCount },
    { id: 'account', label: 'Account', icon: User, path: '/account' },
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;

        return (
          <button
            key={item.id}
            className={`bottom-nav__item ${isActive ? 'bottom-nav__item--active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <div className="bottom-nav__icon-wrapper">
              <Icon size={20} />
              {item.badge > 0 && (
                <span className="bottom-nav__badge">{item.badge}</span>
              )}
              {isActive && (
                <motion.div
                  layoutId="nav-glow"
                  className="bottom-nav__glow"
                  transition={{ type: 'spring', duration: 0.5 }}
                />
              )}
            </div>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
