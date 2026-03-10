
"use client"

import { useState, useEffect } from 'react';
import { Product, OrderItem, User } from './types';
import { useAuth, useUser } from '@/firebase';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';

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
  const { user, loading } = useUser();
  const auth = useAuth();

  const login = async (email: string, pass: string) => {
    if (!auth) return;
    return signInWithEmailAndPassword(auth, email, pass);
  };

  const logout = async () => {
    if (!auth) return;
    return signOut(auth);
  };

  return { 
    user: user ? {
      id: user.uid,
      name: user.displayName || 'User',
      email: user.email || '',
      role: 'Admin' // Roles would typically be in custom claims or Firestore
    } : null, 
    login, 
    logout, 
    isAuthenticated: !!user,
    loading
  };
}
