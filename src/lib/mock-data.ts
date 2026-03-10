
import { Product, Order, User, Expense, ExpenseCategory } from './types';

// Mock data is now cleared to allow for fresh Firestore-driven application.
export const MOCK_PRODUCTS: Product[] = [];
export const MOCK_ORDERS: Order[] = [];
export const MOCK_USER: User | null = null;
export const MOCK_STAFF: User[] = [];

export const BEST_SELLING_PRODUCTS: any[] = [];
export const CUSTOMER_GROWTH_DATA: any[] = [];
export const INVENTORY_DISTRIBUTION: any[] = [];

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Salaries', 'Utilities', 'Delivery', 'Packaging', 'Maintenance', 'Marketing', 'Others'
];

export const MOCK_EXPENSES: Expense[] = [];
