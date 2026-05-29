'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, List, XCircle, RotateCcw, Video, Phone, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar } from '@/components/ui/avatar';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { cn, formatDate } from '@/lib/utils';

const interviews = [
  { id: '1', title: 'Frontend Developer Interview', candidate: 'Alice Johnson', candidateAvatar: 'AJ', recruiter: 'Bob Smith', recruiterAvatar: 'BS', date: '2024-06-05T10:00:00Z', duration: 60, status: 'SCHEDULED', type: 'Technical' },
  { id: '2', title: 'Backend Engineer Interview', candidate: 'Carol White', candidateAvatar: 'CW', recruiter: 'Bob Smith', recruiterAvatar: 'BS', date: '2024-06-06T14:00:00Z', duration: 45, status: 'CONFIRMED', type: 'Technical' },
  { id: '3', title: 'System Design Round', candidate: 'David Brown', candidateAvatar: 'DB', recruiter: 'Eve Davis', recruiterAvatar: 'ED', date: '2024-06-07T16:00:00Z', duration: 90, status: 'SCHEDULED', type: 'System Design' },
  { id: '4', title: 'Behavioral Interview', candidate: 'Frank Miller', candidateAvatar: 'FM', recruiter: 'Eve Davis', recruiterAvatar: 'ED', date: '2024-06-03T11:00:00Z', duration: 30, status: 'COMPLETED', type: 'Behavioral' },
  { id: '5', title: 'Senior Dev Interview', candidate: 'Grace Lee', candidateAvatar: 'GL', recruiter: 'Bob Smith', recruiterAvatar: 'BS', date: '2024-05-30T15:00:00Z', duration: 60, status: 'CANCELLED', type: 'Technical' },
  { id: '6', title: 'Junior Frontend Interview', candidate: 'Henry Wilson', candidateAvatar: 'HW', recruiter: 'Eve Davis', recruiterAvatar: 'ED', date: '2024-06-08T09:00:00Z', duration: 45, status: 'SCHEDULED', type: 'Technical' },
];

export default function InterviewsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [rescheduleOpen, setRescheduleOpen] = useState<string | null>(null);

  const filtered = interviews.filter((i) => {
    const matchSearch = i.title.toLowerCase().includes(search.toLowerCase()) || i.candidate.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || i.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'SCHEDULED': return <Badge variant="warning" className="text-[10px]">Scheduled</Badge>;
      case 'CONFIRMED': return <Badge variant="success" className="text-[10px]">Confirmed</Badge>;
      case 'COMPLETED': return <Badge variant="secondary" className="text-[10px]">Completed</Badge>;
      case 'CANCELLED': return <Badge variant="destructive" className="text-[10px]">Cancelled</Badge>;
      default: return <Badge className="text-[10px]">{status}</Badge>;
    }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Interviews</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage all platform interviews.</p>
        </div>
        <div className="flex items-center gap-2 bg-card border border-border/50 rounded-lg p-1">
          <button
            onClick={() => setViewMode('list')}
            className={cn('p-2 rounded-md transition-colors', viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground')}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={cn('p-2 rounded-md transition-colors', viewMode === 'calendar' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground')}
          >
            <Calendar className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search interviews..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="SCHEDULED">Scheduled</SelectItem>
            <SelectItem value="CONFIRMED">Confirmed</SelectItem>
            <SelectItem value="COMPLETED">Completed</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      {viewMode === 'list' ? (
        <motion.div variants={itemVariants}>
          <Card className="border-border/50">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Interview</TableHead>
                    <TableHead>Candidate</TableHead>
                    <TableHead>Recruiter</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((interview) => (
                    <TableRow key={interview.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Video className="w-4 h-4 text-muted-foreground shrink-0" />
                          <div>
                            <p className="text-sm font-medium">{interview.title}</p>
                            <p className="text-xs text-muted-foreground">{interview.type}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar src="" alt={interview.candidate} fallback={interview.candidateAvatar} size="sm" />
                          <span className="text-sm">{interview.candidate}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar src="" alt={interview.recruiter} fallback={interview.recruiterAvatar} size="sm" />
                          <span className="text-sm">{interview.recruiter}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{formatDate(interview.date)}</span>
                      </TableCell>
                      <TableCell><span className="text-sm">{interview.duration} min</span></TableCell>
                      <TableCell>{getStatusBadge(interview.status)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          {interview.status !== 'CANCELLED' && interview.status !== 'COMPLETED' && (
                            <>
                              <Button variant="ghost" size="icon" className="h-8 w-8" title="Reschedule">
                                <RotateCcw className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" title="Cancel">
                                <XCircle className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                          {interview.status === 'COMPLETED' && (
                            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">View Feedback</Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((interview) => (
            <Card key={interview.id} className="border-border/50 hover:border-primary/50 transition-all">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className={cn('rounded-lg p-2', interview.status === 'COMPLETED' ? 'bg-green-500/10' : interview.status === 'CANCELLED' ? 'bg-red-500/10' : 'bg-yellow-500/10')}>
                      <Video className={cn('w-4 h-4', interview.status === 'COMPLETED' ? 'text-green-500' : interview.status === 'CANCELLED' ? 'text-red-500' : 'text-yellow-500')} />
                    </div>
                    <div>
                      <CardTitle className="text-sm font-medium">{interview.title}</CardTitle>
                      <p className="text-xs text-muted-foreground mt-0.5">{interview.type}</p>
                    </div>
                  </div>
                  {getStatusBadge(interview.status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Avatar src="" alt={interview.candidate} fallback={interview.candidateAvatar} size="sm" />
                  <span>{interview.candidate}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(interview.date)}
                  <span className="mx-1">·</span>
                  {interview.duration} min
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
