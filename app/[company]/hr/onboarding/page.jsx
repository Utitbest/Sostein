'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function OnboardingPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Onboarding</h1>
          <p className="text-muted-foreground mt-1">Manage employee onboarding process</p>
        </div>
        <Button className="gap-2">
          <Plus size={18} />
          New Onboarding
        </Button>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Onboarding Programs</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground">Onboarding module coming soon</p>
        </CardContent>
      </Card>
    </div>
  );
}
