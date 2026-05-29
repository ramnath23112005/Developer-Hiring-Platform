'use client';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Props {
  search: string;
  onSearchChange: (v: string) => void;
  difficulty: string;
  onDifficultyChange: (v: string) => void;
  sort: string;
  onSortChange: (v: string) => void;
}

const difficulties = ['All', 'Easy', 'Medium', 'Hard', 'Expert'];
const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'solved', label: 'Most Solved' },
  { value: 'acceptance', label: 'Highest Acceptance' },
  { value: 'points', label: 'Most Points' },
];

export default function ChallengeFilters({ search, onSearchChange, difficulty, onDifficultyChange, sort, onSortChange }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search challenges..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-background border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {sortOptions.map((o) => (<option key={o.value} value={o.value}>{o.label}</option>))}
          </select>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {difficulties.map((d) => (
          <button
            key={d}
            onClick={() => onDifficultyChange(d === 'All' ? '' : d)}
            className={cn(
              'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
              difficulty === (d === 'All' ? '' : d)
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
            )}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
}
