'use client';
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import ContestCard from '@/components/contests/contest-card';
import type { Contest } from '@/types';

const mockContests: Contest[] = [
  { id: '1', title: 'Weekly Contest #43', slug: 'weekly-contest-43', description: 'Weekly coding contest with algorithmic challenges across varying difficulty levels. Test your skills and compete with developers worldwide.', rules: 'Standard contest rules apply.', startTime: new Date(Date.now() + 86400000 * 3).toISOString(), endTime: new Date(Date.now() + 86400000 * 3 + 7200000).toISOString(), duration: 120, status: 'UPCOMING', isPublic: true, entryFee: 0, maxParticipants: 5000, createdById: '1', createdAt: '2024-06-01', updatedAt: '2024-06-01', _count: { participants: 2847, challenges: 4 } },
  { id: '2', title: 'Biweekly Challenge', slug: 'biweekly-challenge', description: 'A mid-week challenge to keep your skills sharp. Features a mix of DSA and system design problems.', rules: null, startTime: new Date(Date.now() + 86400000 * 7).toISOString(), endTime: new Date(Date.now() + 86400000 * 7 + 5400000).toISOString(), duration: 90, status: 'UPCOMING', isPublic: true, entryFee: 0, maxParticipants: 3000, createdById: '1', createdAt: '2024-06-01', updatedAt: '2024-06-01', _count: { participants: 1532, challenges: 3 } },
  { id: '3', title: 'Algorithms Showdown', slug: 'algorithms-showdown', description: 'High-difficulty algorithmic contest designed for experienced competitive programmers. Only the best will prevail.', rules: null, startTime: new Date().toISOString(), endTime: new Date(Date.now() + 9000000).toISOString(), duration: 150, status: 'ACTIVE', isPublic: true, entryFee: 0, maxParticipants: 10000, createdById: '1', createdAt: '2024-05-28', updatedAt: '2024-06-01', _count: { participants: 4123, challenges: 5 } },
  { id: '4', title: 'CodeHire Championship', slug: 'codehire-championship', description: 'The flagship coding championship of CodeHire. Top prizes and recruitment opportunities for winners.', rules: null, startTime: new Date(Date.now() - 86400000 * 10).toISOString(), endTime: new Date(Date.now() - 86400000 * 10 + 10800000).toISOString(), duration: 180, status: 'COMPLETED', isPublic: true, entryFee: 0, maxParticipants: 2000, createdById: '1', createdAt: '2024-05-15', updatedAt: '2024-05-25', _count: { participants: 1890, challenges: 6 } },
  { id: '5', title: 'Weekend Warm-up', slug: 'weekend-warmup', description: 'A relaxed weekend contest perfect for beginners. Learn and compete at your own pace.', rules: null, startTime: new Date(Date.now() - 86400000 * 3).toISOString(), endTime: new Date(Date.now() - 86400000 * 3 + 5400000).toISOString(), duration: 90, status: 'COMPLETED', isPublic: true, entryFee: 0, maxParticipants: null, createdById: '1', createdAt: '2024-05-20', updatedAt: '2024-05-27', _count: { participants: 2341, challenges: 3 } },
  { id: '6', title: 'Premium Invitational', slug: 'premium-invitational', description: 'Invitation-only contest for top-rated participants. Exclusive challenges and higher stakes.', rules: null, startTime: new Date(Date.now() + 86400000 * 14).toISOString(), endTime: new Date(Date.now() + 86400000 * 14 + 7200000).toISOString(), duration: 120, status: 'UPCOMING', isPublic: false, entryFee: 0, maxParticipants: 500, createdById: '1', createdAt: '2024-06-01', updatedAt: '2024-06-01', _count: { participants: 234, challenges: 4 } },
];

const statusFilters = ['All', 'ACTIVE', 'UPCOMING', 'COMPLETED'] as const;

export default function ContestsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const filtered = useMemo(() => {
    let result = [...mockContests];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((c) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
    }
    if (statusFilter !== 'All') result = result.filter((c) => c.status === statusFilter);
    const priority = { ACTIVE: 0, UPCOMING: 1, COMPLETED: 2 };
    result.sort((a, b) => priority[a.status] - priority[b.status] || new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
    return result;
  }, [search, statusFilter]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Contests</h1>
        <p className="text-sm text-muted-foreground">
          Compete in coding contests and climb the leaderboard
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search contests..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          {statusFilters.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn(
                'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                statusFilter === s
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
              )}
            >
              {s === 'All' ? 'All' : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((contest) => (
            <ContestCard key={contest.id} contest={contest} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Trophy className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold">No contests found</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Try adjusting your search or filter criteria
          </p>
          <Button variant="outline" size="sm" className="mt-4" onClick={() => { setSearch(''); setStatusFilter('All'); }}>
            Clear Filters
          </Button>
        </div>
      )}
    </motion.div>
  );
}
