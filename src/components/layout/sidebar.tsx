'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Code2, Trophy, BarChart3, Terminal,
  FileText, Bookmark, User, Settings, Shield, GraduationCap,
  ChevronDown, ChevronRight, X
} from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types';

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

interface SidebarProps {
  user?: {
    name?: string | null;
    email?: string | null;
    avatarUrl?: string | null;
    role?: UserRole;
  };
  open: boolean;
  onClose?: () => void;
}

const mainNav: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/challenges', label: 'Challenges', icon: Code2 },
  { href: '/contests', label: 'Contests', icon: Trophy },
  { href: '/leaderboard', label: 'Leaderboard', icon: BarChart3 },
];

const codingNav: NavItem[] = [
  { href: '/editor', label: 'IDE', icon: Terminal },
  { href: '/submissions', label: 'Submissions', icon: FileText },
  { href: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
];

const adminNav: NavItem[] = [
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/admin/challenges', label: 'Manage Challenges', icon: Code2 },
  { href: '/admin/contests', label: 'Manage Contests', icon: Trophy },
  { href: '/admin/users', label: 'Users', icon: Shield },
  { href: '/admin/interviews', label: 'Interviews', icon: GraduationCap },
];

const recruiterNav: NavItem[] = [
  { href: '/company/assessments', label: 'Assessments', icon: FileText },
  { href: '/company/interviews', label: 'Interviews', icon: GraduationCap },
  { href: '/company/candidates', label: 'Candidates', icon: User },
];

const accountNav: NavItem[] = [
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/settings', label: 'Settings', icon: Settings },
];

const sidebarVariants = {
  open: {
    width: 280,
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
  closed: {
    width: 0,
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
};

const mobileOverlayVariants = {
  open: { opacity: 1, transition: { duration: 0.2 } },
  closed: { opacity: 0, transition: { duration: 0.2 } },
};

const mobileSidebarVariants = {
  open: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
  closed: { x: '-100%', transition: { type: 'spring', stiffness: 300, damping: 30 } },
};

export default function Sidebar({ user, open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());

  const toggleGroup = (title: string) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  };

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  const renderNavGroup = (group: NavGroup) => {
    const isCollapsed = collapsedGroups.has(group.title);

    return (
      <div key={group.title} className="mb-2">
        <button
          onClick={() => toggleGroup(group.title)}
          className="flex w-full items-center justify-between px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground"
        >
          {group.title}
          {isCollapsed ? (
            <ChevronRight className="h-3 w-3" />
          ) : (
            <ChevronDown className="h-3 w-3" />
          )}
        </button>
        <AnimatePresence initial={false}>
          {!isCollapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive(item.href)
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  {isActive(item.href) && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute inset-0 rounded-lg bg-primary/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <item.icon className="relative z-10 h-4 w-4 shrink-0" />
                  <span className="relative z-10 truncate">{item.label}</span>
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
            <Code2 className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold tracking-tight">CodeHire</span>
        </Link>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose} className="h-7 w-7">
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {user && (
        <div className="border-b px-4 py-4">
          <div className="flex items-center gap-3">
            <Avatar
              src={user.avatarUrl || undefined}
              fallback={user.name || user.email || 'U'}
              size="sm"
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-medium">
                {user.name || 'User'}
              </span>
              <span className="truncate text-xs text-muted-foreground">
                {user.email}
              </span>
            </div>
            <Badge variant="secondary" className="shrink-0 text-[10px] uppercase">
              {user.role === 'ADMIN' ? 'Admin' : user.role === 'RECRUITER' ? 'Recruiter' : 'Candidate'}
            </Badge>
          </div>
        </div>
      )}

      <ScrollArea className="flex-1 px-3 py-2">
        <nav>
          {renderNavGroup({ title: 'Main', items: mainNav })}
          {renderNavGroup({ title: 'Coding', items: codingNav })}
          {user?.role === 'ADMIN' && renderNavGroup({ title: 'Admin', items: adminNav })}
          {user?.role === 'RECRUITER' && renderNavGroup({ title: 'Recruiter', items: recruiterNav })}
          {renderNavGroup({ title: 'Account', items: accountNav })}
        </nav>
      </ScrollArea>

      <div className="border-t px-4 py-3">
        <p className="text-center text-[10px] text-muted-foreground">
          &copy; {new Date().getFullYear()} CodeHire
        </p>
      </div>
    </div>
  );

  return (
    <>
      <AnimatePresence>
        {open && onClose && (
          <motion.div
            variants={mobileOverlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <aside className="hidden md:flex md:flex-col">
        <motion.div
          variants={sidebarVariants}
          animate={open ? 'open' : 'closed'}
          initial={false}
          className={cn(
            'fixed left-0 top-16 z-30 h-[calc(100vh-4rem)] overflow-hidden border-r bg-background',
            open ? 'border-r' : 'border-r-0'
          )}
        >
          <div className="w-[280px]">{sidebarContent}</div>
        </motion.div>
      </aside>

      <AnimatePresence>
        {open && onClose && (
          <motion.aside
            variants={mobileSidebarVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-y-0 left-0 z-50 w-[280px] overflow-hidden border-r bg-background md:hidden"
          >
            {sidebarContent}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
