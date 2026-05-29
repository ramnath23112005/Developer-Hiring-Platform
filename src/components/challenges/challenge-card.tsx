'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, Database, CheckCircle, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn, getDifficultyColor } from '@/lib/utils';
import type { Challenge } from '@/types';

interface Props {
  challenge: Challenge;
}

export default function ChallengeCard({ challenge }: Props) {
  const difficultyColor = getDifficultyColor(challenge.difficulty);
  const acceptanceRate = challenge.totalSubmissions > 0
    ? Math.round((challenge.acceptedSubmissions / challenge.totalSubmissions) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Link href={`/challenges/${challenge.slug}`}>
        <Card className="group cursor-pointer border-border/50 hover:border-primary/50 transition-all duration-300">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                  {challenge.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{challenge.category}</p>
              </div>
              <Badge className={cn('ml-2', difficultyColor)}>{challenge.difficulty}</Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4" />{acceptanceRate}%</span>
              <span className="flex items-center gap-1"><Users className="w-4 h-4" />{challenge.totalSubmissions}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{(challenge.timeLimit / 1000).toFixed(1)}s</span>
              <span className="flex items-center gap-1"><Database className="w-4 h-4" />{challenge.memoryLimit}MB</span>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <Badge variant="secondary" className="text-xs">{challenge.points} pts</Badge>
              {challenge.tags?.slice(0, 3).map((t) => (<Badge key={t} variant="outline" className="text-xs">{t}</Badge>))}
              {(challenge.tags?.length ?? 0) > 3 && <span className="text-xs text-muted-foreground">+{(challenge.tags?.length ?? 0) - 3}</span>}
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
