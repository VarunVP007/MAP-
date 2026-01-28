// Dashboard page with financial overview
import { MainLayout } from '@/components/layout/MainLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { BudgetOverview } from '@/components/dashboard/BudgetOverview';
import { SpendingChart } from '@/components/dashboard/SpendingChart';
import { useFinanceData } from '@/hooks/useFinanceData';
import { mockMonthlyData, mockRecommendations } from '@/data/mockData';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  Info
} from 'lucide-react';
import { cn } from '@/lib/utils';

const Dashboard = () => {
  const { transactions, budgets, summary } = useFinanceData();

  // Get recommendation icon based on type
  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="h-5 w-5 text-warning" />;
      case 'success': return <CheckCircle2 className="h-5 w-5 text-success" />;
      default: return <Info className="h-5 w-5 text-info" />;
    }
  };

  return (
    <MainLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's your financial overview for January 2026.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Income"
          value={summary.totalIncome}
          icon={<TrendingDown className="h-5 w-5" />}
          variant="income"
          trend={{ value: 12, isPositive: true }}
          subtitle="This month"
        />
        <StatCard
          title="Total Expenses"
          value={summary.totalExpenses}
          icon={<TrendingUp className="h-5 w-5" />}
          variant="expense"
          trend={{ value: 8, isPositive: false }}
          subtitle="This month"
        />
        <StatCard
          title="Remaining Balance"
          value={summary.balance}
          icon={<Wallet className="h-5 w-5" />}
          variant="balance"
          subtitle="Available to spend"
        />
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <SpendingChart data={mockMonthlyData} />
        </div>
        <div>
          <BudgetOverview budgets={budgets} />
        </div>
      </div>

      {/* Recent Transactions and AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentTransactions transactions={transactions} />
        
        {/* AI Recommendations Panel */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-2 mb-6">
            <Lightbulb className="h-5 w-5 text-primary" />
            <h3 className="font-display font-semibold text-lg">AI Insights</h3>
          </div>

          <div className="space-y-4">
            {mockRecommendations.slice(0, 3).map((rec) => (
              <div 
                key={rec.id}
                className={cn(
                  'p-4 rounded-lg border transition-colors',
                  rec.type === 'warning' && 'bg-warning/5 border-warning/20',
                  rec.type === 'success' && 'bg-success/5 border-success/20',
                  rec.type === 'info' && 'bg-info/5 border-info/20'
                )}
              >
                <div className="flex items-start gap-3">
                  {getRecommendationIcon(rec.type)}
                  <div className="flex-1">
                    <p className="font-medium text-sm mb-1">{rec.title}</p>
                    <p className="text-xs text-muted-foreground">{rec.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <a 
            href="/recommendations" 
            className="block mt-4 text-center text-sm text-primary hover:underline font-medium"
          >
            View all insights →
          </a>
        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;
