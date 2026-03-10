import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { LocationProvider } from './context/LocationContext';
import { CartProvider } from './context/CartContext';
import LocationPage from './pages/LocationPage';
import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';
import CategoriesPage from './pages/CategoriesPage';
import AccountPage from './pages/AccountPage';
import { ErrorBoundary } from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <UserProvider>
      <LocationProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LocationPage />} />
              <Route path="/home" element={<HomePage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </LocationProvider>
    </UserProvider>
    </ErrorBoundary>
  );
}

export default App;
