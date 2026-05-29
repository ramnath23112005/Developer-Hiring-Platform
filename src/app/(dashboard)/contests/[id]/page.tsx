'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Trophy, Calendar, Clock, Users, ChevronLeft, Code2,
  CheckCircle, AlertCircle, Loader2, BookOpen, ArrowRight,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn, formatDate, getDifficultyColor } from '@/lib/utils';
import CountdownTimer from '@/components/contests/countdown-timer';
import LiveRankings from '@/components/contests/live-rankings';
import type { Contest, ContestChallenge, LeaderboardEntry } from '@/types';

const mockContest: Contest = {
  id: '3',
  title: 'Algorithms Showdown',
  slug: 'algorithms-showdown',
  description: 'High-difficulty algorithmic contest designed for experienced competitive programmers. Only the best will prevail. This contest features 5 challenging problems that will test your algorithmic thinking, optimization skills, and ability to write efficient code under time pressure.',
  rules: `1. Contest duration is 150 minutes.
2. Each problem has a specific point value based on difficulty.
3. Partial scoring may be available for some problems.
4. Plagiarism will result in immediate disqualification.
5. Top 3 participants will receive prizes and recognition.`,
  startTime: new Date().toISOString(),
  endTime: new Date(Date.now() + 9000000).toISOString(),
  duration: 150,
  status: 'ACTIVE',
  isPublic: true,
  entryFee: 0,
  maxParticipants: 10000,
  createdById: '1',
  createdAt: '2024-05-28',
  updatedAt: '2024-06-01',
  challenges: [
    { id: 'cc1', contestId: '3', challengeId: 'c1', points: 300, order: 1, challenge: { id: 'c1', title: 'Advanced Graph Traversal', slug: 'advanced-graph', difficulty: 'HARD', category: 'Graphs', tags: ['Graph', 'DFS', 'BFS'], points: 300, timeLimit: 10000, memoryLimit: 256, isPublished: true, totalSubmissions: 1200, acceptedSubmissions: 340, createdAt: '', updatedAt: '' } },
    { id: 'cc2', contestId: '3', challengeId: 'c2', points: 400, order: 2, challenge: { id: 'c2', title: 'Dynamic Programming Optimization', slug: 'dp-optimization', difficulty: 'HARD', category: 'DP', tags: ['DP', 'Optimization'], points: 400, timeLimit: 15000, memoryLimit: 512, isPublished: true, totalSubmissions: 980, acceptedSubmissions: 210, createdAt: '', updatedAt: '' } },
    { id: 'cc3', contestId: '3', challengeId: 'c3', points: 500, order: 3, challenge: { id: 'c3', title: 'String Matching with Wildcards', slug: 'string-matching', difficulty: 'EXPERT', category: 'Strings', tags: ['String', 'Regex', 'DP'], points: 500, timeLimit: 20000, memoryLimit: 512, isPublished: true, totalSubmissions: 560, acceptedSubmissions: 85, createdAt: '', updatedAt: '' } },
    { id: 'cc4', contestId: '3', challengeId: 'c4', points: 250, order: 4, challenge: { id: 'c4', title: 'Binary Tree Serialization', slug: 'binary-tree-serialization', difficulty: 'MEDIUM', category: 'Trees', tags: ['Tree', 'Serialization'], points: 250, timeLimit: 10000, memoryLimit: 256, isPublished: true, totalSubmissions: 2100, acceptedSubmissions: 780, createdAt: '', updatedAt: '' } },
    { id: 'cc5', contestId: '3', challengeId: 'c5', points: 350, order: 5, challenge: { id: 'c5', title: 'Range Query Data Structure', slug: 'range-query', difficulty: 'HARD', category: 'Data Structures', tags: ['Segment Tree', 'BIT'], points: 350, timeLimit: 15000, memoryLimit: 512, isPublished: true, totalSubmissions: 890, acceptedSubmissions: 190, createdAt: '', updatedAt: '' } },
  ] as ContestChallenge[],
};

const mockRankings: LeaderboardEntry[] = [
  { rank: 1, userId: 'u1', username: 'algo_master', name: 'Alex Chen', score: 1800, problemsSolved: 5, submissions: 8 },
  { rank: 2, userId: 'u2', username: 'code_ninja', name: 'Sarah Kim', score: 1600, problemsSolved: 4, submissions: 7 },
  { rank: 3, userId: 'u3', username: 'byte_me', name: 'Mike Johnson', score: 1400, problemsSolved: 4, submissions: 9 },
  { rank: 4, userId: 'u4', username: 'dev_guru', name: 'Emily Davis', score: 1100, problemsSolved: 3, submissions: 6 },
  { rank: 5, userId: 'u5', username: 'rust_belt', name: 'James Wilson', score: 900, problemsSolved: 2, submissions: 5 },
];

export default function ContestDetailPage() {
  const [isRegistered, setIsRegistered] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [selectedTab, setSelectedTab] = useState('challenges');

  const handleRegister = async () => {
    setIsRegistering(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsRegistered(true);
    setIsRegistering(false);
  };

  const isActive = mockContest.status === 'ACTIVE';
  const isUpcoming = mockContest.status === 'UPCOMING';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3">
        <Link href="/contests">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">{mockContest.title}</h1>
            <Badge className={cn(
              isActive && 'bg-green-500/20 text-green-500 border-green-500/30',
              isUpcoming && 'bg-blue-500/20 text-blue-500 border-blue-500/30',
              !isActive && !isUpcoming && 'bg-gray-500/20 text-gray-500 border-gray-500/30',
            )}>
              {mockContest.status}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {formatDate(mockContest.startTime)} · {mockContest.duration} min
          </p>
        </div>
      </div>

      {(isActive || isUpcoming) && (
        <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-background">
          <CardContent className="flex flex-col items-center justify-between gap-4 p-6 sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="text-sm text-muted-foreground mb-2">
                {isActive ? 'Contest is live!' : 'Contest starts in'}
              </p>
              <CountdownTimer targetTime={isActive ? mockContest.endTime : mockContest.startTime} />
            </div>
            <div className="flex items-center gap-3">
              {!isRegistered ? (
                <Button size="lg" onClick={handleRegister} disabled={isRegistering} className="gap-2">
                  {isRegistering ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trophy className="h-4 w-4" />}
                  {isRegistering ? 'Registering...' : isActive ? 'Enter Contest' : 'Register Now'}
                </Button>
              ) : (
                <Button size="lg" variant="secondary" className="gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Registered
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border/50">
            <CardContent className="p-6">
              <h2 className="font-semibold mb-2">About this Contest</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{mockContest.description}</p>
              <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{formatDate(mockContest.startTime)}</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{mockContest.duration} minutes</span>
                <span className="flex items-center gap-1"><Users className="h-4 w-4" />{mockContest._count?.participants ?? 0} participants</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-lg font-semibold">Challenges</CardTitle>
              <Badge variant="outline">{mockContest.challenges?.length ?? 0} problems</Badge>
            </CardHeader>
            <CardContent className="space-y-2">
              {(mockContest.challenges || []).map((cc) => (
                <Link
                  key={cc.id}
                  href={`/challenges/${cc.challenge?.slug ?? cc.challengeId}`}
                  className="flex items-center gap-4 rounded-lg border border-border/50 p-4 transition-colors hover:border-primary/50 hover:bg-accent/30"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{cc.challenge?.title ?? `Challenge #${cc.order}`}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {cc.challenge && (
                        <Badge className={cn('text-[10px]', getDifficultyColor(cc.challenge.difficulty))}>{cc.challenge.difficulty}</Badge>
                      )}
                      <span className="text-xs text-muted-foreground">{cc.points} pts</span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
            </CardContent>
          </Card>

          {mockContest.rules && (
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Rules</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg bg-muted/30 p-4">
                  <pre className="whitespace-pre-wrap text-sm text-muted-foreground font-sans leading-relaxed">{mockContest.rules}</pre>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Live Rankings</CardTitle>
            </CardHeader>
            <CardContent>
              <LiveRankings entries={mockRankings} contestId={mockContest.id} />
            </CardContent>
          </Card>

          {isRegistered && (
            <Card className="border-border/50 bg-green-500/5 border-green-500/20">
              <CardContent className="p-4 flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-green-600 dark:text-green-400">You are registered</p>
                  <p className="text-xs text-muted-foreground">Make sure to join before the contest ends</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </motion.div>
  );
}
