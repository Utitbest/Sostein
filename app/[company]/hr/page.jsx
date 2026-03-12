'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Users,
  UserPlus,
  UserCheck,
  Calendar,
  TrendingUp,
  Book,
  FileText,
  Wallet,
  ArrowRight,
} from 'lucide-react';

const hrModules = [
  {
    title: 'Employees',
    description: 'Manage employee information and profiles',
    icon: Users,
    href: 'employees',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Onboarding',
    description: 'Track employee onboarding progress',
    icon: UserPlus,
    href: 'onboarding',
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Attendance',
    description: 'Monitor attendance and time tracking',
    icon: UserCheck,
    href: 'attendance',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Leave Management',
    description: 'Handle leave requests and approvals',
    icon: Calendar,
    href: 'leave',
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Performance',
    description: 'Review employee performance metrics',
    icon: TrendingUp,
    href: 'performance',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    title: 'Training',
    description: 'Manage training programs and courses',
    icon: Book,
    href: 'training',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'Compliance',
    description: 'Track compliance and policies',
    icon: FileText,
    href: 'compliance',
    color: 'from-red-500 to-pink-500',
  },
  {
    title: 'Payroll',
    description: 'Manage payroll and compensation',
    icon: Wallet,
    href: 'payroll',
    color: 'from-emerald-500 to-green-500',
  },
];

export default function HRPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">HR Management</h1>
        <p className="text-muted-foreground mt-2">Manage all HR operations and employee data in one place</p>
      </div>

      {/* HR Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {hrModules.map((module) => {
          const Icon = module.icon;
          return (
            <Link key={module.href} href={`hr/${module.href}`}>
              <Card className="bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg group cursor-pointer h-full">
                <CardHeader>
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${module.color} flex items-center justify-center mb-3`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <CardTitle className="text-base">{module.title}</CardTitle>
                  <CardDescription className="text-xs">{module.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
