'use client';

import { formatDistanceToNow } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  UserPlus,
  TrendingUp,
  CheckCircle2,
  FileCheck,
} from 'lucide-react';

const activityTypeConfig = {
  'employee-added': {
    icon: UserPlus,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
  },
  'project-updated': {
    icon: TrendingUp,
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
  },
  'leave-approved': {
    icon: CheckCircle2,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-500/10',
  },
  'task-completed': {
    icon: FileCheck,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
  },
};

export default function ActivityFeed({ activities }) {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const config = activityTypeConfig[activity.type] || {
              icon: CheckCircle2,
              color: 'text-gray-500',
              bgColor: 'bg-gray-500/10',
            };
            const Icon = config.icon;
            const timestamp = new Date(activity.timestamp);

            return (
              <div key={activity.id} className="flex gap-4">
                <div className={`${config.bgColor} p-2 rounded-lg h-fit`}>
                  <Icon className={`h-4 w-4 ${config.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">
                    {activity.description}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDistanceToNow(timestamp, { addSuffix: true })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
