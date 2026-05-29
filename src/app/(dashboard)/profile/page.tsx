'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin, Building2, Link2, Github, Linkedin, Twitter,
  Calendar, Code2, Trophy, BarChart3, Award, CheckCircle,
  Edit3, Settings, Star, BookOpen, Users, ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const profileData = {
  name: 'Alex Chen',
  username: 'alex_chen',
  email: 'alex@example.com',
  role: 'CANDIDATE' as const,
  avatarUrl: null,
  title: 'Full-Stack Developer',
  company: 'TechCorp',
  location: 'San Francisco, CA',
  bio: 'Passionate full-stack developer with 5+ years of experience. Love solving algorithmic challenges and participating in coding contests. Currently exploring systems design and distributed systems.',
  githubUrl: 'https://github.com/alexchen',
  linkedinUrl: 'https://linkedin.com/in/alexchen',
  website: 'https://alexchen.dev',
  skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Go', 'Docker', 'PostgreSQL', 'GraphQL', 'AWS'],
  stats: { rating: 1842, rank: '#2,431', solved: 47, submissions: 238, contests: 18, streak: 7 },
};

const submissionHistory = [
  { month: 'Jan', solved: 8, attempted: 12 },
  { month: 'Feb', solved: 12, attempted: 16 },
  { month: 'Mar', solved: 10, attempted: 14 },
  { month: 'Apr', solved: 15, attempted: 18 },
  { month: 'May', solved: 20, attempted: 24 },
  { month: 'Jun', solved: 14, attempted: 17 },
];

const certificates = [
  { id: '1', title: 'Python Advanced', issuer: 'CodeHire', date: 'May 2024', badge: '🥇' },
  { id: '2', title: 'Data Structures Mastery', issuer: 'CodeHire', date: 'Mar 2024', badge: '🥇' },
  { id: '3', title: 'Algorithms Champion', issuer: 'CodeHire', date: 'Jan 2024', badge: '🥈' },
];

const activityData = Array.from({ length: 52 }, (_, i) => ({
  week: i,
  days: Array.from({ length: 7 }, () => Math.floor(Math.random() * 5)),
}));

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('overview');

  const statCards = [
    { icon: Code2, label: 'Problems Solved', value: profileData.stats.solved, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { icon: BarChart3, label: 'Contest Rating', value: profileData.stats.rating, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { icon: Trophy, label: 'Contests', value: profileData.stats.contests, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    { icon: Award, label: 'Best Rank', value: profileData.stats.rank, color: 'text-green-500', bg: 'bg-green-500/10' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <Card className="border-border/50 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary/20 via-primary/10 to-purple-500/20" />
        <CardContent className="relative px-6 pb-6">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end -mt-16">
            <div className="ring-4 ring-background rounded-full">
              <Avatar size="xl" fallback={profileData.name} className="ring-2 ring-primary/20" />
            </div>
            <div className="flex-1 pt-4 sm:pt-0">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-bold">{profileData.name}</h1>
                    <Badge variant="secondary" className="text-[10px] uppercase">{profileData.role}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">@{profileData.username}</p>
                  <p className="text-sm text-muted-foreground mt-1">{profileData.title}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" className="gap-1">
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit Profile
                  </Button>
                  <Button size="sm" variant="ghost" className="h-8 w-8">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-muted-foreground">
                {profileData.location && (
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{profileData.location}</span>
                )}
                {profileData.company && (
                  <span className="flex items-center gap-1"><Building2 className="h-3.5 w-3.5" />{profileData.company}</span>
                )}
                {profileData.website && (
                  <a href={profileData.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-foreground transition-colors">
                    <Link2 className="h-3.5 w-3.5" />{profileData.website.replace('https://', '')}
                  </a>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  Joined Jan 2024
                </span>
              </div>
              <div className="flex items-center gap-3 mt-3">
                <a href={profileData.githubUrl} target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors">
                  <Github className="h-4 w-4" />
                </a>
                <a href={profileData.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors">
                  <Linkedin className="h-4 w-4" />
                </a>
                <a href="#" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors">
                  <Twitter className="h-4 w-4" />
                </a>
              </div>
              {profileData.bio && (
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-2xl">{profileData.bio}</p>
              )}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {profileData.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="border-border/50">
            <CardContent className="flex items-start justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold">{stat.value}</p>
              </div>
              <div className={cn('rounded-lg p-3', stat.bg)}>
                <stat.icon className={cn('h-5 w-5', stat.color)} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="submissions">Submissions</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 space-y-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Submission History</CardTitle>
              <CardDescription>Monthly solved vs attempted challenges</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={submissionHistory}>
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
                    <Bar dataKey="solved" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="attempted" fill="hsl(var(--primary)/0.3)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="submissions" className="mt-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Recent Submissions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { challenge: 'Two Sum', status: 'ACCEPTED', language: 'Python', time: '2 hours ago' },
                  { challenge: 'Reverse Linked List', status: 'WRONG_ANSWER', language: 'JavaScript', time: '5 hours ago' },
                  { challenge: 'Binary Search', status: 'ACCEPTED', language: 'Go', time: '1 day ago' },
                  { challenge: 'LRU Cache', status: 'ACCEPTED', language: 'Rust', time: '2 days ago' },
                  { challenge: 'Merge K Sorted Lists', status: 'ACCEPTED', language: 'Python', time: '3 days ago' },
                ].map((sub, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-accent/50">
                    <div className={cn(
                      'flex h-8 w-8 items-center justify-center rounded-lg',
                      sub.status === 'ACCEPTED' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500',
                    )}>
                      {sub.status === 'ACCEPTED' ? <CheckCircle className="h-4 w-4" /> : <Code2 className="h-4 w-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{sub.challenge}</p>
                      <p className="text-xs text-muted-foreground">{sub.language} · {sub.time}</p>
                    </div>
                    <Badge variant={sub.status === 'ACCEPTED' ? 'success' : 'destructive'} className="text-[10px]">
                      {sub.status === 'ACCEPTED' ? 'Solved' : 'Failed'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="certificates" className="mt-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Certificates & Achievements</CardTitle>
              <CardDescription>Earned through challenges and contests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {certificates.map((cert) => (
                  <Card key={cert.id} className="border-border/50 bg-gradient-to-br from-primary/5 to-background">
                    <CardContent className="p-5 text-center">
                      <div className="text-4xl mb-3">{cert.badge}</div>
                      <h3 className="font-semibold">{cert.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{cert.issuer} · {cert.date}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="mt-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Activity Calendar</CardTitle>
              <CardDescription>Your coding activity over the past year</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="flex gap-1 min-w-[720px]">
                  {activityData.map((week) => (
                    <div key={week.week} className="flex flex-col gap-1">
                      {week.days.map((count, dayIdx) => (
                        <div
                          key={dayIdx}
                          className={cn(
                            'h-3 w-3 rounded-sm transition-colors',
                            count === 0 && 'bg-muted/30',
                            count === 1 && 'bg-primary/20',
                            count === 2 && 'bg-primary/40',
                            count === 3 && 'bg-primary/60',
                            count >= 4 && 'bg-primary',
                          )}
                          title={`${count} submissions`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-end gap-1 mt-3 text-xs text-muted-foreground">
                <span>Less</span>
                <div className="h-3 w-3 rounded-sm bg-muted/30" />
                <div className="h-3 w-3 rounded-sm bg-primary/20" />
                <div className="h-3 w-3 rounded-sm bg-primary/40" />
                <div className="h-3 w-3 rounded-sm bg-primary/60" />
                <div className="h-3 w-3 rounded-sm bg-primary" />
                <span>More</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
