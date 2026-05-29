'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Calendar, TrendingUp, Code2, Trophy, Users, ArrowUpRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const userGrowthData = Array.from({ length: 12 }, (_, i) => ({
  month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
  users: Math.floor(Math.random() * 500) + 200,
  recruiters: Math.floor(Math.random() * 80) + 20,
}));

const completionData = [
  { category: 'Algorithms', completed: 85, attempted: 120 },
  { category: 'Data Structures', completed: 72, attempted: 95 },
  { category: 'System Design', completed: 45, attempted: 78 },
  { category: 'Databases', completed: 38, attempted: 52 },
  { category: 'Frontend', completed: 56, attempted: 70 },
];

const languageData = [
  { name: 'JavaScript', value: 35, color: '#f59e0b' },
  { name: 'Python', value: 28, color: '#3b82f6' },
  { name: 'TypeScript', value: 18, color: '#8b5cf6' },
  { name: 'Java', value: 10, color: '#ef4444' },
  { name: 'Go', value: 5, color: '#06b6d4' },
  { name: 'Others', value: 4, color: '#6b7280' },
];

const contestData = Array.from({ length: 8 }, (_, i) => ({
  contest: `#${i + 1}`,
  participants: Math.floor(Math.random() * 500) + 100,
  submissions: Math.floor(Math.random() * 2000) + 500,
}));

const topUsers = [
  { rank: 1, name: 'Alex Turner', username: '@alexdev', solved: 187, rating: 2150, contests: 42 },
  { rank: 2, name: 'Sarah Chen', username: '@sarahc', solved: 172, rating: 2080, contests: 38 },
  { rank: 3, name: 'Mike Johnson', username: '@mikej', solved: 165, rating: 2010, contests: 35 },
  { rank: 4, name: 'Emily Davis', username: '@emilyd', solved: 158, rating: 1950, contests: 31 },
  { rank: 5, name: 'James Wilson', username: '@jamesw', solved: 149, rating: 1890, contests: 28 },
];

export default function AnalyticsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-muted-foreground mt-1">Track platform performance and user engagement.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-card border border-border/50 rounded-lg px-3 py-2">
            <Calendar className="w-4 h-4" />
            <span>Jan 1, 2024 - May 29, 2024</span>
          </div>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" />
            Export
          </Button>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div variants={itemVariants}>
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">User Growth</CardTitle>
              <Badge variant="outline" className="text-[10px]"><TrendingUp className="w-3 h-3 mr-1" /> +12.5%</Badge>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                    <XAxis dataKey="month" className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }}
                    />
                    <Line type="monotone" dataKey="users" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 3 }} name="Users" />
                    <Line type="monotone" dataKey="recruiters" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} name="Recruiters" />
                    <Legend />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Challenge Completion Rates</CardTitle>
              <Badge variant="outline" className="text-[10px]"><Code2 className="w-3 h-3 mr-1" /> By Category</Badge>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={completionData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                    <XAxis dataKey="category" className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }}
                    />
                    <Bar dataKey="completed" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Completed" />
                    <Bar dataKey="attempted" fill="hsl(var(--primary))" fillOpacity={0.2} radius={[4, 4, 0, 0]} name="Attempted" />
                    <Legend />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Language Popularity</CardTitle>
              <Badge variant="outline" className="text-[10px]">By Submissions</Badge>
            </CardHeader>
            <CardContent>
              <div className="h-[280px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={languageData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value">
                      {languageData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Contest Participation</CardTitle>
              <Badge variant="outline" className="text-[10px]"><Trophy className="w-3 h-3 mr-1" />Trend</Badge>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={contestData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                    <XAxis dataKey="contest" className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }}
                    />
                    <Bar dataKey="participants" fill="#a78bfa" radius={[4, 4, 0, 0]} name="Participants" />
                    <Bar dataKey="submissions" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Submissions" />
                    <Legend />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={itemVariants}>
        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold">Top Performing Users</CardTitle>
            <div className="flex items-center gap-2">
              <Select>
                <SelectTrigger className="w-32 h-8 text-xs">
                  <SelectValue placeholder="All Time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Download className="w-3 h-3 mr-1" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">Rank</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Problems Solved</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Contests</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topUsers.map((user) => (
                  <TableRow key={user.rank}>
                    <TableCell className="font-medium">#{user.rank}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar src="" alt={user.name} fallback={user.name.split(' ').map(n => n[0]).join('')} size="sm" />
                        <div>
                          <p className="text-sm font-medium">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.username}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{user.solved}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <span className="font-medium">{user.rating}</span>
                        <ArrowUpRight className="w-3 h-3 text-green-500" />
                      </div>
                    </TableCell>
                    <TableCell>{user.contests}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="text-xs">View Profile</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
