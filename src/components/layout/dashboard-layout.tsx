'use client';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';
import Navbar from '@/components/layout/navbar';
import Sidebar from '@/components/layout/sidebar';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types';

interface DashboardLayoutProps {
  children: React.ReactNode;
  user?: {
    name?: string | null;
    email?: string | null;
    avatarUrl?: string | null;
    role?: UserRole;
  };
  notificationCount?: number;
  isDark?: boolean;
  onThemeToggle?: () => void;
  showBreadcrumbs?: boolean;
}

const breadcrumbOverrides: Record<string, string> = {
  dashboard: 'Dashboard',
  challenges: 'Challenges',
  contests: 'Contests',
  leaderboard: 'Leaderboard',
  editor: 'IDE',
  submissions: 'Submissions',
  bookmarks: 'Bookmarks',
  profile: 'Profile',
  settings: 'Settings',
  admin: 'Admin',
  company: 'Company',
  assessments: 'Assessments',
  interviews: 'Interviews',
  candidates: 'Candidates',
  users: 'Users',
  analytics: 'Analytics',
  login: 'Login',
  register: 'Register',
  about: 'About',
  contact: 'Contact',
  pricing: 'Pricing',
};

export default function DashboardLayout({
  children,
  user,
  notificationCount = 0,
  isDark,
  onThemeToggle,
  showBreadcrumbs = true,
}: DashboardLayoutProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pathSegments = pathname
    .split('/')
    .filter(Boolean)
    .filter((seg) => !seg.startsWith('(') && !seg.startsWith(')'));

  const breadcrumbs = pathSegments.map((segment, index) => {
    const href = '/' + pathSegments.slice(0, index + 1).join('/');
    const label = breadcrumbOverrides[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
    return { href, label };
  });

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar
        user={user}
        notificationCount={notificationCount}
        onThemeToggle={onThemeToggle}
        isDark={isDark}
      />
      <div className="flex flex-1">
        <Sidebar
          user={user}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <main
          className={cn(
            'flex-1 transition-all duration-300',
            sidebarOpen ? 'md:ml-[280px]' : 'md:ml-0'
          )}
        >
          {showBreadcrumbs && breadcrumbs.length > 0 && (
            <nav className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
              <motion.ol
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-1.5 text-sm text-muted-foreground"
              >
                <li>
                  <Link
                    href="/"
                    className="flex items-center transition-colors hover:text-foreground"
                  >
                    <Home className="h-3.5 w-3.5" />
                  </Link>
                </li>
                {breadcrumbs.map((crumb, index) => (
                  <li key={crumb.href} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5" />
                    {index === breadcrumbs.length - 1 ? (
                      <span className="font-medium text-foreground">
                        {crumb.label}
                      </span>
                    ) : (
                      <Link
                        href={crumb.href}
                        className="transition-colors hover:text-foreground"
                      >
                        {crumb.label}
                      </Link>
                    )}
                  </li>
                ))}
              </motion.ol>
            </nav>
          )}
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
