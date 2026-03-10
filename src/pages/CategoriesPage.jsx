import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutGrid, ChevronRight } from 'lucide-react';
import BottomNav from '../components/BottomNav';

const CATEGORIES = [
  { id: 'dairy', name: 'Milk, Curd & Paneer', icon: '🥛' },
  { id: 'vegetables', name: 'Fruits & Vegetables', icon: '🥦' },
  { id: 'snacks', name: 'Chips & Namkeen', icon: '🍿' },
  { id: 'bakery', name: 'Bread & Bakery', icon: '🍞' },
  { id: 'beverages', name: 'Cold Drinks & Juices', icon: '🥤' },
  { id: 'atta', name: 'Atta, Rice & Dal', icon: '🌾' },
  { id: 'instant', name: 'Instant Food', icon: '🍜' },
  { id: 'cleaning', name: 'Cleaning & Household', icon: '🧼' },
  { id: 'personal', name: 'Personal Care', icon: '🧴' },
  { id: 'baby', name: 'Baby Care', icon: '👶' },
  { id: 'frozen', name: 'Frozen Food', icon: '🧊' },
  { id: 'biscuits', name: 'Biscuits & Cookies', icon: '🍪' },
];

export default function CategoriesPage() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <header className="header">
        <div className="header__top">
          <div className="header__logo">
            <LayoutGrid size={20} />
            All Categories
          </div>
        </div>
      </header>

      <div className="categories-grid-page">
        {CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.id}
            className="category-card-wide"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => navigate(`/home?cat=${cat.id}`)}
          >
            <div className="category-card-wide__icon">{cat.icon}</div>
            <div className="category-card-wide__info">
              <span className="category-card-wide__name">{cat.name}</span>
              <span className="category-card-wide__count">View items</span>
            </div>
            <ChevronRight size={18} className="category-card-wide__arrow" />
          </motion.div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
