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

const performanceData = [
  { name: 'Mon', sales: 4000, profit: 2400, expenses: 1600 },
  { name: 'Tue', sales: 3000, profit: 1398, expenses: 1602 },
  { name: 'Wed', sales: 9000, profit: 6800, expenses: 2200 },
  { name: 'Thu', sales: 2780, profit: 1908, expenses: 872 },
  { name: 'Fri', sales: 1890, profit: 1200, expenses: 690 },
  { name: 'Sat', sales: 5390, profit: 3800, expenses: 1590 },
  { name: 'Sun', sales: 3490, profit: 2300, expenses: 1190 },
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

const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--accent))', '#9333ea'];

export default function DashboardPage() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-headline font-bold text-primary">Supermarket Control Center</h1>
        <p className="text-muted-foreground font-body">Real-time performance analytics and operational overview.</p>
      </div>

      <StatsGrid metrics={dashboardMetrics} />

      <div className="grid gap-6 lg:grid-cols-7">
        {/* Main Sales Performance */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Financial Performance</CardTitle>
            <CardDescription>Daily revenue, profit, and expenses for the current week.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="sales" name="Total Sales" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="profit" name="Net Profit" stroke="hsl(var(--secondary))" fillOpacity={1} fill="url(#colorProfit)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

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
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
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
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2} 
                  dot={{ r: 4, fill: "hsl(var(--primary))" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Profit vs Expenses Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Profit vs Expenses</CardTitle>
            <CardDescription>Comparative breakdown of operational efficiency.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="profit" name="Profit" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        {/* Best Selling Products */}
        <Card className="lg:col-span-4">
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
      </div>

      {/* Inventory Low Stock Table */}
      <Card>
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
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}