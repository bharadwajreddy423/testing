import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts';

const usageData = [
  { day: 'Mon', tokens: 12000, cost: 24 },
  { day: 'Tue', tokens: 19000, cost: 38 },
  { day: 'Wed', tokens: 15000, cost: 30 },
  { day: 'Thu', tokens: 22000, cost: 44 },
  { day: 'Fri', tokens: 18000, cost: 36 },
  { day: 'Sat', tokens: 14000, cost: 28 },
  { day: 'Sun', tokens: 16000, cost: 32 },
];

export function UsageChart() {
  return (
    <Card className="bg-gradient-surface shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Token Usage (7 Days)
          <div className="text-sm font-normal text-muted-foreground">
            Total: 116K tokens
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={usageData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="tokens" 
              stroke="hsl(var(--primary))" 
              strokeWidth={2}
              dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
              name="Tokens"
            />
            <Line 
              type="monotone" 
              dataKey="cost" 
              stroke="hsl(var(--accent))" 
              strokeWidth={2}
              dot={{ fill: 'hsl(var(--accent))', strokeWidth: 2, r: 4 }}
              name="Cost ($)"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function ModelUsageChart() {
  const modelData = [
    { model: 'GPT-4', usage: 45, cost: 180 },
    { model: 'Claude-3', usage: 32, cost: 128 },
    { model: 'Llama-2', usage: 28, cost: 56 },
    { model: 'Mistral', usage: 20, cost: 40 },
  ];

  return (
    <Card className="bg-gradient-surface shadow-md">
      <CardHeader>
        <CardTitle>Model Usage Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={modelData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="model" />
            <YAxis />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Bar 
              dataKey="usage" 
              fill="hsl(var(--primary))" 
              name="Usage %" 
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}