// Budget overview with progress bars for dashboard
import { Budget } from '@/types/finance';
import { categoryConfig } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { AlertTriangle } from 'lucide-react';

interface BudgetOverviewProps {
  budgets: Budget[];
  limit?: number;
}

export function BudgetOverview({ budgets, limit = 4 }: BudgetOverviewProps) {
  // Sort by percentage spent and take top items
  const sortedBudgets = [...budgets]
    .sort((a, b) => (b.spent / b.limit) - (a.spent / a.limit))
    .slice(0, limit);

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display font-semibold text-lg">Budget Overview</h3>
        <a 
          href="/budget" 
          className="text-sm text-primary hover:underline font-medium"
        >
          Manage
        </a>
      </div>

      <div className="space-y-5">
        {sortedBudgets.map((budget) => {
          const config = categoryConfig[budget.category as keyof typeof categoryConfig];
          const percentage = Math.round((budget.spent / budget.limit) * 100);
          const isOverBudget = percentage > 100;
          const isNearLimit = percentage >= 80 && percentage <= 100;

          return (
            <div key={budget.id} className="space-y-2">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{config?.icon}</span>
                  <span className="font-medium text-sm">{config?.label}</span>
                  {(isOverBudget || isNearLimit) && (
                    <AlertTriangle className={cn(
                      'h-4 w-4',
                      isOverBudget ? 'text-destructive' : 'text-warning'
                    )} />
                  )}
                </div>
                <span className="text-sm text-muted-foreground">
                  ₹{budget.spent.toLocaleString()} / ₹{budget.limit.toLocaleString()}
                </span>
              </div>

              {/* Progress bar */}
              <div className="progress-bar">
                <div 
                  className={cn(
                    'progress-bar-fill',
                    isOverBudget && 'bg-destructive',
                    isNearLimit && 'bg-warning',
                    !isOverBudget && !isNearLimit && 'bg-primary'
                  )}
                  style={{ 
                    width: `${Math.min(percentage, 100)}%`,
                  }}
                />
              </div>

              {/* Percentage */}
              <div className="flex justify-end">
                <span className={cn(
                  'text-xs font-medium',
                  isOverBudget && 'text-destructive',
                  isNearLimit && 'text-warning',
                  !isOverBudget && !isNearLimit && 'text-muted-foreground'
                )}>
                  {percentage}% used
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
