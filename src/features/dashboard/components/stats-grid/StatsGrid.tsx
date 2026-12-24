import { TrendingDown, TrendingUp, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { DashboardStats } from '@/types';

export interface StatsGridProps {
  stats: DashboardStats;
}

export function StatsGrid({ stats }: StatsGridProps): React.ReactElement {
  const items = [
    {
      label: 'Total spent',
      value: stats.totalSpent,
      icon: TrendingDown,
      color: 'text-red-500',
    },
    {
      label: 'Total income',
      value: stats.totalIncome,
      icon: TrendingUp,
      color: 'text-green-500',
    },
    {
      label: 'Avg daily spend',
      value: stats.avgDailySpend,
      icon: Activity,
      color: 'text-blue-500',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ label, value, icon, color }) => {
        const StatIcon = icon;
        return (
          <Card key={label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
              <StatIcon size={16} className={color} />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                {Math.round((value + Number.EPSILON) * 100) / 100}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
