// Budget planning page with category limits
import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useFinanceData } from '@/hooks/useFinanceData';
import { categoryConfig } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { 
  Wallet, 
  AlertTriangle, 
  CheckCircle2,
  Edit2,
  Save
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';

const Budget = () => {
  const { budgets, summary, updateBudgetLimit } = useFinanceData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<string>('');

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);

  const handleEditStart = (id: string, currentLimit: number) => {
    setEditingId(id);
    setEditValue(currentLimit.toString());
  };

  const handleEditSave = (category: string) => {
    const newLimit = parseFloat(editValue);
    if (!isNaN(newLimit) && newLimit > 0) {
      updateBudgetLimit(category, newLimit);
    }
    setEditingId(null);
  };

  return (
    <MainLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2">Budget Planner</h1>
        <p className="text-muted-foreground">
          Set and manage your monthly spending limits
        </p>
      </div>

      {/* Budget Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Monthly Income */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-success/20 text-success">
              <Wallet className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Monthly Income</span>
          </div>
          <p className="text-3xl font-bold font-display">₹{summary.totalIncome.toLocaleString('en-IN')}</p>
        </div>

        {/* Total Budget */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-primary/20 text-primary">
              <Wallet className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Total Budget</span>
          </div>
          <p className="text-3xl font-bold font-display">₹{totalBudget.toLocaleString('en-IN')}</p>
        </div>

        {/* Remaining */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-info/20 text-info">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Budget Remaining</span>
          </div>
          <p className="text-3xl font-bold font-display">₹{(totalBudget - totalSpent).toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="bg-card rounded-xl border border-border p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-lg">Overall Budget Usage</h3>
          <span className="text-sm text-muted-foreground">
            ₹{totalSpent.toLocaleString('en-IN')} of ₹{totalBudget.toLocaleString('en-IN')}
          </span>
        </div>
        <Progress value={(totalSpent / totalBudget) * 100} className="h-3" />
        <p className="text-sm text-muted-foreground mt-2">
          {Math.round((totalSpent / totalBudget) * 100)}% of your monthly budget used
        </p>
      </div>

      {/* Category Budgets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {budgets.map((budget) => {
          const config = categoryConfig[budget.category as keyof typeof categoryConfig];
          const percentage = Math.round((budget.spent / budget.limit) * 100);
          const isOverBudget = percentage > 100;
          const isNearLimit = percentage >= 80 && percentage <= 100;
          const remaining = budget.limit - budget.spent;
          const isEditing = editingId === budget.id;

          return (
            <div 
              key={budget.id}
              className={cn(
                'bg-card rounded-xl border p-6 transition-all',
                isOverBudget && 'border-destructive/50 bg-destructive/5',
                isNearLimit && 'border-warning/50 bg-warning/5',
                !isOverBudget && !isNearLimit && 'border-border'
              )}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="flex h-12 w-12 items-center justify-center rounded-xl text-xl"
                    style={{ backgroundColor: `${config?.color}20` }}
                  >
                    {config?.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold">{config?.label}</h4>
                    <p className="text-sm text-muted-foreground">
                      {isEditing ? 'Editing limit...' : `₹${budget.spent.toLocaleString()} spent`}
                    </p>
                  </div>
                </div>

                {/* Status Badge */}
                {isOverBudget && (
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-medium">
                    <AlertTriangle className="h-3 w-3" />
                    Over Budget
                  </div>
                )}
                {isNearLimit && (
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-warning/10 text-warning text-xs font-medium">
                    <AlertTriangle className="h-3 w-3" />
                    Near Limit
                  </div>
                )}
                {!isOverBudget && !isNearLimit && (
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
                    <CheckCircle2 className="h-3 w-3" />
                    On Track
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="progress-bar h-3">
                  <div 
                    className={cn(
                      'progress-bar-fill',
                      isOverBudget && 'bg-destructive',
                      isNearLimit && 'bg-warning',
                      !isOverBudget && !isNearLimit && 'bg-primary'
                    )}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
              </div>

              {/* Budget Details */}
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  {isEditing ? (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Limit: ₹</span>
                      <Input
                        type="number"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="w-24 h-8"
                        autoFocus
                      />
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Limit: <span className="font-medium text-foreground">₹{budget.limit.toLocaleString()}</span>
                    </p>
                  )}
                  <p className="text-sm text-muted-foreground">
                    {remaining >= 0 ? 'Remaining' : 'Over by'}: 
                    <span className={cn(
                      'font-medium ml-1',
                      remaining >= 0 ? 'text-success' : 'text-destructive'
                    )}>
                      ₹{Math.abs(remaining).toLocaleString()}
                    </span>
                  </p>
                </div>

                {isEditing ? (
                  <Button size="sm" onClick={() => handleEditSave(budget.category)}>
                    <Save className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                ) : (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleEditStart(budget.id, budget.limit)}
                  >
                    <Edit2 className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </MainLayout>
  );
};

export default Budget;
