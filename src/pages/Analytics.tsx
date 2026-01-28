// Analytics page with spending charts
import { MainLayout } from '@/components/layout/MainLayout';
import { SpendingChart } from '@/components/dashboard/SpendingChart';
import { mockMonthlyData, mockCategorySpending } from '@/data/mockData';
import { useFinanceData } from '@/hooks/useFinanceData';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { TrendingUp, TrendingDown, BarChart3, PieChartIcon } from 'lucide-react';

const Analytics = () => {
  const { summary, transactions } = useFinanceData();

  // Calculate category breakdown from transactions
  const categoryBreakdown = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  return (
    <MainLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2">Analytics</h1>
        <p className="text-muted-foreground">
          Visualize your spending patterns and financial trends
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="h-5 w-5 text-success" />
            <span className="text-sm text-muted-foreground">Avg. Monthly Income</span>
          </div>
          <p className="text-2xl font-bold font-display">
            ₹{Math.round(mockMonthlyData.reduce((sum, d) => sum + d.income, 0) / mockMonthlyData.length).toLocaleString()}
          </p>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingDown className="h-5 w-5 text-destructive" />
            <span className="text-sm text-muted-foreground">Avg. Monthly Expenses</span>
          </div>
          <p className="text-2xl font-bold font-display">
            ₹{Math.round(mockMonthlyData.reduce((sum, d) => sum + d.expenses, 0) / mockMonthlyData.length).toLocaleString()}
          </p>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            <span className="text-sm text-muted-foreground">Savings Rate</span>
          </div>
          <p className="text-2xl font-bold font-display text-primary">
            {summary.totalIncome > 0 
              ? Math.round(((summary.totalIncome - summary.totalExpenses) / summary.totalIncome) * 100)
              : 0}%
          </p>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-2">
            <PieChartIcon className="h-5 w-5 text-info" />
            <span className="text-sm text-muted-foreground">Top Category</span>
          </div>
          <p className="text-2xl font-bold font-display">
            {mockCategorySpending[0]?.category || 'N/A'}
          </p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Trends */}
        <SpendingChart data={mockMonthlyData} />

        {/* Category Pie Chart */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-display font-semibold text-lg mb-6">Expense Distribution</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockCategorySpending}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="amount"
                  nameKey="category"
                >
                  {mockCategorySpending.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Amount']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            {mockCategorySpending.map((item) => (
              <div key={item.category} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-muted-foreground">
                  {item.category} ({item.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Comparison Bar Chart */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-display font-semibold text-lg mb-6">Category Breakdown</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={mockCategorySpending}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
            >
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="hsl(var(--border))" 
                horizontal={true}
                vertical={false}
              />
              <XAxis 
                type="number"
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                tickFormatter={(value) => `₹${value}`}
              />
              <YAxis 
                type="category"
                dataKey="category"
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                width={70}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Amount']}
              />
              <Bar 
                dataKey="amount" 
                radius={[0, 4, 4, 0]}
              >
                {mockCategorySpending.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </MainLayout>
  );
};

export default Analytics;
