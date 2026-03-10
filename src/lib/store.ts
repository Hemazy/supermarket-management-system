"use client"

import { useState, useEffect } from 'react';
import { Product, OrderItem, User } from './types';
import { MOCK_USER } from './mock-data';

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
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('marketflow_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = (role: User['role']) => {
    const newUser = { ...MOCK_USER, role };
    setUser(newUser);
    localStorage.setItem('marketflow_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('marketflow_user');
  };

  return { user, login, logout, isAuthenticated: !!user };
}