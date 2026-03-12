'use client';

import {
  Users,
  Briefcase,
  CheckCircle2,
  TrendingUp,
  Calendar,
  AlertCircle,
  BarChart3,
  Zap,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const iconMap = {
  Users,
  Briefcase,
  CheckCircle2,
  TrendingUp,
  Calendar,
  AlertCircle,
  BarChart3,
  Zap,
};

export default function DashboardMetrics({ title, value, icon, trend }) {
  const Icon = iconMap[icon];

  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {Icon && <Icon className="h-4 w-4 text-primary" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{trend}</p>
      </CardContent>
    </Card>
  );
}
