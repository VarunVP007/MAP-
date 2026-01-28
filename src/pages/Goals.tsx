// Savings goals page
import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useFinanceData } from '@/hooks/useFinanceData';
import { cn } from '@/lib/utils';
import { 
  Target, 
  Plus,
  TrendingUp,
  Calendar,
  Trash2,
  PiggyBank
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const Goals = () => {
  const { goals, addGoal, updateGoalProgress, deleteGoal } = useFinanceData();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [contributionId, setContributionId] = useState<string | null>(null);
  const [contributionAmount, setContributionAmount] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    currentAmount: '',
    deadline: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addGoal({
      name: formData.name,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: parseFloat(formData.currentAmount) || 0,
      deadline: formData.deadline,
    });
    setFormData({ name: '', targetAmount: '', currentAmount: '', deadline: '' });
    setIsDialogOpen(false);
  };

  const handleContribution = (id: string) => {
    const amount = parseFloat(contributionAmount);
    if (!isNaN(amount) && amount > 0) {
      updateGoalProgress(id, amount);
    }
    setContributionId(null);
    setContributionAmount('');
  };

  // Calculate total savings
  const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);

  return (
    <MainLayout>
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Savings Goals</h1>
          <p className="text-muted-foreground">
            Track your progress towards financial goals
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Create Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="font-display">Create Savings Goal</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Goal Name</Label>
                <Input
                  id="name"
                  placeholder="e.g., Emergency Fund"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetAmount">Target Amount (₹)</Label>
                <Input
                  id="targetAmount"
                  type="number"
                  placeholder="10000"
                  value={formData.targetAmount}
                  onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="currentAmount">Current Savings (₹)</Label>
                <Input
                  id="currentAmount"
                  type="number"
                  placeholder="0"
                  value={formData.currentAmount}
                  onChange={(e) => setFormData({ ...formData, currentAmount: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deadline">Target Date</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Create Goal
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-primary/20 text-primary">
              <PiggyBank className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Total Saved</span>
          </div>
          <p className="text-3xl font-bold font-display">₹{totalSaved.toLocaleString('en-IN')}</p>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-info/20 text-info">
              <Target className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Total Target</span>
          </div>
          <p className="text-3xl font-bold font-display">₹{totalTarget.toLocaleString('en-IN')}</p>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-success/20 text-success">
              <TrendingUp className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Active Goals</span>
          </div>
          <p className="text-3xl font-bold font-display">{goals.length}</p>
        </div>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((goal) => {
          const percentage = Math.round((goal.currentAmount / goal.targetAmount) * 100);
          const remaining = goal.targetAmount - goal.currentAmount;
          const deadline = new Date(goal.deadline);
          const today = new Date();
          const daysLeft = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
          const monthsLeft = Math.ceil(daysLeft / 30);
          const monthlySuggestion = remaining > 0 && monthsLeft > 0 
            ? Math.ceil(remaining / monthsLeft) 
            : 0;

          return (
            <div 
              key={goal.id}
              className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/20 text-primary">
                    <Target className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{goal.name}</h4>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed'}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteGoal(goal.id)}
                  className="text-muted-foreground hover:text-destructive -mr-2"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{percentage}%</span>
                </div>
                <Progress value={percentage} className="h-3" />
              </div>

              {/* Amount Details */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Saved</span>
                  <span className="font-medium text-success">₹{goal.currentAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Target</span>
                  <span className="font-medium">₹{goal.targetAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Remaining</span>
                  <span className="font-medium text-info">₹{remaining.toLocaleString()}</span>
                </div>
              </div>

              {/* Monthly Suggestion */}
              {monthlySuggestion > 0 && (
                <div className="bg-primary/5 rounded-lg p-3 mb-4">
                  <p className="text-xs text-muted-foreground">
                    Save <span className="font-medium text-primary">₹{monthlySuggestion.toLocaleString()}/month</span> to reach your goal on time
                  </p>
                </div>
              )}

              {/* Contribution */}
              {contributionId === goal.id ? (
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Amount"
                    value={contributionAmount}
                    onChange={(e) => setContributionAmount(e.target.value)}
                    className="flex-1"
                    autoFocus
                  />
                  <Button size="sm" onClick={() => handleContribution(goal.id)}>
                    Add
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => {
                      setContributionId(null);
                      setContributionAmount('');
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={() => setContributionId(goal.id)}
                  disabled={percentage >= 100}
                >
                  {percentage >= 100 ? '🎉 Goal Reached!' : 'Add Contribution'}
                </Button>
              )}
            </div>
          );
        })}

        {/* Empty State */}
        {goals.length === 0 && (
          <div className="col-span-full text-center py-16 bg-card rounded-xl border border-border">
            <Target className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-semibold text-lg mb-2">No savings goals yet</h3>
            <p className="text-muted-foreground mb-4">Create your first goal to start tracking your savings</p>
            <Button onClick={() => setIsDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Goal
            </Button>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Goals;
