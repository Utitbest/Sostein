'use client';

import { projects, tasks } from '@/lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, FileText } from 'lucide-react';

export default function WBSPage() {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400';
      case 'in-progress':
        return 'bg-blue-500/20 text-blue-400';
      case 'todo':
        return 'bg-gray-500/20 text-gray-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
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
        <h1 className="text-3xl font-bold text-foreground">Work Breakdown Structure</h1>
        <p className="text-muted-foreground mt-1">Hierarchical view of project tasks</p>
      </div>

      {/* WBS Tree */}
      <div className="space-y-4">
        {projects.map((project) => {
          const projectTasks = tasks.filter((t) => t.projectId === project.id);

          return (
            <Card key={project.id} className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText size={20} className="text-primary" />
                  {project.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {projectTasks.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">No tasks</p>
                  ) : (
                    projectTasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex items-center gap-4 p-4 bg-accent/50 rounded-lg hover:bg-accent transition-colors"
                      >
                        <ChevronRight size={18} className="text-muted-foreground flex-shrink-0" />

                        <div className="flex-1">
                          <h4 className="font-medium text-foreground">{task.title}</h4>
                          <p className="text-xs text-muted-foreground mt-1">{task.assignee}</p>
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          <Badge className={getStatusColor(task.status)}>
                            {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                          </Badge>
                          <Badge className={getPriorityColor(task.priority)}>
                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                          </Badge>
                        </div>

                        <div className="text-xs text-muted-foreground flex-shrink-0">
                          {new Date(task.dueDate).toLocaleDateString()}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
