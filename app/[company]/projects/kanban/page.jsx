'use client';

import { tasks } from '@/lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function KanbanPage() {
  const columns = {
    todo: {
      title: 'To Do',
      color: 'from-gray-500 to-slate-500',
      tasks: tasks.filter((t) => t.status === 'todo'),
    },
    'in-progress': {
      title: 'In Progress',
      color: 'from-blue-500 to-cyan-500',
      tasks: tasks.filter((t) => t.status === 'in-progress'),
    },
    completed: {
      title: 'Completed',
      color: 'from-green-500 to-emerald-500',
      tasks: tasks.filter((t) => t.status === 'completed'),
    },
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500/20 text-red-400';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'low':
        return 'bg-green-500/20 text-green-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Kanban Board</h1>
        <p className="text-muted-foreground mt-1">Manage tasks by status</p>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-x-auto">
        {Object.entries(columns).map(([key, column]) => (
          <div key={key} className="flex flex-col gap-4">
            {/* Column Header */}
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${column.color}`} />
              <h2 className="font-semibold text-foreground">
                {column.title} ({column.tasks.length})
              </h2>
            </div>

            {/* Tasks Container */}
            <div className="space-y-3 flex-1">
              {column.tasks.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-border rounded-lg">
                  <p className="text-muted-foreground text-sm">No tasks</p>
                </div>
              ) : (
                column.tasks.map((task) => (
                  <Card
                    key={task.id}
                    className="bg-card border-border cursor-grab hover:border-primary/50 transition-colors"
                  >
                    <CardContent className="p-4">
                      <h3 className="font-medium text-foreground mb-2">{task.title}</h3>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Badge className={getPriorityColor(task.priority)}>
                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(task.dueDate).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="pt-2 border-t border-border">
                          <p className="text-xs text-muted-foreground">
                            <span className="font-medium text-foreground">{task.assignee}</span>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
