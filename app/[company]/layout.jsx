'use client';

import React, { useState, useEffect} from 'react';
import Link from 'next/link';
import { Menu, X, LayoutDashboard, Users, Briefcase, LogOut, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import '../globals.css'

export default function CompanyLayout({ children, params }) {
  const resolveParam  = React.use(params)
  const [company, setCompany] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(()=>{
    // console.log(resolveParam.company)
    setCompany(resolveParam.company)
  }, [resolveParam])

  if(!company) return;

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} company={company} />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header 
          company={company} 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
        />

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
