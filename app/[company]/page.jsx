'use client';

import { dashboardMetrics, activityLog, employees, projects } from '@/lib/mockData';
import DashboardMetrics from '@/components/dashboard/DashboardMetrics';
import ActivityFeed from '@/components/dashboard/ActivityFeed';
import QuickStats from '@/components/dashboard/QuickStats';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Welcome back! Here's your company overview.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardMetrics
          title="Total Employees"
          value={dashboardMetrics.totalEmployees}
          icon="Users"
          trend="+2 this month"
        />
        <DashboardMetrics
          title="Active Projects"
          value={dashboardMetrics.activeProjects}
          icon="Briefcase"
          trend="2 on track"
        />
        <DashboardMetrics
          title="Completed Tasks"
          value={dashboardMetrics.completedTasks}
          icon="CheckCircle2"
          trend="This week"
        />
        <DashboardMetrics
          title="Avg Attendance"
          value={`${dashboardMetrics.averageAttendance}%`}
          icon="TrendingUp"
          trend="Last 7 days"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Activity Feed */}
        <div className="lg:col-span-2">
          <ActivityFeed activities={activityLog} />
        </div>

        {/* Right Column - Quick Stats */}
        <div className="space-y-6">
          <QuickStats
            employees={employees}
            projects={projects}
            onLeave={dashboardMetrics.employeesOnLeave}
            pendingRequests={dashboardMetrics.pendingLeaveRequests}
          />
        </div>
      </div>
    </div>
  );
}
