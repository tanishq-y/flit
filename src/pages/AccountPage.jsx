import { motion } from 'framer-motion';
import { User, Package, MapPin, Settings, ChevronRight, LogOut, Clock, Star } from 'lucide-react';
import { useUser } from '../context/UserContext';
import BottomNav from '../components/BottomNav';

export default function AccountPage() {
  const { orderHistory, savedAddresses } = useUser();

  return (
    <div className="page-container">
      <header className="header">
        <div className="header__top">
          <div className="header__logo">
            <User size={20} />
            My Account
          </div>
        </div>
      </header>

      <div className="account-page">
        {/* Profile Card */}
        <div className="profile-section">
          <div className="profile-avatar">
            <User size={32} />
          </div>
          <div className="profile-info">
            <h2 className="profile-name">Niket</h2>
            <p className="profile-phone">+91 98765 43210</p>
          </div>
          <Settings size={20} className="profile-settings" />
        </div>

        {/* Quick Stats */}
        <div className="account-stats">
          <div className="account-stat">
            <span className="account-stat__value">{orderHistory.length}</span>
            <span className="account-stat__label">Orders</span>
          </div>
          <div className="account-stat">
            <span className="account-stat__value">{savedAddresses.length}</span>
            <span className="account-stat__label">Addresses</span>
          </div>
          <div className="account-stat">
            <span className="account-stat__value">4.8</span>
            <span className="account-stat__label">Rating</span>
          </div>
        </div>

        {/* Menu Sections */}
        <div className="account-menu">
          <h3 className="account-menu__section-title">History & Activity</h3>
          
          <div className="account-menu__item">
            <div className="account-menu__icon account-menu__icon--blue">
              <Package size={18} />
            </div>
            <span>My Orders</span>
            <div className="account-menu__tag">{orderHistory.length}</div>
            <ChevronRight size={18} className="account-menu__arrow" />
          </div>

          <div className="account-menu__item">
            <div className="account-menu__icon account-menu__icon--green">
              <Star size={18} />
            </div>
            <span>Ratings & Reviews</span>
            <ChevronRight size={18} className="account-menu__arrow" />
          </div>

          <h3 className="account-menu__section-title">Addresses</h3>
          {savedAddresses.map(addr => (
            <div key={addr.id} className="account-menu__item">
              <div className="account-menu__icon">
                <MapPin size={18} />
              </div>
              <div className="account-menu__address-info">
                <span className="account-menu__address-label">{addr.city}</span>
                <span className="account-menu__address-text">{addr.address}</span>
              </div>
              <ChevronRight size={18} className="account-menu__arrow" />
            </div>
          ))}

          <h3 className="account-menu__section-title">App Settings</h3>
          <div className="account-menu__item">
            <div className="account-menu__icon account-menu__icon--grey">
              <Settings size={18} />
            </div>
            <span>Preferences</span>
            <ChevronRight size={18} className="account-menu__arrow" />
          </div>

          <div className="account-menu__item account-menu__item--logout">
            <div className="account-menu__icon">
              <LogOut size={18} />
            </div>
            <span>Logout</span>
          </div>
        </div>

        {/* Recent Orders Shortlist */}
        {orderHistory.length > 0 && (
          <div className="recent-orders">
            <h3 className="account-menu__section-title">Recent Order</h3>
            <div className="recent-order-card">
              <div className="recent-order-card__header">
                <span className="recent-order-card__date">
                  {new Date(orderHistory[0].date).toLocaleDateString()}
                </span>
                <span className="recent-order-card__status">Delivered</span>
              </div>
              <div className="recent-order-card__details">
                <span>{orderHistory[0].itemsCount} items</span>
                <span className="recent-order-card__total">₹{orderHistory[0].totalCost}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
