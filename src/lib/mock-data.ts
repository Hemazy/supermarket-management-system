import { Product, Order, User, Expense, ExpenseCategory } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Fresh Orange Juice',
    category: 'Beverages',
    price: 4.50,
    costPrice: 2.20,
    stock: 50,
    minStockLevel: 15,
    image: PlaceHolderImages[0].imageUrl,
    description: 'Refreshing and natural orange juice packed with Vitamin C.'
  },
  {
    id: '2',
    name: 'Classic Potato Chips',
    category: 'Snacks',
    price: 2.99,
    costPrice: 1.10,
    stock: 120,
    minStockLevel: 20,
    image: PlaceHolderImages[1].imageUrl,
    description: 'Crispy, salty, and perfect for sharing.'
  },
  {
    id: '3',
    name: 'Eco-Friendly Dish Soap',
    category: 'Household items',
    price: 3.25,
    costPrice: 1.80,
    stock: 8,
    minStockLevel: 10,
    image: PlaceHolderImages[2].imageUrl,
    description: 'Tough on grease, gentle on the environment.'
  },
  {
    id: '4',
    name: 'Whole Wheat Bread',
    category: 'Groceries',
    price: 2.50,
    costPrice: 0.90,
    stock: 25,
    minStockLevel: 10,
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
    subtotal: 11.50,
    vat: 1.73,
    totalAmount: 13.23,
    status: 'Delivered',
    paymentMethod: 'Card',
    createdAt: '2024-03-20T10:00:00Z'
  },
  {
    id: 'ORD-1002',
    customerId: 'cust-2',
    customerName: 'Jane Smith',
    items: [
      { productId: '2', name: 'Classic Potato Chips', quantity: 3, price: 2.99 }
    ],
    subtotal: 8.97,
    vat: 1.35,
    totalAmount: 10.32,
    status: 'Completed',
    paymentMethod: 'Cash',
    createdAt: '2024-03-21T14:30:00Z'
  },
  {
    id: 'ORD-1003',
    customerId: 'cust-3',
    customerName: 'Robert Johnson',
    items: [
      { productId: '1', name: 'Fresh Orange Juice', quantity: 5, price: 4.50 }
    ],
    subtotal: 22.50,
    vat: 3.38,
    totalAmount: 25.88,
    status: 'Pending',
    paymentMethod: 'Transfer',
    createdAt: '2024-03-22T09:15:00Z'
  },
  {
    id: 'ORD-1004',
    customerId: 'cust-4',
    customerName: 'Sarah Williams',
    items: [
      { productId: '3', name: 'Eco-Friendly Dish Soap', quantity: 2, price: 3.25 }
    ],
    subtotal: 6.50,
    vat: 0.98,
    totalAmount: 7.48,
    status: 'Cancelled',
    paymentMethod: 'Card',
    createdAt: '2024-03-23T16:45:00Z'
  }
];

export const MOCK_USER: User = {
  id: 'user-1',
  name: 'Alex Manager',
  email: 'alex@marketflow.com',
  role: 'Admin',
  status: 'Active',
  joinedDate: '2023-01-15'
};

export const MOCK_STAFF: User[] = [
  {
    id: 'staff-1',
    name: 'Michael Chen',
    email: 'michael@marketflow.com',
    role: 'Manager',
    status: 'Active',
    joinedDate: '2023-05-10',
    lastActive: '2024-03-25T14:20:00Z'
  },
  {
    id: 'staff-2',
    name: 'Sarah Parker',
    email: 'sarah@marketflow.com',
    role: 'Cashier',
    status: 'Active',
    joinedDate: '2023-08-15',
    lastActive: '2024-03-25T16:45:00Z'
  },
  {
    id: 'staff-3',
    name: 'David Wilson',
    email: 'david@marketflow.com',
    role: 'Cashier',
    status: 'Inactive',
    joinedDate: '2023-11-20',
    lastActive: '2024-02-15T09:30:00Z'
  },
  {
    id: 'staff-4',
    name: 'Emily Davis',
    email: 'emily@marketflow.com',
    role: 'Staff',
    status: 'Active',
    joinedDate: '2024-01-05',
    lastActive: '2024-03-24T18:10:00Z'
  }
];

export const BEST_SELLING_PRODUCTS = [
  { name: 'Fresh Orange Juice', sales: 450, revenue: 2025 },
  { name: 'Whole Wheat Bread', sales: 380, revenue: 950 },
  { name: 'Classic Potato Chips', sales: 310, revenue: 926.9 },
  { name: 'Eco-Friendly Soap', sales: 120, revenue: 390 },
];

export const CUSTOMER_GROWTH_DATA = [
  { month: 'Jan', customers: 450 },
  { month: 'Feb', customers: 520 },
  { month: 'Mar', customers: 610 },
  { month: 'Apr', customers: 740 },
  { month: 'May', customers: 890 },
  { month: 'Jun', customers: 1035 },
];

export const INVENTORY_DISTRIBUTION = [
  { name: 'Beverages', value: 400 },
  { name: 'Snacks', value: 300 },
  { name: 'Household', value: 200 },
  { name: 'Groceries', value: 500 },
];

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Salaries', 'Utilities', 'Delivery', 'Packaging', 'Maintenance', 'Marketing', 'Others'
];

export const MOCK_EXPENSES: Expense[] = [
  {
    id: 'EXP-001',
    title: 'Staff Salaries - March',
    amount: 8500.00,
    category: 'Salaries',
    date: '2024-03-25',
    status: 'Paid',
    description: 'Monthly payroll for 5 staff members.'
  },
  {
    id: 'EXP-002',
    title: 'Electricity Bill',
    amount: 1200.50,
    category: 'Utilities',
    date: '2024-03-20',
    status: 'Paid',
    description: 'Main supermarket floor and warehouse cooling.'
  },
  {
    id: 'EXP-003',
    title: 'Biodegradable Bags',
    amount: 450.00,
    category: 'Packaging',
    date: '2024-03-18',
    status: 'Paid',
    description: 'Bulk order for eco-friendly carry bags.'
  },
  {
    id: 'EXP-004',
    title: 'Logistics Partner Fee',
    amount: 800.00,
    category: 'Delivery',
    date: '2024-03-28',
    status: 'Pending',
    description: 'Weekly home delivery service charges.'
  }
];
