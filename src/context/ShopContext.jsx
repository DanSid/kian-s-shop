import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { products } from '../data/catalog';

const ShopContext = createContext(null);
const STORAGE_KEY = 'kiyans-shop:v1';

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
    };
  } catch {
    return null;
  }
}

const initial = { cart: [], wishlist: [] };

function reducer(state, action) {
  switch (action.type) {
    case 'hydrate':
      return action.payload;
    case 'add': {
      const qty = action.qty || 1;
      const existing = state.cart.find((l) => l.id === action.id);
      const cart = existing
        ? state.cart.map((l) => (l.id === action.id ? { ...l, qty: Math.min(l.qty + qty, 99) } : l))
        : [...state.cart, { id: action.id, qty }];
      return { ...state, cart };
    }
    case 'setQty': {
      if (action.qty < 1) return { ...state, cart: state.cart.filter((l) => l.id !== action.id) };
      return { ...state, cart: state.cart.map((l) => (l.id === action.id ? { ...l, qty: Math.min(action.qty, 99) } : l)) };
    }
    case 'remove':
      return { ...state, cart: state.cart.filter((l) => l.id !== action.id) };
    case 'clear':
      return { ...state, cart: [] };
    case 'wishlist': {
      const has = state.wishlist.includes(action.id);
      return { ...state, wishlist: has ? state.wishlist.filter((i) => i !== action.id) : [...state.wishlist, action.id] };
    }
    default:
      return state;
  }
}

const byId = new Map(products.map((p) => [p.id, p]));

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const stored = readStored();
    if (stored) dispatch({ type: 'hydrate', payload: stored });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable (private mode) — cart just won't persist */
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const lines = useMemo(
    () => state.cart.map((l) => ({ ...l, product: byId.get(l.id) })).filter((l) => l.product),
    [state.cart],
  );

  const value = useMemo(() => {
    const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
    const savings = lines.reduce(
      (sum, l) => sum + (l.product.oldPrice ? (l.product.oldPrice - l.product.price) * l.qty : 0),
      0,
    );
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    const freeShippingAt = 500;

    return {
      lines,
      count,
      subtotal,
      savings,
      freeShippingAt,
      shipping: subtotal === 0 || subtotal >= freeShippingAt ? 0 : 35,
      wishlist: state.wishlist,
      cartOpen,
      setCartOpen,
      toast,
      addToCart: (product, qty = 1) => {
        dispatch({ type: 'add', id: product.id, qty });
        setToast({ product, qty });
      },
      setQty: (id, qty) => dispatch({ type: 'setQty', id, qty }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
      toggleWishlist: (id) => dispatch({ type: 'wishlist', id }),
      inWishlist: (id) => state.wishlist.includes(id),
    };
  }, [lines, state.wishlist, cartOpen, toast]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside <ShopProvider>');
  return ctx;
}
