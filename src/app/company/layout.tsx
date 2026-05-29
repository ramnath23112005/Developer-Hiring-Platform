'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Briefcase, Users, ClipboardList, Calendar, Building2, ChevronLeft, Bell, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const companyLinks = [
  { href: '/company', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/company/hiring', label: 'Hiring', icon: Briefcase },
  { href: '/company/candidates', label: 'Candidates', icon: Users },
  { href: '/company/interviews', label: 'Interviews', icon: Calendar },
];

export default function CompanyLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="flex h-screen bg-background">
      <aside className="w-64 border-r border-border/50 bg-card hidden lg:flex flex-col">
        <div className="p-6 border-b border-border/50">
          <Link href="/company" className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg">Company Panel</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {companyLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || (link.href !== '/company' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                  isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border/50 space-y-2">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back to App
            </Button>
          </Link>
        </div>
      </aside>
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-border/50 bg-card flex items-center justify-between px-6 lg:px-8 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Welcome back,</span>
            <span className="text-sm font-medium">Recruiter</span>
            <Badge variant="secondary" className="ml-2 text-[10px]">Recruiter</Badge>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-accent transition-colors">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-destructive text-[10px] font-medium text-white flex items-center justify-center">5</span>
            </button>
            <button className="p-2 rounded-lg hover:bg-accent transition-colors">
              <Settings className="w-5 h-5 text-muted-foreground" />
            </button>
            <Avatar src="" alt="Recruiter" fallback="RC" size="sm" />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 lg:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
