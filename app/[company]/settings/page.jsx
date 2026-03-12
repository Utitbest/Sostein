'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Bell, Users, Lock, Zap } from 'lucide-react';

export default function SettingsPage() {
  const settings = [
    {
      title: 'General Settings',
      description: 'Manage company information',
      icon: Zap,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Notifications',
      description: 'Configure notification preferences',
      icon: Bell,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Team Members',
      description: 'Manage team access and roles',
      icon: Users,
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Security',
      description: 'Password and security settings',
      icon: Lock,
      color: 'from-red-500 to-orange-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your workspace configuration</p>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {settings.map((setting) => {
          const Icon = setting.icon;
          return (
            <Card key={setting.title} className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${setting.color} flex items-center justify-center`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle>{setting.title}</CardTitle>
                      <CardDescription>{setting.description}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button variant="outline">Configure</Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Company Information Section */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Company Information</CardTitle>
          <CardDescription>Update your company details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Company Name</label>
              <Input
                placeholder="Enter company name"
                className="bg-accent border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Industry</label>
              <Input
                placeholder="Select industry"
                className="bg-accent border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Website</label>
              <Input
                placeholder="https://example.com"
                className="bg-accent border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Employees</label>
              <Input
                placeholder="Number of employees"
                className="bg-accent border-border"
              />
            </div>
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>
    </div>
  );
}
