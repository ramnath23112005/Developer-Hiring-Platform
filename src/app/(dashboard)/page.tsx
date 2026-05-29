'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Code2, Trophy, BarChart3, CheckCircle, Clock, ArrowRight,
  Calendar, TrendingUp, Award, Zap, Play, BookOpen, Users,
  Activity, Flame
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { cn, getDifficultyColor } from '@/lib/utils';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const statsData = [
  { icon: Code2, label: 'Problems Solved', value: '47', change: '+12', changeType: 'up', color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { icon: BarChart3, label: 'Contest Rating', value: '1,842', change: '+156', changeType: 'up', color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { icon: Award, label: 'Global Rank', value: '#2,431', change: '#847', changeType: 'up', color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { icon: Activity, label: 'Submissions', value: '238', change: '89%', changeType: 'up', color: 'text-green-500', bg: 'bg-green-500/10' },
];

const recentActivity = [
  { id: '1', type: 'submission', challenge: 'Two Sum', status: 'ACCEPTED', time: '5 min ago', language: 'Python' },
  { id: '2', type: 'submission', challenge: 'Reverse Linked List', status: 'WRONG_ANSWER', time: '1 hour ago', language: 'JavaScript' },
  { id: '3', type: 'contest', challenge: 'Weekly Contest #42', status: 'COMPLETED', time: '3 hours ago', language: '' },
  { id: '4', type: 'submission', challenge: 'Binary Search', status: 'ACCEPTED', time: '1 day ago', language: 'Go' },
  { id: '5', type: 'submission', challenge: 'LRU Cache', status: 'ACCEPTED', time: '2 days ago', language: 'Rust' },
];

const upcomingContests = [
  { id: '1', title: 'Weekly Contest #43', date: 'Sat, Jun 15', time: '18:00 UTC', participants: 2847, duration: 120 },
  { id: '2', title: 'Biweekly Challenge', date: 'Wed, Jun 19', time: '14:00 UTC', participants: 1532, duration: 90 },
  { id: '3', title: 'Algorithms Showdown', date: 'Sun, Jun 23', time: '20:00 UTC', participants: 4123, duration: 150 },
];

const recommendedChallenges = [
  { title: 'Dynamic Programming Mastery', difficulty: 'HARD', points: 200, tags: ['DP', 'Optimization'] },
  { title: 'Graph Algorithms Deep Dive', difficulty: 'MEDIUM', points: 150, tags: ['Graphs', 'BFS', 'DFS'] },
  { title: 'System Design Basics', difficulty: 'EASY', points: 100, tags: ['Design', 'OOP'] },
];

const progressData = [
  { month: 'Jan', solved: 12, contests: 3 },
  { month: 'Feb', solved: 18, contests: 5 },
  { month: 'Mar', solved: 15, contests: 4 },
  { month: 'Apr', solved: 22, contests: 6 },
  { month: 'May', solved: 28, contests: 7 },
  { month: 'Jun', solved: 20, contests: 5 },
];

export default function DashboardPage() {
  const [loading] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <motion.div variants={itemVariants} className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary via-primary/80 to-purple-600 p-6 sm:p-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-white/5 blur-2xl" />
        </div>
        <div className="relative">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-white sm:text-3xl">
                Welcome back, Alex! 👋
              </h1>
              <p className="mt-1 text-white/80">
                You&apos;re on a 7-day streak. Keep up the great work!
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="secondary" size="sm" className="bg-white/20 text-white hover:bg-white/30">
                <Zap className="mr-1 h-4 w-4" />
                Quick Challenge
              </Button>
              <Button variant="secondary" size="sm" className="bg-white/20 text-white hover:bg-white/30">
                <Calendar className="mr-1 h-4 w-4" />
                Schedule
              </Button>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-white/70">
            <Flame className="h-4 w-4 text-yellow-300" />
            <span>7-day streak</span>
            <span className="text-white/40">·</span>
            <span>12 problems this week</span>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat) => (
          <Card key={stat.label} className="border-border/50 transition-all hover:border-primary/50">
            <CardContent className="flex items-start justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold">
                  {loading ? <Skeleton className="h-8 w-20" /> : stat.value}
                </p>
                <p className={cn('mt-1 text-xs font-medium', stat.changeType === 'up' ? 'text-green-500' : 'text-red-500')}>
                  {stat.change} this month
                </p>
              </div>
              <div className={cn('rounded-lg p-3', stat.bg)}>
                <stat.icon className={cn('h-5 w-5', stat.color)} />
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Progress Overview</CardTitle>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Problems Solved
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-purple-400" />
                  Contests
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                    <XAxis dataKey="month" className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--background))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Line type="monotone" dataKey="solved" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: 'hsl(var(--primary))' }} />
                    <Line type="monotone" dataKey="contests" stroke="#a78bfa" strokeWidth={2} dot={{ r: 4, fill: '#a78bfa' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
              <Link href="/submissions" className="text-xs text-primary hover:underline">View all</Link>
            </CardHeader>
            <CardContent className="space-y-1">
              {recentActivity.map((item) => (
                <div key={item.id} className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-accent/50">
                  <div className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-lg',
                    item.status === 'ACCEPTED' || item.status === 'COMPLETED' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500',
                  )}>
                    {item.type === 'contest' ? <Trophy className="h-4 w-4" /> : <Code2 className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.challenge}</p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                  <Badge variant={item.status === 'ACCEPTED' || item.status === 'COMPLETED' ? 'success' : 'destructive'} className="text-[10px]">
                    {item.status === 'ACCEPTED' ? 'Solved' : item.status === 'COMPLETED' ? 'Done' : 'Failed'}
                  </Badge>
                </div>
              ))}
              <Button variant="ghost" size="sm" className="mt-2 w-full text-muted-foreground">
                View All Activity
                <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-6">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Upcoming Contests</CardTitle>
              <Link href="/contests" className="text-xs text-primary hover:underline">View all</Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingContests.map((contest) => (
                <div key={contest.id} className="rounded-lg border border-border/50 p-3 transition-colors hover:border-primary/50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{contest.title}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{contest.date} · {contest.time}</p>
                    </div>
                    <Badge variant="outline" className="ml-2 shrink-0 text-[10px]">{contest.duration}min</Badge>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    <span>{contest.participants.toLocaleString()} participants</span>
                  </div>
                </div>
              ))}
              <Link href="/contests">
                <Button variant="outline" size="sm" className="mt-1 w-full">
                  <Trophy className="mr-1 h-3 w-3" />
                  Browse Contests
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Recommended</CardTitle>
              <Link href="/challenges" className="text-xs text-primary hover:underline">View all</Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {recommendedChallenges.map((challenge) => (
                <div key={challenge.title} className="rounded-lg border border-border/50 p-3 transition-colors hover:border-primary/50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{challenge.title}</p>
                      <div className="mt-1 flex items-center gap-2">
                        <Badge className={cn('text-[10px]', getDifficultyColor(challenge.difficulty))}>{challenge.difficulty}</Badge>
                        <span className="text-xs text-muted-foreground">{challenge.points} pts</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {challenge.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-[10px]">{tag}</Badge>
                    ))}
                  </div>
                </div>
              ))}
              <Link href="/challenges">
                <Button variant="outline" size="sm" className="mt-1 w-full">
                  <BookOpen className="mr-1 h-3 w-3" />
                  Explore Challenges
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
