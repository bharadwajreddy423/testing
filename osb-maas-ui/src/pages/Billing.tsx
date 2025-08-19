import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  CreditCard, 
  DollarSign, 
  TrendingUp, 
  Download,
  AlertTriangle,
  CheckCircle
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";

const billingHistory = [
  { id: 1, date: '2024-01-01', amount: 247.50, status: 'paid', invoice: 'INV-001' },
  { id: 2, date: '2023-12-01', amount: 198.75, status: 'paid', invoice: 'INV-002' },
  { id: 3, date: '2023-11-01', amount: 312.25, status: 'paid', invoice: 'INV-003' },
  { id: 4, date: '2023-10-01', amount: 156.80, status: 'paid', invoice: 'INV-004' },
];

const usageBreakdown = [
  { model: 'GPT-4 Turbo', usage: '$156.40', percentage: 63 },
  { model: 'Claude-3 Opus', usage: '$67.20', percentage: 27 },
  { model: 'Llama-2 70B', usage: '$18.90', percentage: 8 },
  { model: 'Mistral 8x7B', usage: '$5.00', percentage: 2 },
];

export default function Billing() {
  const totalBudget = 2000;
  const currentSpend = 1247;
  const budgetUsed = (currentSpend / totalBudget) * 100;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Billing & Usage
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor your spending and manage billing settings
          </p>
        </div>
        <Button className="bg-gradient-primary hover:opacity-90">
          <CreditCard className="w-4 h-4 mr-2" />
          Update Payment Method
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Current Month"
          value={`$${currentSpend.toLocaleString()}`}
          change="+12% from last month"
          changeType="positive"
          icon={<DollarSign />}
        />
        <StatCard
          title="Budget Remaining"
          value={`$${(totalBudget - currentSpend).toLocaleString()}`}
          change={`${(100 - budgetUsed).toFixed(1)}% remaining`}
          changeType="neutral"
          icon={<CreditCard />}
        />
        <StatCard
          title="Avg. Daily Spend"
          value="$41.57"
          change="+8% from last month"
          changeType="positive"
          icon={<TrendingUp />}
        />
        <StatCard
          title="Cost per 1K Tokens"
          value="$0.0127"
          change="-3% from last month"
          changeType="positive"
          icon={<CheckCircle />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Budget Overview */}
        <Card className="bg-gradient-surface shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Budget Overview
              {budgetUsed > 80 && (
                <Badge variant="destructive" className="flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  High Usage
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Monthly Budget</span>
              <span className="font-medium">${totalBudget.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Current Spend</span>
              <span className="font-medium">${currentSpend.toLocaleString()}</span>
            </div>
            <Progress value={budgetUsed} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{budgetUsed.toFixed(1)}% used</span>
              <span>${(totalBudget - currentSpend).toLocaleString()} remaining</span>
            </div>
            
            {budgetUsed > 90 && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                <div className="flex items-center gap-2 text-destructive text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="font-medium">Budget Alert</span>
                </div>
                <p className="text-xs text-destructive/80 mt-1">
                  You've used over 90% of your monthly budget. Consider increasing your limit.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Usage Breakdown */}
        <Card className="bg-gradient-surface shadow-md">
          <CardHeader>
            <CardTitle>Usage by Model</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {usageBreakdown.map((item) => (
                <div key={item.model} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{item.model}</span>
                    <span className="font-medium">{item.usage}</span>
                  </div>
                  <Progress value={item.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Billing History */}
      <Card className="bg-gradient-surface shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Billing History
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {billingHistory.map((bill) => (
              <div key={bill.id} className="flex items-center justify-between p-4 rounded-lg border bg-card">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">{bill.invoice}</p>
                    <p className="text-sm text-muted-foreground">{bill.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="font-medium">${bill.amount}</p>
                    <Badge className="bg-success text-success-foreground">
                      {bill.status}
                    </Badge>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}