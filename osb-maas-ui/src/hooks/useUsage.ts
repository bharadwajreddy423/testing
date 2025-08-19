import { useState, useEffect } from 'react';

export interface UsageData {
  totalTokens: number;
  totalCost: number;
  dailyUsage: Array<{
    date: string;
    tokens: number;
    cost: number;
  }>;
  modelBreakdown: Array<{
    model: string;
    tokens: number;
    cost: number;
    percentage: number;
  }>;
  monthlySpend: number;
  budgetRemaining: number;
}

// Mock usage data
const mockUsageData: UsageData = {
  totalTokens: 2400000,
  totalCost: 1247.50,
  dailyUsage: [
    { date: '2024-01-15', tokens: 120000, cost: 62.40 },
    { date: '2024-01-16', tokens: 190000, cost: 98.80 },
    { date: '2024-01-17', tokens: 150000, cost: 78.00 },
    { date: '2024-01-18', tokens: 220000, cost: 114.40 },
    { date: '2024-01-19', tokens: 180000, cost: 93.60 },
    { date: '2024-01-20', tokens: 140000, cost: 72.80 },
    { date: '2024-01-21', tokens: 160000, cost: 83.20 },
  ],
  modelBreakdown: [
    { model: 'GPT-4 Turbo', tokens: 1200000, cost: 623.75, percentage: 50 },
    { model: 'Claude-3 Opus', tokens: 720000, cost: 374.25, percentage: 30 },
    { model: 'Llama-2 70B', tokens: 360000, cost: 187.13, percentage: 15 },
    { model: 'Mistral 8x7B', tokens: 120000, cost: 62.37, percentage: 5 },
  ],
  monthlySpend: 1247.50,
  budgetRemaining: 752.50,
};

export function useUsage() {
  const [usageData, setUsageData] = useState<UsageData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsage = async (teamId?: string, dateRange?: { start: string; end: string }) => {
    setIsLoading(true);
    setError(null);
    try {
      // Mock API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // In a real app, you'd pass teamId and dateRange to the API
      setUsageData(mockUsageData);
    } catch (err) {
      setError('Failed to fetch usage data');
    } finally {
      setIsLoading(false);
    }
  };

  const exportUsage = async (format: 'csv' | 'json' = 'csv') => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (format === 'json') {
        const dataStr = JSON.stringify(usageData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `usage-export-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
      } else {
        // Mock CSV export
        const csvContent = [
          'Date,Tokens,Cost',
          ...mockUsageData.dailyUsage.map(day => 
            `${day.date},${day.tokens},${day.cost}`
          )
        ].join('\n');
        
        const dataBlob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `usage-export-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
      }
    } catch (err) {
      setError('Failed to export usage data');
      throw err;
    }
  };

  useEffect(() => {
    fetchUsage();
  }, []);

  return {
    usageData,
    isLoading,
    error,
    fetchUsage,
    exportUsage,
  };
}