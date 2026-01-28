// Statistic card component for dashboard
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  variant: 'income' | 'expense' | 'balance';
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
}

export function StatCard({ title, value, icon, variant, trend, subtitle }: StatCardProps) {
  const variantClasses = {
    income: 'stat-card-income',
    expense: 'stat-card-expense',
    balance: 'stat-card-balance',
  };

  const iconBgClasses = {
    income: 'bg-success/20 text-success',
    expense: 'bg-destructive/20 text-destructive',
    balance: 'bg-primary/20 text-primary',
  };

  // Format number as currency
  const formattedValue = typeof value === 'number' 
    ? `₹${value.toLocaleString('en-IN')}`
    : value;

  return (
    <div className={cn('stat-card', variantClasses[variant])}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className={cn('p-3 rounded-xl', iconBgClasses[variant])}>
          {icon}
        </div>
        {trend && (
          <div className={cn(
            'flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full',
            trend.isPositive 
              ? 'bg-success/10 text-success' 
              : 'bg-destructive/10 text-destructive'
          )}>
            {trend.isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            <span>{Math.abs(trend.value)}%</span>
          </div>
        )}
      </div>

      {/* Value */}
      <div className="space-y-1">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <p className="text-3xl font-bold font-display tracking-tight">{formattedValue}</p>
        {subtitle && (
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        )}
      </div>

      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none">
        <div className={cn(
          'w-full h-full rounded-full blur-3xl',
          variant === 'income' && 'bg-success',
          variant === 'expense' && 'bg-destructive',
          variant === 'balance' && 'bg-primary'
        )} />
      </div>
    </div>
  );
}
