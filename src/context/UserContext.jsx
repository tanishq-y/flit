// ═══════════════════════════════════════════════════
// USER CONTEXT — Local Accounts & History
// ═══════════════════════════════════════════════════
import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  // Load from local storage
  const [savedAddresses, setSavedAddresses] = useState(() => {
    try {
      const data = localStorage.getItem('flit_addresses');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  const [orderHistory, setOrderHistory] = useState(() => {
    try {
      const data = localStorage.getItem('flit_orders');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  // Persist to local storage
  useEffect(() => {
    localStorage.setItem('flit_addresses', JSON.stringify(savedAddresses));
  }, [savedAddresses]);

  useEffect(() => {
    localStorage.setItem('flit_orders', JSON.stringify(orderHistory));
  }, [orderHistory]);

  const saveAddress = (addressStr, cityStr) => {
    if (!addressStr || !cityStr) return;
    setSavedAddresses((prev) => {
      // Don't add if already exists
      if (prev.some((a) => a.address === addressStr)) return prev;
      return [{ id: Date.now(), address: addressStr, city: cityStr }, ...prev].slice(0, 5);
    });
  };

  const removeAddress = (id) => {
    setSavedAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const recordOrder = (platformId, items, totalCost) => {
    setOrderHistory((prev) => [
      {
        id: Date.now(),
        date: new Date().toISOString(),
        platformId,
        itemsCount: items.length,
        totalCost,
      },
      ...prev,
    ].slice(0, 10)); // keep last 10
  };

  return (
    <UserContext.Provider
      value={{
        savedAddresses,
        saveAddress,
        removeAddress,
        orderHistory,
        recordOrder,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}
