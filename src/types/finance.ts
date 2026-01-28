// Type definitions for the Financial Optimizer application

export type TransactionType = 'income' | 'expense';

export type ExpenseCategory = 
  | 'food'
  | 'transport'
  | 'utilities'
  | 'entertainment'
  | 'shopping'
  | 'healthcare'
  | 'education'
  | 'other';

export type IncomeCategory = 
  | 'salary'
  | 'freelance'
  | 'investments'
  | 'gifts'
  | 'other';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: ExpenseCategory | IncomeCategory;
  description: string;
  type: TransactionType;
}

export interface Budget {
  id: string;
  category: ExpenseCategory;
  limit: number;
  spent: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  createdAt: string;
}

export interface Recommendation {
  id: string;
  type: 'warning' | 'success' | 'info';
  title: string;
  description: string;
  actionable: boolean;
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
}

export interface CategorySpending {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}
