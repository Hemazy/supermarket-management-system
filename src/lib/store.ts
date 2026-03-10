"use client"

import { useState, useEffect } from 'react';
import { Product, OrderItem, User } from './types';

/**
 * Mocking the user session for an open-access administrative experience.
 * This bypasses Firebase Auth gates while keeping the UI consistent.
 */
const MOCK_ADMIN_USER: User = {
  id: 'admin-root',
  name: 'System Administrator',
  email: 'admin@marketflow.com',
  role: 'Admin',
  status: 'Active'
};

export function useCart() {
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('marketflow_cart');
    if (saved) setCartItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('marketflow_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => 
          item.productId === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { productId: product.id, name: product.name, price: product.price, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.productId !== productId));
  };

  const clearCart = () => setCartItems([]);

  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return { cartItems, addToCart, removeFromCart, clearCart, total };
}

export function useSession() {
  // Authentication is removed. Returning a static authenticated state.
  const [user, setUser] = useState<User | null>(MOCK_ADMIN_USER);
  const [loading, setLoading] = useState(false);

  const login = async (email: string, pass: string) => {
    // Simply resolve to simulate successful login
    setLoading(true);
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setUser(MOCK_ADMIN_USER);
        setLoading(false);
        resolve();
      }, 500);
    });
  };

  const logout = async () => {
    setLoading(true);
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setUser(null);
        setLoading(false);
        resolve();
      }, 300);
    });
  };

  return { 
    user, 
    login, 
    logout, 
    isAuthenticated: true, // Always true to bypass gates
    loading
  };
}
