// Recent transactions list for dashboard
import { Transaction } from '@/types/finance';
import { categoryConfig } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';

interface RecentTransactionsProps {
  transactions: Transaction[];
  limit?: number;
}

export function RecentTransactions({ transactions, limit = 5 }: RecentTransactionsProps) {
  const recentTransactions = transactions.slice(0, limit);

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display font-semibold text-lg">Recent Transactions</h3>
        <a 
          href="/transactions" 
          className="text-sm text-primary hover:underline font-medium"
        >
          View all
        </a>
      </div>

      <div className="space-y-4">
        {recentTransactions.map((transaction) => {
          const config = categoryConfig[transaction.category as keyof typeof categoryConfig];
          const isIncome = transaction.type === 'income';

          return (
            <div 
              key={transaction.id}
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              {/* Icon */}
              <div 
                className="flex h-10 w-10 items-center justify-center rounded-lg text-lg"
                style={{ backgroundColor: `${config?.color}20` }}
              >
                {config?.icon || '📦'}
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{transaction.description}</p>
                <p className="text-xs text-muted-foreground">
                  {config?.label} • {new Date(transaction.date).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                  })}
                </p>
              </div>

              {/* Amount */}
              <div className={cn(
                'flex items-center gap-1 font-semibold',
                isIncome ? 'text-success' : 'text-destructive'
              )}>
                {isIncome ? (
                  <ArrowDownLeft className="h-4 w-4" />
                ) : (
                  <ArrowUpRight className="h-4 w-4" />
                )}
                <span>₹{transaction.amount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          );
        })}
      </div>

      {transactions.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <p>No transactions yet</p>
          <p className="text-sm">Add your first transaction to get started</p>
        </div>
      )}
    </div>
  );
}
