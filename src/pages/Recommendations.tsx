// AI Recommendations page with financial insights
import { MainLayout } from '@/components/layout/MainLayout';
import { mockRecommendations } from '@/data/mockData';
import { useFinanceData } from '@/hooks/useFinanceData';
import { cn } from '@/lib/utils';
import { 
  Lightbulb, 
  AlertTriangle, 
  CheckCircle2, 
  Info,
  TrendingUp,
  Sparkles,
  Target,
  PiggyBank
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Recommendations = () => {
  const { summary, budgets, goals } = useFinanceData();

  // Generate dynamic recommendations based on actual data
  const dynamicRecommendations = [];

  // Check savings rate
  const savingsRate = summary.totalIncome > 0 
    ? ((summary.totalIncome - summary.totalExpenses) / summary.totalIncome) * 100
    : 0;

  if (savingsRate < 20) {
    dynamicRecommendations.push({
      id: 'low-savings',
      type: 'warning' as const,
      title: 'Low Savings Rate',
      description: `Your current savings rate is ${savingsRate.toFixed(1)}%. Financial experts recommend saving at least 20% of your income. Consider reviewing your expenses.`,
      actionable: true,
    });
  } else if (savingsRate >= 30) {
    dynamicRecommendations.push({
      id: 'great-savings',
      type: 'success' as const,
      title: 'Excellent Savings Rate!',
      description: `You're saving ${savingsRate.toFixed(1)}% of your income. Keep up the great work! Consider investing the surplus for better returns.`,
      actionable: false,
    });
  }

  // Check for over-budget categories
  const overBudgetCategories = budgets.filter(b => b.spent > b.limit);
  if (overBudgetCategories.length > 0) {
    dynamicRecommendations.push({
      id: 'over-budget',
      type: 'warning' as const,
      title: 'Budget Exceeded',
      description: `You've exceeded your budget in ${overBudgetCategories.length} ${overBudgetCategories.length === 1 ? 'category' : 'categories'}. Review your spending to stay on track.`,
      actionable: true,
    });
  }

  // Check goal progress
  const activeGoals = goals.filter(g => g.currentAmount < g.targetAmount);
  if (activeGoals.length > 0) {
    const nearComplete = activeGoals.filter(g => (g.currentAmount / g.targetAmount) >= 0.8);
    if (nearComplete.length > 0) {
      dynamicRecommendations.push({
        id: 'goals-near-complete',
        type: 'success' as const,
        title: 'Goals Almost Complete!',
        description: `${nearComplete.length} of your savings ${nearComplete.length === 1 ? 'goal is' : 'goals are'} more than 80% complete. A small push will help you reach them!`,
        actionable: true,
      });
    }
  }

  // Combine with mock recommendations
  const allRecommendations = [...dynamicRecommendations, ...mockRecommendations];

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="h-6 w-6" />;
      case 'success': return <CheckCircle2 className="h-6 w-6" />;
      default: return <Info className="h-6 w-6" />;
    }
  };

  const getIconBg = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-warning/20 text-warning';
      case 'success': return 'bg-success/20 text-success';
      default: return 'bg-info/20 text-info';
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case 'warning': return 'border-warning/30';
      case 'success': return 'border-success/30';
      default: return 'border-info/30';
    }
  };

  return (
    <MainLayout>
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-xl bg-primary/20 text-primary">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-display font-bold">AI Insights</h1>
        </div>
        <p className="text-muted-foreground">
          Personalized financial recommendations based on your spending patterns
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-primary/20 text-primary">
              <TrendingUp className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Financial Health</span>
          </div>
          <p className="text-3xl font-bold font-display text-primary">
            {savingsRate >= 20 ? 'Good' : savingsRate >= 10 ? 'Fair' : 'Needs Work'}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Based on savings rate & budget adherence
          </p>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-success/20 text-success">
              <PiggyBank className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Monthly Savings</span>
          </div>
          <p className="text-3xl font-bold font-display">
            ₹{summary.balance.toLocaleString('en-IN')}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            {savingsRate.toFixed(1)}% of income
          </p>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-info/20 text-info">
              <Target className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Active Insights</span>
          </div>
          <p className="text-3xl font-bold font-display">{allRecommendations.length}</p>
          <p className="text-sm text-muted-foreground mt-1">
            Personalized recommendations
          </p>
        </div>
      </div>

      {/* Recommendations List */}
      <div className="space-y-4">
        <h2 className="font-display font-semibold text-xl flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          Your Recommendations
        </h2>

        <div className="grid gap-4">
          {allRecommendations.map((rec) => (
            <div 
              key={rec.id}
              className={cn(
                'bg-card rounded-xl border p-6 transition-all hover:shadow-md',
                getBorderColor(rec.type)
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn('p-3 rounded-xl', getIconBg(rec.type))}>
                  {getIcon(rec.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{rec.title}</h3>
                      <p className="text-muted-foreground">{rec.description}</p>
                    </div>
                    {rec.actionable && (
                      <Button variant="outline" size="sm" className="ml-4 shrink-0">
                        Take Action
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-gradient-to-br from-primary/5 to-info/5 rounded-xl border border-primary/20 p-6">
          <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Quick Tips for Better Financial Health
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-medium shrink-0">
                1
              </div>
              <p className="text-sm text-muted-foreground">
                Follow the 50/30/20 rule: 50% needs, 30% wants, 20% savings
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-medium shrink-0">
                2
              </div>
              <p className="text-sm text-muted-foreground">
                Build an emergency fund with 3-6 months of expenses
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-medium shrink-0">
                3
              </div>
              <p className="text-sm text-muted-foreground">
                Review your subscriptions monthly to cut unnecessary expenses
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-medium shrink-0">
                4
              </div>
              <p className="text-sm text-muted-foreground">
                Automate your savings to pay yourself first each month
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Recommendations;
