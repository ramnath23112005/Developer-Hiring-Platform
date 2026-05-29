'use client';
import { motion } from 'framer-motion';
import { Briefcase, Users, Calendar, Send, TrendingUp, ArrowRight, Plus, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { cn, formatDate } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const statsCards = [
  { label: 'Open Positions', value: '12', change: '+3 this month', trend: 'up', icon: Briefcase, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { label: 'Total Candidates', value: '847', change: '+124 this month', trend: 'up', icon: Users, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { label: 'Scheduled Interviews', value: '18', change: '5 this week', trend: 'up', icon: Calendar, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { label: 'Offers Sent', value: '24', change: '82% acceptance', trend: 'up', icon: Send, color: 'text-green-500', bg: 'bg-green-500/10' },
];

const recentCandidates = [
  { id: '1', name: 'Alice Johnson', role: 'Frontend Developer', score: 92, status: 'Interview', avatar: 'AJ' },
  { id: '2', name: 'Bob Smith', role: 'Backend Engineer', score: 88, status: 'Reviewed', avatar: 'BS' },
  { id: '3', name: 'Carol White', role: 'Full Stack Developer', score: 95, status: 'Shortlisted', avatar: 'CW' },
  { id: '4', name: 'David Brown', role: 'DevOps Engineer', score: 78, status: 'New', avatar: 'DB' },
  { id: '5', name: 'Eve Davis', role: 'Data Scientist', score: 91, status: 'Interview', avatar: 'ED' },
];

const upcomingInterviews = [
  { id: '1', candidate: 'Alice Johnson', role: 'Frontend Developer', time: 'Today, 2:00 PM', duration: 60 },
  { id: '2', candidate: 'Frank Miller', role: 'Backend Engineer', time: 'Tomorrow, 10:00 AM', duration: 45 },
  { id: '3', candidate: 'Grace Lee', role: 'Full Stack Developer', time: 'Jun 5, 3:00 PM', duration: 90 },
];

const jobStats = [
  { month: 'Jan', applications: 45, interviews: 12, offers: 3 },
  { month: 'Feb', applications: 52, interviews: 15, offers: 5 },
  { month: 'Mar', applications: 38, interviews: 10, offers: 4 },
  { month: 'Apr', applications: 61, interviews: 18, offers: 6 },
  { month: 'May', applications: 48, interviews: 14, offers: 4 },
  { month: 'Jun', applications: 55, interviews: 16, offers: 5 },
];

const quickActions = [
  { label: 'Post a Job', icon: Briefcase, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { label: 'View Candidates', icon: Users, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { label: 'Schedule Interview', icon: Calendar, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { label: 'Send Offer', icon: Send, color: 'text-green-500', bg: 'bg-green-500/10' },
];

export default function CompanyDashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
      <motion.div variants={itemVariants} className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-600 via-primary to-purple-600 p-6 sm:p-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-white/5 blur-2xl" />
        </div>
        <div className="relative">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-white sm:text-3xl">Recruiter Dashboard</h1>
              <p className="mt-1 text-white/80">Manage your hiring pipeline and candidates.</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="secondary" size="sm" className="bg-white/20 text-white hover:bg-white/30">
                <Plus className="mr-1 h-4 w-4" />
                Post New Job
              </Button>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-white/70">
            <TrendingUp className="h-4 w-4 text-green-300" />
            <span>12 active positions</span>
            <span className="text-white/40">·</span>
            <span>847 total candidates</span>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="border-border/50 hover:border-primary/50 transition-all">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </div>
                  <div className={cn('rounded-lg p-3', stat.bg)}>
                    <Icon className={cn('w-5 h-5', stat.color)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Job Posting Stats</CardTitle>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Applications
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-yellow-400" />
                  Interviews
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  Offers
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={jobStats}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                    <XAxis dataKey="month" className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }}
                    />
                    <Bar dataKey="applications" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="interviews" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="offers" fill="#22c55e" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Recent Candidates</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recentCandidates.map((candidate) => (
                  <div key={candidate.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-accent/50 transition-colors">
                    <Avatar src="" alt={candidate.name} fallback={candidate.avatar} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{candidate.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{candidate.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{candidate.score}%</p>
                      <Progress value={candidate.score} className="h-1 w-16 mt-1" />
                    </div>
                    <Badge variant={candidate.status === 'Interview' ? 'warning' : candidate.status === 'Shortlisted' ? 'success' : candidate.status === 'Reviewed' ? 'secondary' : 'outline'} className="text-[10px]">
                      {candidate.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-6">
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Upcoming Interviews</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">View All</Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingInterviews.map((interview) => (
                <div key={interview.id} className="rounded-lg border border-border/50 p-3 hover:border-primary/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{interview.candidate}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{interview.role}</p>
                    </div>
                    <Badge variant="outline" className="text-[10px] shrink-0 ml-2">{interview.duration}min</Badge>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {interview.time}
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full mt-1">
                <Calendar className="mr-1 w-3 h-3" />
                Schedule Interview
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button key={action.label} className="flex flex-col items-center gap-2 p-4 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-accent/50 transition-all">
                    <div className={cn('rounded-lg p-2.5', action.bg)}>
                      <Icon className={cn('w-5 h-5', action.color)} />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">{action.label}</span>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold">Pipeline Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  <span className="text-muted-foreground">New</span>
                </div>
                <span className="font-medium">128</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  <span className="text-muted-foreground">Reviewed</span>
                </div>
                <span className="font-medium">56</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-purple-500" />
                  <span className="text-muted-foreground">Interview</span>
                </div>
                <span className="font-medium">24</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-muted-foreground">Offered</span>
                </div>
                <span className="font-medium">12</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
