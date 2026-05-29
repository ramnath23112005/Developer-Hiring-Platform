'use client';
import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Medal, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { LeaderboardEntry } from '@/types';

interface Props {
  entries: LeaderboardEntry[];
  contestId?: string;
}

const rankIcons = ['🥇', '🥈', '🥉'];

export default function LiveRankings({ entries, contestId }: Props) {
  const sorted = useMemo(() =>
    [...entries].sort((a, b) => b.score - a.score || (a.totalTime ?? Infinity) - (b.totalTime ?? Infinity)),
    [entries],
  );

  return (
    <div className="space-y-2">
      {sorted.map((entry, index) => {
        const rank = index + 1;
        const isTop3 = rank <= 3;
        return (
          <motion.div
            key={entry.userId}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              'flex items-center gap-3 p-3 rounded-lg border transition-all',
              isTop3 ? 'border-yellow-500/30 bg-yellow-500/5' : 'border-border/50 hover:bg-accent/50',
              rank === 1 && 'ring-1 ring-yellow-500/30',
            )}
          >
            <div className="w-8 text-center">
              {isTop3 ? (
                <span className="text-xl">{rankIcons[index]}</span>
              ) : (
                <span className="text-sm font-mono text-muted-foreground">{rank}</span>
              )}
            </div>
            <Avatar className="w-8 h-8">
              <AvatarImage src={entry.avatarUrl ?? undefined} />
              <AvatarFallback className="text-xs">{entry.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{entry.name}</p>
              <p className="text-xs text-muted-foreground">@{entry.username}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-bold">{entry.score}</p>
                <p className="text-xs text-muted-foreground">pts</p>
              </div>
              <div className="text-right">
                <p className="text-sm">{entry.problemsSolved}</p>
                <p className="text-xs text-muted-foreground">solved</p>
              </div>
            </div>
          </motion.div>
        );
      })}
      {sorted.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
          <Trophy className="w-12 h-12 mb-3 opacity-30" />
          <p>No participants yet</p>
        </div>
      )}
    </div>
  );
}
