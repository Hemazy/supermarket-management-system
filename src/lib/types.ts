
export type ProductCategory = 'Beverages' | 'Snacks' | 'Household items' | 'Groceries';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  costPrice: number;
  stock: number;
  minStockLevel: number;
  image: string;
  description: string;
  taglines?: string[];
}

export type OrderStatus = 'Pending' | 'Processing' | 'Delivered' | 'Cancelled' | 'Completed';
export type PaymentMethod = 'Cash' | 'Card' | 'Transfer';

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerId?: string;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  vat: number;
  totalAmount: number;
  status: OrderStatus;
  paymentMethod?: PaymentMethod;
  createdAt: string;
}

export interface PurchaseItem {
  productId: string;
  name: string;
  quantity: number;
  costPrice: number;
}

export interface Purchase {
  id: string;
  supplierName: string;
  invoiceNumber?: string;
  items: PurchaseItem[];
  totalCost: number;
  date: string;
  status: 'Received' | 'Ordered' | 'Cancelled';
}

export type UserRole = 'Admin' | 'Manager' | 'Cashier' | 'Staff' | 'Customer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status?: 'Active' | 'Inactive';
  joinedDate?: string;
  lastActive?: string;
}

export interface FinancialMetric {
  label: string;
  value: number;
  change: number;
  type: 'currency' | 'number' | 'percentage';
}

export type ExpenseCategory = 'Salaries' | 'Utilities' | 'Delivery' | 'Packaging' | 'Maintenance' | 'Marketing' | 'Others';

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  description?: string;
  status: 'Paid' | 'Pending';
}

export type SMETaxTier = 'Small' | 'Medium' | 'Large';
