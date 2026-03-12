'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  LogOut,
  Settings,
  ChevronRight,
  UserCheck,
  Calendar,
  TrendingUp,
  Book,
  FileText,
  Wallet,
  GanttChart,
  CheckCircle2,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const Sidebar = ({ open, onClose, company }) => {
  const pathname = usePathname();
  const isActive = (href) => pathname === href;

  const menuItems = [
    {
      label: 'Dashboard',
      href: `/${company}`,
      icon: LayoutDashboard,
    },
    {
      label: 'HR Management',
      icon: Users,
      submenu: [
        { label: 'Employees', href: `/${company}/hr/employees` },
        { label: 'Onboarding', href: `/${company}/hr/onboarding` },
        { label: 'Attendance', href: `/${company}/hr/attendance`, icon: UserCheck },
        { label: 'Leave', href: `/${company}/hr/leave`, icon: Calendar },
        { label: 'Performance', href: `/${company}/hr/performance`, icon: TrendingUp },
        { label: 'Training', href: `/${company}/hr/training`, icon: Book },
        { label: 'Compliance', href: `/${company}/hr/compliance`, icon: FileText },
        { label: 'Payroll', href: `/${company}/hr/payroll`, icon: Wallet },
      ],
    },
    {
      label: 'Projects',
      href: `/${company}/projects`,
      icon: Briefcase,
      submenu: [
        { label: 'All Projects', href: `/${company}/projects` },
        { label: 'Work Breakdown', href: `/${company}/projects/wbs` },
        { label: 'Kanban Board', href: `/${company}/projects/kanban` },
      ],
    },
    {
      label: 'Settings',
      href: `/${company}/settings`,
      icon: Settings,
    },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed md:static inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-border transition-transform duration-300',
          open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo/Header */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-border">
            <Link href={`/${company}`} className="font-bold text-lg text-foreground">
              {company.charAt(0).toUpperCase() + company.slice(1)}
            </Link>
            <button
              onClick={onClose}
              className="md:hidden text-muted-foreground hover:text-foreground"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
            {menuItems.map((item) => (
              <div key={item.label}>
                {item.submenu ? (
                  <details className="group">
                    <summary className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-accent text-foreground font-medium">
                      <item.icon size={20} />
                      <span>{item.label}</span>
                      <ChevronRight size={16} className="ml-auto group-open:rotate-90 transition-transform" />
                    </summary>
                    <div className="pl-3 space-y-1 mt-1">
                      {item.submenu.map((subitem) => (
                        <Link
                          key={subitem.href}
                          href={subitem.href}
                          onClick={onClose}
                          className={cn(
                            'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors',
                            isActive(subitem.href)
                              ? 'bg-primary text-primary-foreground'
                              : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                          )}
                        >
                          {subitem.icon && <subitem.icon size={16} />}
                          {subitem.label}
                        </Link>
                      ))}
                    </div>
                  </details>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-medium',
                      isActive(item.href)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-accent'
                    )}
                  >
                    <item.icon size={20} />
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Footer */}
          <div className="border-t border-border p-4 space-y-2">
            <Link
              href="/"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
