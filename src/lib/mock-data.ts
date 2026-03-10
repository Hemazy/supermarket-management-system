import { Product, Order, User } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Fresh Orange Juice',
    category: 'Beverages',
    price: 4.50,
    stock: 50,
    image: PlaceHolderImages[0].imageUrl,
    description: 'Refreshing and natural orange juice packed with Vitamin C.'
  },
  {
    id: '2',
    name: 'Classic Potato Chips',
    category: 'Snacks',
    price: 2.99,
    stock: 120,
    image: PlaceHolderImages[1].imageUrl,
    description: 'Crispy, salty, and perfect for sharing.'
  },
  {
    id: '3',
    name: 'Eco-Friendly Dish Soap',
    category: 'Household items',
    price: 3.25,
    stock: 8,
    image: PlaceHolderImages[2].imageUrl,
    description: 'Tough on grease, gentle on the environment.'
  },
  {
    id: '4',
    name: 'Whole Wheat Bread',
    category: 'Groceries',
    price: 2.50,
    stock: 25,
    image: PlaceHolderImages[3].imageUrl,
    description: 'Freshly baked daily with 100% whole grain wheat.'
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    customerId: 'cust-1',
    customerName: 'John Doe',
    items: [
      { productId: '1', name: 'Fresh Orange Juice', quantity: 2, price: 4.50 },
      { productId: '4', name: 'Whole Wheat Bread', quantity: 1, price: 2.50 }
    ],
    totalAmount: 11.50,
    status: 'Delivered',
    createdAt: '2023-11-20T10:00:00Z'
  },
  {
    id: 'ORD-1002',
    customerId: 'cust-2',
    customerName: 'Jane Smith',
    items: [
      { productId: '2', name: 'Classic Potato Chips', quantity: 3, price: 2.99 }
    ],
    totalAmount: 8.97,
    status: 'Processing',
    createdAt: '2023-11-21T14:30:00Z'
  }
];

export const MOCK_USER: User = {
  id: 'user-1',
  name: 'Alex Manager',
  email: 'alex@marketflow.com',
  role: 'Admin'
};