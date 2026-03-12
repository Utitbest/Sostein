'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Clock } from 'lucide-react';

export default function QuickStats({ employees, projects, onLeave, pendingRequests }) {
  const departmentBreakdown = {};
  employees.forEach((emp) => {
    departmentBreakdown[emp.department] = (departmentBreakdown[emp.department] || 0) + 1;
  });

  const projectStatusBreakdown = {
    'in-progress': projects.filter((p) => p.status === 'in-progress').length,
    'completed': projects.filter((p) => p.status === 'completed').length,
  };

  return (
    <div className="space-y-6">
      {/* Department Breakdown */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-base">Department Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Object.entries(departmentBreakdown).map(([dept, count]) => (
              <div key={dept} className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{dept}</span>
                <Badge variant="outline">{count}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Project Status */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-base">Project Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">In Progress</span>
              <Badge className="bg-blue-500/20 text-blue-400">
                {projectStatusBreakdown['in-progress']}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Completed</span>
              <Badge className="bg-green-500/20 text-green-400">
                {projectStatusBreakdown['completed']}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts */}
      <Card className="bg-card border-border border-yellow-500/30">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-yellow-500" />
            Attention Needed
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-yellow-500" />
              <span className="text-muted-foreground">
                {onLeave} employee on leave
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <AlertCircle className="h-4 w-4 text-orange-500" />
              <span className="text-muted-foreground">
                {pendingRequests} pending leave request
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
