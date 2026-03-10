import { Product, Order, User, Expense, ExpenseCategory } from './types';

// Mock data is entirely cleared to enforce Firestore-driven application.
export const MOCK_PRODUCTS: Product[] = [];
export const MOCK_ORDERS: Order[] = [];
export const MOCK_USER: User | null = null;
export const MOCK_STAFF: User[] = [];

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Salaries', 'Utilities', 'Delivery', 'Packaging', 'Maintenance', 'Marketing', 'Others'
];

export const MOCK_EXPENSES: Expense[] = [];
