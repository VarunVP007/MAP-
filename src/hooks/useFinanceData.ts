// Custom hook for managing financial data with localStorage persistence
import { useState, useEffect, useCallback } from 'react';
import { Transaction, Budget, SavingsGoal } from '@/types/finance';
import { 
  mockTransactions, 
  mockBudgets, 
  mockSavingsGoals 
} from '@/data/mockData';

const STORAGE_KEYS = {
  transactions: 'finance_transactions',
  budgets: 'finance_budgets',
  goals: 'finance_goals',
};

export function useFinanceData() {
  // Initialize state from localStorage or mock data
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.transactions);
    return stored ? JSON.parse(stored) : mockTransactions;
  });

  const [budgets, setBudgets] = useState<Budget[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.budgets);
    return stored ? JSON.parse(stored) : mockBudgets;
  });

  const [goals, setGoals] = useState<SavingsGoal[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.goals);
    return stored ? JSON.parse(stored) : mockSavingsGoals;
  });

  // Persist to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.budgets, JSON.stringify(budgets));
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.goals, JSON.stringify(goals));
  }, [goals]);

  // Calculate summary statistics
  const summary = {
    totalIncome: transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),
    totalExpenses: transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0),
    get balance() {
      return this.totalIncome - this.totalExpenses;
    },
  };

  // Add a new transaction
  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Math.random().toString(36).substr(2, 9),
    };
    setTransactions(prev => [newTransaction, ...prev]);

    // Update budget spent amount if expense
    if (transaction.type === 'expense') {
      setBudgets(prev => 
        prev.map(b => 
          b.category === transaction.category 
            ? { ...b, spent: b.spent + transaction.amount }
            : b
        )
      );
    }

    return newTransaction;
  }, []);

  // Delete a transaction
  const deleteTransaction = useCallback((id: string) => {
    const transaction = transactions.find(t => t.id === id);
    if (transaction && transaction.type === 'expense') {
      setBudgets(prev => 
        prev.map(b => 
          b.category === transaction.category 
            ? { ...b, spent: Math.max(0, b.spent - transaction.amount) }
            : b
        )
      );
    }
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, [transactions]);

  // Update budget limit
  const updateBudgetLimit = useCallback((category: string, limit: number) => {
    setBudgets(prev => 
      prev.map(b => b.category === category ? { ...b, limit } : b)
    );
  }, []);

  // Add a savings goal
  const addGoal = useCallback((goal: Omit<SavingsGoal, 'id' | 'createdAt'>) => {
    const newGoal: SavingsGoal = {
      ...goal,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setGoals(prev => [...prev, newGoal]);
    return newGoal;
  }, []);

  // Update goal progress
  const updateGoalProgress = useCallback((id: string, amount: number) => {
    setGoals(prev => 
      prev.map(g => 
        g.id === id 
          ? { ...g, currentAmount: Math.min(g.targetAmount, g.currentAmount + amount) }
          : g
      )
    );
  }, []);

  // Delete a goal
  const deleteGoal = useCallback((id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  }, []);

  return {
    transactions,
    budgets,
    goals,
    summary,
    addTransaction,
    deleteTransaction,
    updateBudgetLimit,
    addGoal,
    updateGoalProgress,
    deleteGoal,
  };
}
