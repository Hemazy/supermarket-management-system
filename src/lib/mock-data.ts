import { Product, Order, User, Expense, ExpenseCategory } from './types';

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Salaries', 'Utilities', 'Delivery', 'Packaging', 'Maintenance', 'Marketing', 'Others'
];

export const DUMMY_PRODUCTS: Partial<Product>[] = [
  {
    name: "Premium Basmati Rice 5kg",
    category: "Groceries",
    price: 12500,
    costPrice: 9800,
    stock: 45,
    minStockLevel: 10,
    image: "https://picsum.photos/seed/rice/400/400",
    description: "Long-grain aromatic rice imported from the foothills of the Himalayas.",
    taglines: ["Pure Aroma", "Long Grain", "Chef's Choice"]
  },
  {
    name: "Whole Milk 1L",
    category: "Beverages",
    price: 1200,
    costPrice: 950,
    stock: 8,
    minStockLevel: 15,
    image: "https://picsum.photos/seed/milk/400/400",
    description: "Fresh farm-to-table whole milk, pasteurized and homogenized.",
    taglines: ["Fresh Daily", "Rich in Calcium"]
  },
  {
    name: "Oatmeal Cookies",
    category: "Snacks",
    price: 2500,
    costPrice: 1800,
    stock: 12,
    minStockLevel: 5,
    image: "https://picsum.photos/seed/cookies/400/400",
    description: "Hand-baked oatmeal cookies with raisins and a hint of cinnamon.",
    taglines: ["Healthy Snack", "Homemade Taste"]
  },
  {
    name: "Dish Soap 500ml",
    category: "Household items",
    price: 1800,
    costPrice: 1200,
    stock: 30,
    minStockLevel: 10,
    image: "https://picsum.photos/seed/soap/400/400",
    description: "Tough on grease, gentle on hands. Lemon scented.",
    taglines: ["Lemon Fresh", "Ultra Concentrated"]
  },
  {
    name: "Fresh Baguette",
    category: "Groceries",
    price: 800,
    costPrice: 400,
    stock: 15,
    minStockLevel: 20,
    image: "https://picsum.photos/seed/bread/400/400",
    description: "Crispy crust and soft airy inside. Baked every morning.",
    taglines: ["Baked Today", "Artisanal Bread"]
  }
];

export const DUMMY_EXPENSES: Partial<Expense>[] = [
  { title: "Monthly Rent", amount: 450000, category: "Others", date: new Date().toISOString().split('T')[0], status: "Paid", description: "Main store location rent" },
  { title: "Electricity Bill", amount: 85000, category: "Utilities", date: new Date().toISOString().split('T')[0], status: "Paid", description: "PHCN monthly charge" },
  { title: "Staff Salaries", amount: 650000, category: "Salaries", date: new Date().toISOString().split('T')[0], status: "Pending", description: "Monthly payroll for 5 staff" }
];

export const DUMMY_STAFF: Partial<User>[] = [
  { name: "Chidi Okafor", email: "chidi@marketflow.com", role: "Manager", status: "Active", joinedDate: "2024-01-15" },
  { name: "Fatima Yusuf", email: "fatima@marketflow.com", role: "Cashier", status: "Active", joinedDate: "2024-02-10" },
  { name: "John Doe", email: "john@marketflow.com", role: "Staff", status: "Active", joinedDate: "2024-03-01" }
];
