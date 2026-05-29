'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Trophy } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn, formatDate } from '@/lib/utils';
import type { Contest } from '@/types';

interface Props {
  contest: Contest;
}

export default function ContestCard({ contest }: Props) {
  const startDate = new Date(contest.startTime);
  const endDate = new Date(contest.endTime);
  const isActive = contest.status === 'ACTIVE';
  const isUpcoming = contest.status === 'UPCOMING';
  const isCompleted = contest.status === 'COMPLETED';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Link href={`/contests/${contest.slug}`}>
        <Card className={cn(
          'group cursor-pointer border-border/50 hover:border-primary/50 transition-all duration-300',
          isActive && 'border-green-500/50 bg-green-500/5',
        )}>
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                    {contest.title}
                  </h3>
                  {isActive && <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />}
                </div>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{contest.description}</p>
              </div>
              <Badge className={cn(
                'ml-2 shrink-0',
                isActive && 'bg-green-500/20 text-green-500 border-green-500/30',
                isUpcoming && 'bg-blue-500/20 text-blue-500 border-blue-500/30',
                isCompleted && 'bg-gray-500/20 text-gray-500 border-gray-500/30',
              )}>
                {contest.status}
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{formatDate(startDate)}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{contest.duration} min</span>
              <span className="flex items-center gap-1"><Users className="w-4 h-4" />{contest._count?.participants ?? 0} participants</span>
              <span className="flex items-center gap-1"><Trophy className="w-4 h-4" />{contest._count?.challenges ?? 0} challenges</span>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
