import { Activity, CreditCard, DollarSign, Key, Zap } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { UsageChart, ModelUsageChart } from "@/components/dashboard/usage-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUsage } from "@/hooks/useUsage";
import { useApiKeys } from "@/hooks/useApiKeys";
import { useAuth } from "@/hooks/useAuth";

export default function Dashboard() {
  const { user } = useAuth();
  const { usageData, isLoading: usageLoading } = useUsage();
  const { apiKeys } = useApiKeys();
  const recentActivity = [
    { id: 1, action: "API key created", user: "Bharadwaj", time: "2 minutes ago", type: "success" },
    { id: 2, action: "High usage alert", user: "System", time: "1 hour ago", type: "warning" },
    { id: 3, action: "Model deployed", user: "Jane Smith", time: "3 hours ago", type: "success" },
    { id: 4, action: "Budget limit reached", user: "System", time: "6 hours ago", type: "error" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Welcome back, {user?.name?.split(' ')[0] || 'User'}!
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor your AI model usage and performance
          </p>
        </div>
        <Button className="bg-gradient-primary hover:opacity-90">
          <Zap className="w-4 h-4 mr-2" />
          Quick Deploy
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Tokens"
          value={usageData ? `${(usageData.totalTokens / 1000000).toFixed(1)}M` : "..."}
          change="+12% from last week"
          changeType="positive"
          icon={<Activity />}
        />
        <StatCard
          title="Active Keys"
          value={apiKeys.filter(key => key.status === 'active').length.toString()}
          change={`${apiKeys.length} total keys`}
          changeType="positive"
          icon={<Key />}
        />
        <StatCard
          title="Monthly Spend"
          value={usageData ? `$${usageData.monthlySpend.toLocaleString()}` : "..."}
          change="+8.2% from last month"
          changeType="positive"
          icon={<DollarSign />}
        />
        <StatCard
          title="Budget Remaining"
          value={usageData ? `$${usageData.budgetRemaining.toLocaleString()}` : "..."}
          change="75% remaining"
          changeType="neutral"
          icon={<CreditCard />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UsageChart />
        <ModelUsageChart />
      </div>

      {/* Recent Activity */}
      <Card className="bg-gradient-surface shadow-md">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <div className="flex items-center space-x-3">
                  <Badge 
                    variant={activity.type === 'success' ? 'default' : 
                            activity.type === 'warning' ? 'secondary' : 'destructive'}
                    className="capitalize"
                  >
                    {activity.type}
                  </Badge>
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">by {activity.user}</p>
                  </div>
                </div>
                <span className="text-sm text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}