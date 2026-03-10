
"use client"

import { StatsGrid } from "@/components/dashboard/stats-grid";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MOCK_ORDERS, BEST_SELLING_PRODUCTS, CUSTOMER_GROWTH_DATA, INVENTORY_DISTRIBUTION } from "@/lib/mock-data";
import { FinancialMetric } from "@/lib/types";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from "recharts";

const revenueData = [
  { name: 'Mon', revenue: 4000, profit: 2400 },
  { name: 'Tue', revenue: 3000, profit: 1398 },
  { name: 'Wed', revenue: 9000, profit: 6800 },
  { name: 'Thu', revenue: 2780, profit: 1908 },
  { name: 'Fri', revenue: 1890, profit: 1200 },
  { name: 'Sat', revenue: 5390, profit: 3800 },
  { name: 'Sun', revenue: 3490, profit: 2300 },
];

const salesVolumeData = [
  { name: 'Mon', orders: 120 },
  { name: 'Tue', orders: 98 },
  { name: 'Wed', orders: 250 },
  { name: 'Thu', orders: 110 },
  { name: 'Fri', orders: 85 },
  { name: 'Sat', orders: 210 },
  { name: 'Sun', orders: 145 },
];

const profitExpenseData = [
  { name: 'Week 1', profit: 15400, expenses: 8200 },
  { name: 'Week 2', profit: 12100, expenses: 7900 },
  { name: 'Week 3', profit: 18900, expenses: 9100 },
  { name: 'Week 4', profit: 16500, expenses: 8800 },
];

const dashboardMetrics: FinancialMetric[] = [
  { label: 'Total Sales Today', value: 1245.00, change: 5.2, type: 'currency' },
  { label: 'Revenue This Month', value: 45231.89, change: 20.1, type: 'currency' },
  { label: 'Expenses', value: 12234.50, change: -19, type: 'currency' },
  { label: 'Net Profit', value: 32997.39, change: 12.2, type: 'currency' },
  { label: 'Taxable Income', value: 25000.00, change: 8.5, type: 'currency' },
  { label: 'Low Stock Alerts', value: 12, change: -2, type: 'number' },
  { label: 'Customer Growth', value: 145, change: 10.4, type: 'number' },
];

const CHART_COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))'
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-headline font-bold text-primary">Supermarket Control Center</h1>
        <p className="text-muted-foreground font-body">Real-time performance analytics and operational overview.</p>
      </div>

      <StatsGrid metrics={dashboardMetrics} />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue & Profit Growth</CardTitle>
            <CardDescription>Daily financial performance for the current week.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  name="Revenue" 
                  stroke="hsl(var(--primary))" 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="profit" 
                  name="Net Profit" 
                  stroke="hsl(var(--secondary))" 
                  fillOpacity={0.3} 
                  fill="hsl(var(--secondary))" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Sales Volume Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Volume</CardTitle>
            <CardDescription>Number of completed orders per day.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesVolumeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar 
                  dataKey="orders" 
                  name="Total Orders" 
                  fill="hsl(var(--secondary))" 
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        {/* Inventory Distribution */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Inventory Distribution</CardTitle>
            <CardDescription>Stock levels across major categories.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={INVENTORY_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {INVENTORY_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Profit vs Expenses Bar Chart */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Profit vs Expenses</CardTitle>
            <CardDescription>Comparative breakdown of weekly operational efficiency.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={profitExpenseData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="profit" name="Net Profit" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Customer Growth */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Growth</CardTitle>
            <CardDescription>New registered customers per month.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={CUSTOMER_GROWTH_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="customers" 
                  name="New Customers"
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2} 
                  dot={{ r: 4, fill: "hsl(var(--primary))" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Best Selling Products */}
        <Card>
          <CardHeader>
            <CardTitle>Best Selling Products</CardTitle>
            <CardDescription>Top performers by sales volume.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Units Sold</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {BEST_SELLING_PRODUCTS.map((product) => (
                  <TableRow key={product.name}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{product.sales}</TableCell>
                    <TableCell className="text-right font-bold">${product.revenue.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        {/* Recent Orders Short List */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest customer activity.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_ORDERS.map((order) => (
                <div key={order.id} className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
                  <div className="h-9 w-9 rounded-full bg-muted flex items-center justify-center font-bold text-xs">
                    {order.customerName.charAt(0)}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{order.customerName}</p>
                    <p className="text-xs text-muted-foreground">{order.id}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-sm font-bold">${order.totalAmount.toFixed(2)}</p>
                    <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'} className="text-[10px] h-4">
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Inventory Low Stock Table */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Critical Inventory Alerts</CardTitle>
            <CardDescription>Items that require immediate restocking.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Current Stock</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Eco-Friendly Dish Soap</TableCell>
                  <TableCell>Household items</TableCell>
                  <TableCell className="text-destructive font-bold">8 units</TableCell>
                  <TableCell><Badge variant="destructive">Critical</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Whole Wheat Bread</TableCell>
                  <TableCell>Groceries</TableCell>
                  <TableCell className="text-yellow-600 font-bold">25 units</TableCell>
                  <TableCell><Badge variant="secondary">Restock Soon</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Organic Almond Milk</TableCell>
                  <TableCell>Beverages</TableCell>
                  <TableCell className="text-destructive font-bold">4 units</TableCell>
                  <TableCell><Badge variant="destructive">Critical</Badge></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
