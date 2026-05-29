'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Calendar, Clock, Video, XCircle, RotateCcw, MessageSquare, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar } from '@/components/ui/avatar';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { cn, formatDate } from '@/lib/utils';

const interviews = [
  { id: '1', title: 'Frontend Developer Interview', candidate: 'Alice Johnson', candidateAvatar: 'AJ', date: '2024-06-05T10:00:00Z', duration: 60, status: 'SCHEDULED', type: 'Technical', feedback: null, rating: null },
  { id: '2', title: 'Backend Engineer Interview', candidate: 'Carol White', candidateAvatar: 'CW', date: '2024-06-06T14:00:00Z', duration: 45, status: 'CONFIRMED', type: 'Technical', feedback: null, rating: null },
  { id: '3', title: 'Full Stack Interview', candidate: 'David Brown', candidateAvatar: 'DB', date: '2024-06-07T16:00:00Z', duration: 90, status: 'SCHEDULED', type: 'System Design', feedback: null, rating: null },
  { id: '4', title: 'Junior Dev Interview', candidate: 'Grace Lee', candidateAvatar: 'GL', date: '2024-06-03T11:00:00Z', duration: 30, status: 'COMPLETED', type: 'Behavioral', feedback: 'Strong communication skills, good cultural fit.', rating: 4 },
  { id: '5', title: 'Senior Developer Interview', candidate: 'Frank Miller', candidateAvatar: 'FM', date: '2024-05-30T15:00:00Z', duration: 60, status: 'CANCELLED', type: 'Technical', feedback: null, rating: null },
  { id: '6', title: 'Data Science Interview', candidate: 'Eve Davis', candidateAvatar: 'ED', date: '2024-06-08T09:00:00Z', duration: 45, status: 'CONFIRMED', type: 'Technical', feedback: null, rating: null },
];

const candidates = ['Alice Johnson', 'Bob Smith', 'Carol White', 'David Brown', 'Eve Davis', 'Frank Miller', 'Grace Lee', 'Henry Wilson'];

export default function CompanyInterviewsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState<string | null>(null);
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
          <p className="text-muted-foreground mt-1">Schedule and manage candidate interviews.</p>
        </div>
        <Dialog open={scheduleOpen} onOpenChange={setScheduleOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-1" /> Schedule Interview</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle>Schedule New Interview</DialogTitle>
              <DialogDescription>Set up an interview with a candidate.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Title</label>
                <Input placeholder="e.g. Frontend Developer Interview" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Candidate</label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select a candidate" /></SelectTrigger>
                  <SelectContent>
                    {candidates.map((name) => (
                      <SelectItem key={name} value={name}>{name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Date & Time</label>
                  <Input type="datetime-local" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Duration (minutes)</label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select duration" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="45">45 minutes</SelectItem>
                      <SelectItem value="60">60 minutes</SelectItem>
                      <SelectItem value="90">90 minutes</SelectItem>
                      <SelectItem value="120">120 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Interview Type</label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technical">Technical</SelectItem>
                    <SelectItem value="system-design">System Design</SelectItem>
                    <SelectItem value="behavioral">Behavioral</SelectItem>
                    <SelectItem value="coding">Coding</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Notes / Description</label>
                <Textarea rows={3} placeholder="Add any notes for the interviewer..." />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Meeting Link (optional)</label>
                <Input placeholder="https://meet.google.com/..." />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setScheduleOpen(false)}>Cancel</Button>
              <Button>Schedule Interview</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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

      <motion.div variants={itemVariants}>
        <Card className="border-border/50">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Interview</TableHead>
                  <TableHead>Candidate</TableHead>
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
                      <div className="flex items-center gap-1.5 text-sm">
                        <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                        {formatDate(interview.date)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-sm">
                        <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                        {interview.duration} min
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(interview.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {interview.status === 'COMPLETED' ? (
                          <Button variant="ghost" size="sm" className="text-xs" onClick={() => setFeedbackOpen(interview.id)}>
                            <MessageSquare className="w-3.5 h-3.5 mr-1" />
                            Feedback
                          </Button>
                        ) : interview.status !== 'CANCELLED' ? (
                          <>
                            <Button variant="ghost" size="icon" className="h-8 w-8" title="Reschedule" onClick={() => setRescheduleOpen(interview.id)}>
                              <RotateCcw className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" title="Cancel">
                              <XCircle className="w-4 h-4" />
                            </Button>
                          </>
                        ) : null}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>

      <Dialog open={!!feedbackOpen} onOpenChange={(o) => { if (!o) setFeedbackOpen(null); }}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Interview Feedback</DialogTitle>
            <DialogDescription>Provide feedback for the completed interview.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Overall Rating</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} className="p-1 hover:text-yellow-500 transition-colors text-muted-foreground">
                    <Star className="w-6 h-6" />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Technical Skills</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} className="p-1 hover:text-yellow-500 transition-colors text-muted-foreground">
                    <Star className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Communication</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} className="p-1 hover:text-yellow-500 transition-colors text-muted-foreground">
                    <Star className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Detailed Feedback</label>
              <Textarea rows={4} placeholder="Share your thoughts on the candidate's performance..." />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Decision</label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select decision" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="advance">Advance to Next Round</SelectItem>
                  <SelectItem value="hold">Hold for Review</SelectItem>
                  <SelectItem value="reject">Not a Fit</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFeedbackOpen(null)}>Cancel</Button>
            <Button onClick={() => setFeedbackOpen(null)}>Submit Feedback</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!rescheduleOpen} onOpenChange={(o) => { if (!o) setRescheduleOpen(null); }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reschedule Interview</DialogTitle>
            <DialogDescription>Select a new date and time for the interview.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">New Date & Time</label>
              <Input type="datetime-local" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Reason for Rescheduling</label>
              <Textarea rows={2} placeholder="Optional: provide a reason..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRescheduleOpen(null)}>Cancel</Button>
            <Button onClick={() => setRescheduleOpen(null)}>Confirm Reschedule</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
