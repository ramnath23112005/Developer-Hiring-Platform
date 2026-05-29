'use client';
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Trophy, Medal, TrendingUp, Crown, Star, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { LeaderboardEntry } from '@/types';

const timePeriods = ['all time', 'this month', 'this week'] as const;

const mockEntries: LeaderboardEntry[] = [
  { rank: 1, userId: 'u1', username: 'algo_master', name: 'Alex Chen', score: 9850, problemsSolved: 347, submissions: 512 },
  { rank: 2, userId: 'u2', username: 'code_ninja', name: 'Sarah Kim', score: 9200, problemsSolved: 312, submissions: 478 },
  { rank: 3, userId: 'u3', username: 'byte_me', name: 'Mike Johnson', score: 8700, problemsSolved: 298, submissions: 445 },
  { rank: 4, userId: 'u4', username: 'dev_guru', name: 'Emily Davis', score: 8100, problemsSolved: 275, submissions: 401 },
  { rank: 5, userId: 'u5', username: 'rust_belt', name: 'James Wilson', score: 7600, problemsSolved: 258, submissions: 389 },
  { rank: 6, userId: 'u6', username: 'pythonista', name: 'Lisa Wang', score: 7200, problemsSolved: 245, submissions: 367 },
  { rank: 7, userId: 'u7', username: 'js_wizard', name: 'Tom Brown', score: 6800, problemsSolved: 231, submissions: 352 },
  { rank: 8, userId: 'u8', username: 'cpp_legend', name: 'David Lee', score: 6400, problemsSolved: 218, submissions: 334 },
  { rank: 9, userId: 'u9', username: 'go_dev', name: 'Anna Martinez', score: 5900, problemsSolved: 201, submissions: 310 },
  { rank: 10, userId: 'u10', username: 'swift_sage', name: 'Ryan Taylor', score: 5500, problemsSolved: 187, submissions: 289 },
  { rank: 11, userId: 'u11', username: 'rustacean', name: 'Kevin Anderson', score: 5100, problemsSolved: 174, submissions: 265 },
  { rank: 12, userId: 'u12', username: 'ts_dev', name: 'Rachel Green', score: 4700, problemsSolved: 160, submissions: 245 },
  { rank: 13, userId: 'u13', username: 'java_master', name: 'Chris Martin', score: 4300, problemsSolved: 148, submissions: 228 },
  { rank: 14, userId: 'u14', username: 'sql_whiz', name: 'Amanda White', score: 3900, problemsSolved: 134, submissions: 205 },
  { rank: 15, userId: 'u15', username: 'web_dev', name: 'John Smith', score: 3500, problemsSolved: 120, submissions: 185 },
];

const currentUser: LeaderboardEntry = { rank: 42, userId: 'current', username: 'current_user', name: 'You', score: 1842, problemsSolved: 47, submissions: 238 };

export default function LeaderboardPage() {
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState<string>('all time');

  const filtered = useMemo(() => {
    if (!search) return mockEntries;
    const q = search.toLowerCase();
    return mockEntries.filter((e) => e.name.toLowerCase().includes(q) || e.username.toLowerCase().includes(q));
  }, [search]);

  const top3 = filtered.slice(0, 3);

  const rankColors = ['text-yellow-500', 'text-gray-400', 'text-orange-600'];
  const rankBgColors = ['bg-yellow-500/10', 'bg-gray-400/10', 'bg-orange-600/10'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Leaderboard</h1>
        <p className="text-sm text-muted-foreground">
          Top performers across all challenges and contests
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or username..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          {timePeriods.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn(
                'px-3 py-1.5 rounded-full text-sm font-medium transition-all capitalize',
                period === p
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {top3.map((entry, index) => (
          <motion.div
            key={entry.userId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={cn(
              'border-border/50 text-center transition-all hover:border-primary/50',
              index === 0 && 'ring-2 ring-yellow-500/30 bg-gradient-to-b from-yellow-500/5 to-background',
              index === 1 && 'ring-2 ring-gray-400/30 bg-gradient-to-b from-gray-400/5 to-background',
              index === 2 && 'ring-2 ring-orange-600/30 bg-gradient-to-b from-orange-600/5 to-background',
            )}>
              <CardContent className="p-6">
                <div className="mb-4 flex justify-center">
                  <div className={cn('relative', index === 0 && '-mt-2')}>
                    {index === 0 && (
                      <Crown className="absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-5 text-yellow-500" />
                    )}
                    <Avatar size="xl" src={undefined} fallback={entry.name} className={cn('mx-auto ring-2', rankColors[index])} />
                  </div>
                </div>
                <Badge variant="secondary" className={cn('mb-2', rankBgColors[index], rankColors[index])}>
                  <Medal className="h-3 w-3 mr-1" />
                  #{entry.rank}
                </Badge>
                <h3 className="text-lg font-bold">{entry.name}</h3>
                <p className="text-sm text-muted-foreground">@{entry.username}</p>
                <div className="mt-4 flex items-center justify-center gap-6">
                  <div>
                    <p className="text-xl font-bold text-primary">{entry.score.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Points</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold">{entry.problemsSolved}</p>
                    <p className="text-xs text-muted-foreground">Solved</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold">All Rankings</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50 text-xs text-muted-foreground">
                  <th className="px-4 py-3 text-left font-medium">Rank</th>
                  <th className="px-4 py-3 text-left font-medium">User</th>
                  <th className="px-4 py-3 text-right font-medium">Score</th>
                  <th className="px-4 py-3 text-right font-medium">Solved</th>
                  <th className="px-4 py-3 text-right font-medium">Submissions</th>
                  <th className="px-4 py-3 text-right font-medium">Success Rate</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((entry, index) => {
                  const isCurrentUser = entry.userId === currentUser.userId;
                  const isTop3Rank = entry.rank <= 3;
                  const successRate = entry.submissions > 0 ? Math.round((entry.problemsSolved / entry.submissions) * 100) : 0;

                  return (
                    <motion.tr
                      key={entry.userId}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.02 }}
                      className={cn(
                        'border-b border-border/30 transition-colors hover:bg-accent/50',
                        isCurrentUser && 'bg-primary/5 hover:bg-primary/10',
                      )}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {isTop3Rank ? (
                            <span className="text-lg">{['🥇', '🥈', '🥉'][entry.rank - 1]}</span>
                          ) : (
                            <span className="text-sm font-mono text-muted-foreground w-6 text-center">#{entry.rank}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar size="sm" fallback={entry.name} />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm font-medium">{entry.name}</span>
                              {isCurrentUser && (
                                <Badge variant="secondary" className="text-[9px] px-1.5 py-0">You</Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground">@{entry.username}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm font-bold">{entry.score.toLocaleString()}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm">{entry.problemsSolved}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm text-muted-foreground">{entry.submissions}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Badge variant={successRate >= 60 ? 'success' : successRate >= 40 ? 'warning' : 'destructive'} className="text-[10px]">
                          {successRate}%
                        </Badge>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {currentUser.rank > filtered.length && (
            <div className="border-t border-border/50 px-4 py-3">
              <div className="flex items-center gap-3 rounded-lg bg-primary/5 px-3 py-2">
                <span className="text-sm font-mono text-muted-foreground w-6 text-center">#{currentUser.rank}</span>
                <Avatar size="sm" fallback={currentUser.name} />
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium">{currentUser.name}</span>
                    <Badge variant="secondary" className="text-[9px] px-1.5 py-0">You</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">@{currentUser.username}</p>
                </div>
                <span className="text-sm font-bold">{currentUser.score.toLocaleString()}</span>
                <span className="text-sm text-muted-foreground">{currentUser.problemsSolved}</span>
              </div>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <User className="h-12 w-12 text-muted-foreground/30 mb-3" />
              <p className="text-sm text-muted-foreground">No users found matching your search</p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
