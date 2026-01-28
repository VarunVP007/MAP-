// Mock data for demonstration purposes
import { Transaction, Budget, SavingsGoal, MonthlyData, CategorySpending, Recommendation } from '@/types/finance';

// Helper to generate unique IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// Sample transactions for the current month
export const mockTransactions: Transaction[] = [
  {
    id: generateId(),
    date: '2026-01-25',
    amount: 5000,
    category: 'salary',
    description: 'Monthly Salary',
    type: 'income',
  },
  {
    id: generateId(),
    date: '2026-01-24',
    amount: 150,
    category: 'food',
    description: 'Grocery Shopping',
    type: 'expense',
  },
  {
    id: generateId(),
    date: '2026-01-23',
    amount: 50,
    category: 'transport',
    description: 'Uber rides',
    type: 'expense',
  },
  {
    id: generateId(),
    date: '2026-01-22',
    amount: 200,
    category: 'utilities',
    description: 'Electricity Bill',
    type: 'expense',
  },
  {
    id: generateId(),
    date: '2026-01-21',
    amount: 80,
    category: 'entertainment',
    description: 'Netflix & Spotify',
    type: 'expense',
  },
  {
    id: generateId(),
    date: '2026-01-20',
    amount: 500,
    category: 'freelance',
    description: 'Freelance Project',
    type: 'income',
  },
  {
    id: generateId(),
    date: '2026-01-19',
    amount: 300,
    category: 'shopping',
    description: 'New Clothes',
    type: 'expense',
  },
  {
    id: generateId(),
    date: '2026-01-18',
    amount: 100,
    category: 'healthcare',
    description: 'Pharmacy',
    type: 'expense',
  },
  {
    id: generateId(),
    date: '2026-01-15',
    amount: 250,
    category: 'education',
    description: 'Online Course',
    type: 'expense',
  },
  {
    id: generateId(),
    date: '2026-01-10',
    amount: 75,
    category: 'food',
    description: 'Restaurant dinner',
    type: 'expense',
  },
];

// Budget allocations per category
export const mockBudgets: Budget[] = [
  { id: generateId(), category: 'food', limit: 500, spent: 225 },
  { id: generateId(), category: 'transport', limit: 200, spent: 50 },
  { id: generateId(), category: 'utilities', limit: 300, spent: 200 },
  { id: generateId(), category: 'entertainment', limit: 150, spent: 80 },
  { id: generateId(), category: 'shopping', limit: 400, spent: 300 },
  { id: generateId(), category: 'healthcare', limit: 200, spent: 100 },
  { id: generateId(), category: 'education', limit: 300, spent: 250 },
  { id: generateId(), category: 'other', limit: 200, spent: 0 },
];

// Savings goals
export const mockSavingsGoals: SavingsGoal[] = [
  {
    id: generateId(),
    name: 'Emergency Fund',
    targetAmount: 10000,
    currentAmount: 6500,
    deadline: '2026-06-30',
    createdAt: '2025-01-01',
  },
  {
    id: generateId(),
    name: 'Vacation Trip',
    targetAmount: 3000,
    currentAmount: 1200,
    deadline: '2026-08-15',
    createdAt: '2025-06-01',
  },
  {
    id: generateId(),
    name: 'New Laptop',
    targetAmount: 1500,
    currentAmount: 800,
    deadline: '2026-03-01',
    createdAt: '2025-10-01',
  },
];

// Monthly spending data for charts
export const mockMonthlyData: MonthlyData[] = [
  { month: 'Aug', income: 5200, expenses: 3800 },
  { month: 'Sep', income: 5500, expenses: 4100 },
  { month: 'Oct', income: 5000, expenses: 3600 },
  { month: 'Nov', income: 5800, expenses: 4200 },
  { month: 'Dec', income: 6500, expenses: 5000 },
  { month: 'Jan', income: 5500, expenses: 1205 },
];

// Category-wise spending breakdown
export const mockCategorySpending: CategorySpending[] = [
  { category: 'Food', amount: 225, percentage: 18.7, color: 'hsl(16, 90%, 55%)' },
  { category: 'Shopping', amount: 300, percentage: 24.9, color: 'hsl(280, 65%, 60%)' },
  { category: 'Education', amount: 250, percentage: 20.7, color: 'hsl(199, 89%, 48%)' },
  { category: 'Utilities', amount: 200, percentage: 16.6, color: 'hsl(38, 92%, 50%)' },
  { category: 'Healthcare', amount: 100, percentage: 8.3, color: 'hsl(142, 76%, 36%)' },
  { category: 'Entertainment', amount: 80, percentage: 6.6, color: 'hsl(330, 80%, 60%)' },
  { category: 'Transport', amount: 50, percentage: 4.2, color: 'hsl(200, 70%, 50%)' },
];

// AI-generated recommendations based on spending patterns
export const mockRecommendations: Recommendation[] = [
  {
    id: generateId(),
    type: 'warning',
    title: 'Shopping Budget Alert',
    description: 'You\'ve spent 75% of your shopping budget. Consider limiting purchases for the rest of the month.',
    actionable: true,
  },
  {
    id: generateId(),
    type: 'success',
    title: 'Great Savings Progress!',
    description: 'Your Emergency Fund is 65% complete. At this rate, you\'ll reach your goal 2 months early!',
    actionable: false,
  },
  {
    id: generateId(),
    type: 'info',
    title: 'Food Spending Insight',
    description: 'Your food expenses are 20% higher than last month. Try meal prepping to reduce costs.',
    actionable: true,
  },
  {
    id: generateId(),
    type: 'info',
    title: 'Increase Savings Rate',
    description: 'Consider increasing your monthly savings by ₹500 to reach your vacation goal faster.',
    actionable: true,
  },
];

// Category labels with colors for UI
export const categoryConfig = {
  food: { label: 'Food & Dining', color: 'hsl(16, 90%, 55%)', icon: '🍕' },
  transport: { label: 'Transport', color: 'hsl(200, 70%, 50%)', icon: '🚗' },
  utilities: { label: 'Utilities', color: 'hsl(38, 92%, 50%)', icon: '💡' },
  entertainment: { label: 'Entertainment', color: 'hsl(330, 80%, 60%)', icon: '🎬' },
  shopping: { label: 'Shopping', color: 'hsl(280, 65%, 60%)', icon: '🛍️' },
  healthcare: { label: 'Healthcare', color: 'hsl(142, 76%, 36%)', icon: '💊' },
  education: { label: 'Education', color: 'hsl(199, 89%, 48%)', icon: '📚' },
  other: { label: 'Other', color: 'hsl(220, 15%, 50%)', icon: '📦' },
  salary: { label: 'Salary', color: 'hsl(160, 84%, 39%)', icon: '💰' },
  freelance: { label: 'Freelance', color: 'hsl(170, 80%, 45%)', icon: '💻' },
  investments: { label: 'Investments', color: 'hsl(142, 76%, 36%)', icon: '📈' },
  gifts: { label: 'Gifts', color: 'hsl(330, 80%, 60%)', icon: '🎁' },
};
