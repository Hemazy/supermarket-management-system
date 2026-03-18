import { Product, Order, User, Expense, ExpenseCategory, Purchase } from './types';

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Salaries', 'Utilities', 'Delivery', 'Packaging', 'Maintenance', 'Marketing', 'Others'
];

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: "prod-1",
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
    id: "prod-2",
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
    id: "prod-3",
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
    id: "prod-4",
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
    id: "prod-5",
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

export const DUMMY_EXPENSES: Expense[] = [
  { id: "exp-1", title: "Lekki Store Rent", amount: 450000, category: "Others", date: "2024-03-01", status: "Paid", description: "Monthly lease for Lekki Phase 1 outlet" },
  { id: "exp-2", title: "Utility - Eko Electric", amount: 85000, category: "Utilities", date: "2024-03-05", status: "Paid", description: "EKEDC commercial tariff" },
  { id: "exp-3", title: "Staff Payroll", amount: 650000, category: "Salaries", date: "2024-03-25", status: "Pending", description: "March salary batch" },
  { id: "exp-4", title: "Packaging Supply", amount: 45000, category: "Packaging", date: "2024-03-10", status: "Paid" }
];

export const DUMMY_STAFF: User[] = [
  { id: "staff-1", name: "Chidi Okafor", email: "chidi@marketflow.com", role: "Manager", status: "Active", joinedDate: "2024-01-15" },
  { id: "staff-2", name: "Fatima Yusuf", email: "fatima@marketflow.com", role: "Cashier", status: "Active", joinedDate: "2024-02-10" },
  { id: "staff-3", name: "Olumide Bakare", email: "olumide@marketflow.com", role: "Staff", status: "Active", joinedDate: "2024-03-01" },
  { id: "staff-4", name: "Ngozi Ezekwesili", email: "ngozi@marketflow.com", role: "Admin", status: "Active", joinedDate: "2023-11-20" }
];

export const DUMMY_ORDERS: Order[] = [
  {
    id: "ord-9921",
    customerName: "Aisha Bello",
    items: [{ productId: "prod-1", name: "Premium Basmati Rice", quantity: 2, price: 12500 }],
    subtotal: 25000,
    vat: 3750,
    totalAmount: 28750,
    status: "Completed",
    paymentMethod: "Card",
    createdAt: "2024-03-10T14:30:00Z"
  },
  {
    id: "ord-9922",
    customerName: "Emeka Obi",
    items: [{ productId: "prod-2", name: "Whole Milk 1L", quantity: 5, price: 1200 }],
    subtotal: 6000,
    vat: 900,
    totalAmount: 6900,
    status: "Pending",
    paymentMethod: "Cash",
    createdAt: "2024-03-11T09:15:00Z"
  },
  {
    id: "ord-9923",
    customerName: "Oluwatobiloba Ajayi",
    items: [{ productId: "prod-3", name: "Oatmeal Cookies", quantity: 3, price: 2500 }],
    subtotal: 7500,
    vat: 1125,
    totalAmount: 8625,
    status: "Completed",
    paymentMethod: "Transfer",
    createdAt: "2024-03-12T11:45:00Z"
  }
];

export const DUMMY_PURCHASES: Purchase[] = [
  {
    id: "pur-1",
    supplierName: "Dangote Group",
    invoiceNumber: "INV-DAN-001",
    items: [{ productId: "prod-1", name: "Premium Basmati Rice", quantity: 100, costPrice: 9000 }],
    totalCost: 900000,
    date: "2024-03-01",
    status: "Received"
  },
  {
    id: "pur-2",
    supplierName: "BUA Foods",
    invoiceNumber: "INV-BUA-005",
    items: [{ productId: "prod-5", name: "Fresh Baguette", quantity: 200, costPrice: 350 }],
    totalCost: 70000,
    date: "2024-03-05",
    status: "Received"
  }
];
