import { createContext, useContext, useReducer, useMemo, useState, useEffect } from 'react';
import { platforms as platformData } from '../data/platforms';

const CartContext = createContext();

const initialState = {
  items: [], // { product, quantity, selectedPlatform }
  appliedCoupon: null, // { code, label, discountType, discountValue, maxCap }
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'SET_CHARGES':
      return { ...state, platformCharges: action.payload };
    case 'ADD_ITEM': {
      const existing = state.items.find(
        (i) => i.product.id === action.payload.product.id
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.product.id === action.payload.product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [
          ...state.items,
          {
            product: action.payload.product,
            quantity: 1,
            selectedPlatform: action.payload.selectedPlatform || null,
          },
        ],
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          (i) => i.product.id !== action.payload
        ),
      };
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (i) => i.product.id !== action.payload.productId
          ),
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === action.payload.productId
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
      };
    }
    case 'APPLY_COUPON':
      return { ...state, appliedCoupon: action.payload };
    case 'REMOVE_COUPON':
      return { ...state, appliedCoupon: null };
    case 'CLEAR_CART':
      return { ...state, items: [], appliedCoupon: null };
    default:
      return state;
  }
}

function computePlatformTotal(items, platform, state) {
  let itemSubtotal = 0;
  let allAvailable = true;
  let unavailableCount = 0;

  items.forEach(({ product, quantity }) => {
    const pInfo = product.platforms[platform.id];
    if (pInfo && pInfo.inStock) {
      itemSubtotal += pInfo.price * quantity;
    } else {
      allAvailable = false;
      unavailableCount++;
    }
  });

  const charges = state.platformCharges?.[platform.id] || {};
  
  const deliveryFee =
    itemSubtotal >= (charges.free || platform.freeDeliveryThreshold) ? 0 : (charges.delivery ?? platform.deliveryFee);
  const smallCartFee =
    itemSubtotal < (charges.threshold || platform.smallCartThreshold) ? (charges.smallCart ?? platform.smallCartFee) : 0;
  const platformFee = charges.platform ?? platform.platformFee;
  const handlingCharge = charges.handling ?? platform.handlingCharge;
  const surgeAmount = charges.surge || 0; 

  let discountAmount = 0;
  if (state.appliedCoupon) {
    if (state.appliedCoupon.discountType === 'PERCENT') {
      const calculated = (itemSubtotal * state.appliedCoupon.discountValue) / 100;
      discountAmount = Math.min(calculated, state.appliedCoupon.maxCap || Infinity);
    } else if (state.appliedCoupon.discountType === 'FLAT') {
      discountAmount = state.appliedCoupon.discountValue;
    }
    // Prevent discount from being more than item subtotal
    discountAmount = Math.min(discountAmount, itemSubtotal);
  }

  const grandTotal =
    itemSubtotal + deliveryFee + smallCartFee + platformFee + handlingCharge + surgeAmount - discountAmount;

  const etaMin = platform.baseETA[0];
  const etaMax = platform.baseETA[1];

  return {
    platformId: platform.id,
    platformName: platform.name,
    platformColor: platform.color,
    platformLogo: platform.logo,
    deepLink: platform.deepLink,
    itemSubtotal,
    deliveryFee,
    smallCartFee,
    platformFee,
    handlingCharge,
    surgeAmount,
    discountAmount,
    grandTotal: Math.round(grandTotal),
    allAvailable,
    unavailableCount,
    etaMin,
    etaMax,
  };
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { ...initialState, platformCharges: null });

  useEffect(() => {
    async function fetchCharges() {
      try {
        const res = await fetch('http://localhost:3000/api/charges');
        const json = await res.json();
        if (json.success) {
          dispatch({ type: 'SET_CHARGES', payload: json.data });
        }
      } catch (err) {
        console.error('Failed to fetch platform charges', err);
      }
    }
    fetchCharges();
  }, []);

  const addItem = (product, selectedPlatform) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, selectedPlatform } });
  };

  const removeItem = (productId) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const applyCoupon = (couponObj) => {
    dispatch({ type: 'APPLY_COUPON', payload: couponObj });
  };

  const removeCoupon = () => {
    dispatch({ type: 'REMOVE_COUPON' });
  };

  const cartComparison = useMemo(() => {
    if (state.items.length === 0) return [];
    return platformData
      .map((p) => computePlatformTotal(state.items, p, state))
      .sort((a, b) => a.grandTotal - b.grandTotal);
  }, [state.items, state.appliedCoupon]);

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        appliedCoupon: state.appliedCoupon,
        itemCount,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        cartComparison,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
