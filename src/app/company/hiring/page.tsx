'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Briefcase, MapPin, Clock, Users, Edit3, Trash2, Eye, ChevronDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { cn, formatDate } from '@/lib/utils';

const jobListings = [
  { id: '1', title: 'Senior Frontend Developer', department: 'Engineering', location: 'Remote', type: 'Full-time', experience: 'Senior', status: 'Active', candidates: 45, created: '2024-05-20' },
  { id: '2', title: 'Backend Engineer', department: 'Engineering', location: 'New York, NY', type: 'Full-time', experience: 'Mid-Level', status: 'Active', candidates: 32, created: '2024-05-18' },
  { id: '3', title: 'DevOps Engineer', department: 'Infrastructure', location: 'San Francisco, CA', type: 'Full-time', experience: 'Senior', status: 'Paused', candidates: 18, created: '2024-05-15' },
  { id: '4', title: 'Junior React Developer', department: 'Engineering', location: 'Remote', type: 'Contract', experience: 'Junior', status: 'Draft', candidates: 0, created: '2024-05-12' },
  { id: '5', title: 'Data Scientist', department: 'Data', location: 'Austin, TX', type: 'Full-time', experience: 'Mid-Level', status: 'Active', candidates: 28, created: '2024-05-10' },
];

const candidateMatches: Record<string, { name: string; email: string; score: number; status: string }[]> = {
  '1': [
    { name: 'Alice Johnson', email: 'alice@example.com', score: 92, status: 'Interview' },
    { name: 'Bob Smith', email: 'bob@example.com', score: 88, status: 'Reviewed' },
    { name: 'Carol White', email: 'carol@example.com', score: 85, status: 'Shortlisted' },
  ],
  '2': [
    { name: 'David Brown', email: 'david@example.com', score: 90, status: 'Interview' },
    { name: 'Eve Davis', email: 'eve@example.com', score: 78, status: 'New' },
  ],
};

export default function HiringPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [createOpen, setCreateOpen] = useState(false);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('listings');

  const filtered = jobListings.filter((j) => {
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || j.status === statusFilter;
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

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Hiring</h1>
          <p className="text-muted-foreground mt-1">Manage job listings and candidate matches.</p>
        </div>
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-1" /> Post New Job</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Post a New Job</DialogTitle>
              <DialogDescription>Create a new job listing to attract candidates.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-sm font-medium mb-1.5 block">Job Title</label>
                  <Input placeholder="e.g. Senior Frontend Developer" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Department</label>
                  <Input placeholder="e.g. Engineering" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Location</label>
                  <Input placeholder="e.g. Remote" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Type</label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-time">Full-time</SelectItem>
                      <SelectItem value="part-time">Part-time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="internship">Internship</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Experience</label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select level" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="junior">Junior</SelectItem>
                      <SelectItem value="mid">Mid-Level</SelectItem>
                      <SelectItem value="senior">Senior</SelectItem>
                      <SelectItem value="lead">Lead</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Salary Range</label>
                  <Input placeholder="e.g. $100k-$150k" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Description</label>
                <Textarea rows={4} placeholder="Describe the role, responsibilities, and qualifications..." />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Requirements</label>
                <Textarea rows={3} placeholder="List the key requirements for this role..." />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Skills</label>
                <Input placeholder="e.g. React, TypeScript, Node.js" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button>Post Job</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="listings">Job Listings</TabsTrigger>
            <TabsTrigger value="candidates">Candidate Matches</TabsTrigger>
          </TabsList>
          <TabsContent value="listings" className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px] max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search jobs..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32"><SelectValue placeholder="Status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Paused">Paused</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card className="border-border/50">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Job Title</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Candidates</TableHead>
                      <TableHead>Posted</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((job) => (
                      <TableRow key={job.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-muted-foreground shrink-0" />
                            <span className="font-medium text-sm">{job.title}</span>
                          </div>
                        </TableCell>
                        <TableCell><span className="text-sm text-muted-foreground">{job.department}</span></TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5 text-sm">
                            <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                            {job.location}
                          </div>
                        </TableCell>
                        <TableCell><Badge variant="outline" className="text-[10px]">{job.type}</Badge></TableCell>
                        <TableCell>
                          <Badge variant={job.status === 'Active' ? 'success' : job.status === 'Paused' ? 'warning' : 'secondary'} className="text-[10px]">
                            {job.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5 text-sm">
                            <Users className="w-3.5 h-3.5 text-muted-foreground" />
                            {job.candidates}
                          </div>
                        </TableCell>
                        <TableCell><span className="text-sm text-muted-foreground">{job.created}</span></TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}>
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8"><Edit3 className="w-4 h-4" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="w-4 h-4" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {expandedJob && candidateMatches[expandedJob] && (
              <Card className="border-border/50 border-t-2 border-t-primary">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold">
                    Candidate Matches - {jobListings.find(j => j.id === expandedJob)?.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Match Score</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {candidateMatches[expandedJob].map((candidate, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-medium text-sm">{candidate.name}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{candidate.email}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 w-20 rounded-full bg-muted overflow-hidden">
                                <div className={cn('h-full rounded-full', candidate.score >= 90 ? 'bg-green-500' : candidate.score >= 80 ? 'bg-yellow-500' : 'bg-blue-500')} style={{ width: `${candidate.score}%` }} />
                              </div>
                              <span className="text-xs font-medium">{candidate.score}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={candidate.status === 'Interview' ? 'warning' : candidate.status === 'Shortlisted' ? 'success' : candidate.status === 'Reviewed' ? 'secondary' : 'outline'} className="text-[10px]">
                              {candidate.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm" className="text-xs">View Profile</Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}
          </TabsContent>
          <TabsContent value="candidates">
            <Card className="border-border/50">
              <CardContent className="p-8 text-center text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="font-medium">Candidate Matches</p>
                <p className="text-sm mt-1">Expand a job listing to view its candidate matches.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  );
}
