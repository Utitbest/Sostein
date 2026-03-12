'use client';

import { Menu, Bell, Settings, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = ({ company, onMenuClick, sidebarOpen }) => {
  return (
    <header className="h-16 border-b border-border bg-background flex items-center justify-between px-4 md:px-8">
      {/* Left side - Menu button */}
      <button
        onClick={onMenuClick}
        className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
      >
        <Menu size={24} />
      </button>

      {/* Center - Empty for now */}
      <div className="flex-1" />

      {/* Right side - Actions */}
      <div className="flex items-center gap-4">
        <button className="text-muted-foreground hover:text-foreground transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <Settings size={20} />
        </button>

        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
          JD
        </div>
      </div>
    </header>
  );
};

export default Header;
