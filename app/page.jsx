'use client';

import Link from 'next/link';
import { companies } from '@/lib/mockData';
import { ArrowRight, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-card to-background border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Briefcase className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground">SaaS Dashboard</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Unified Workspace Management
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Manage HR, projects, and team collaboration all in one place. Select your company workspace to get started.
          </p>
        </div>
      </div>

      {/* Companies Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-2">Company Workspaces</h2>
          <p className="text-muted-foreground">Select a company to access your dashboard</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {companies.map((company) => (
            <Card key={company.id} className="bg-card border-border hover:border-primary/50 transition-colors group cursor-pointer">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <Briefcase className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle>{company.name}</CardTitle>
                    <CardDescription className="text-xs">Click to access</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Link href={`/${company.slug}`}>
                  <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                    Open Workspace
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border mt-16 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>Multi-tenant SaaS dashboard built with Next.js 15+, React 19, and Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
}
