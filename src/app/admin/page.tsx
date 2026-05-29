'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Code2, Trophy, Activity, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Zap, Clock, Shield, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { cn, formatDate } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const statsCards = [
  { label: 'Total Users', value: '12,847', change: '+12.5%', trend: 'up', icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { label: 'Active Challenges', value: '1,243', change: '+8.2%', trend: 'up', icon: Code2, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { label: 'Ongoing Contests', value: '6', change: '-2.1%', trend: 'down', icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { label: 'Total Submissions', value: '89,452', change: '+18.7%', trend: 'up', icon: Activity, color: 'text-green-500', bg: 'bg-green-500/10' },
];

const submissionsData = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  submissions: Math.floor(Math.random() * 500) + 200,
  accepted: Math.floor(Math.random() * 300) + 100,
}));

const recentUsers = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'CANDIDATE', status: 'Active', joined: '2024-05-28', avatar: 'AJ' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'RECRUITER', status: 'Active', joined: '2024-05-27', avatar: 'BS' },
  { id: '3', name: 'Carol White', email: 'carol@example.com', role: 'CANDIDATE', status: 'Inactive', joined: '2024-05-26', avatar: 'CW' },
  { id: '4', name: 'David Brown', email: 'david@example.com', role: 'ADMIN', status: 'Active', joined: '2024-05-25', avatar: 'DB' },
  { id: '5', name: 'Eve Davis', email: 'eve@example.com', role: 'CANDIDATE', status: 'Active', joined: '2024-05-24', avatar: 'ED' },
];

const healthMetrics = [
  { label: 'Response Time', value: '245ms', status: 'good', progress: 85 },
  { label: 'Error Rate', value: '0.12%', status: 'good', progress: 98 },
  { label: 'Active Users', value: '1,847', status: 'good', progress: 72 },
  { label: 'Server Uptime', value: '99.9%', status: 'good', progress: 99 },
];

const quickActions = [
  { label: 'Create Challenge', icon: Code2, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { label: 'Schedule Contest', icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { label: 'Invite Users', icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { label: 'View Reports', icon: Activity, color: 'text-green-500', bg: 'bg-green-500/10' },
];

export default function AdminDashboard() {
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
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your platform metrics and activity.</p>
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
                    <div className={cn('flex items-center gap-1 mt-1 text-xs font-medium', stat.trend === 'up' ? 'text-green-500' : 'text-red-500')}>
                      {stat.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {stat.change}
                    </div>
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
              <CardTitle className="text-lg font-semibold">Submissions Overview</CardTitle>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Total
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Accepted
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={submissionsData}>
                    <defs>
                      <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="acceptedGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#34d399" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                    <XAxis dataKey="day" className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} interval={4} />
                    <YAxis className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--background))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Area type="monotone" dataKey="submissions" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#totalGrad)" />
                    <Area type="monotone" dataKey="accepted" stroke="#34d399" strokeWidth={2} fill="url(#acceptedGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Recent Users</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentUsers.map((user) => (
                  <div key={user.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors">
                    <Avatar src="" alt={user.name} fallback={user.avatar} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{user.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    </div>
                    <Badge variant={user.role === 'ADMIN' ? 'default' : user.role === 'RECRUITER' ? 'secondary' : 'outline'} className="text-[10px]">{user.role}</Badge>
                    <Badge variant={user.status === 'Active' ? 'success' : 'destructive'} className="text-[10px]">{user.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-6">
          <Card className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold">Platform Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {healthMetrics.map((metric) => (
                <div key={metric.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-muted-foreground">{metric.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{metric.value}</span>
                      <span className={cn('w-2 h-2 rounded-full', metric.status === 'good' ? 'bg-green-500' : 'bg-yellow-500')} />
                    </div>
                  </div>
                  <Progress value={metric.progress} className="h-1.5" />
                </div>
              ))}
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
              <CardTitle className="text-lg font-semibold">System Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Globe className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Node:</span>
                <span className="font-medium">v20.11.0</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Zap className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Uptime:</span>
                <span className="font-medium">14d 7h 32m</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Last Deploy:</span>
                <span className="font-medium">2 hours ago</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">DB Status:</span>
                <span className="font-medium text-green-500">Connected</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
