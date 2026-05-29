'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Eye, Star, X, Check, Download, ChevronDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { cn, formatDate } from '@/lib/utils';

const candidates = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', skills: ['React', 'TypeScript', 'Node.js'], score: 92, assessments: 5, status: 'Interview', experience: '5 years', avatar: 'AJ' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', skills: ['Python', 'Django', 'PostgreSQL'], score: 88, assessments: 4, status: 'Shortlisted', experience: '4 years', avatar: 'BS' },
  { id: '3', name: 'Carol White', email: 'carol@example.com', skills: ['Java', 'Spring', 'AWS'], score: 85, assessments: 6, status: 'Reviewed', experience: '6 years', avatar: 'CW' },
  { id: '4', name: 'David Brown', email: 'david@example.com', skills: ['Go', 'Kubernetes', 'Docker'], score: 78, assessments: 3, status: 'New', experience: '3 years', avatar: 'DB' },
  { id: '5', name: 'Eve Davis', email: 'eve@example.com', skills: ['React', 'GraphQL', 'MongoDB'], score: 91, assessments: 5, status: 'Interview', experience: '4 years', avatar: 'ED' },
  { id: '6', name: 'Frank Miller', email: 'frank@example.com', skills: ['Python', 'TensorFlow', 'PyTorch'], score: 95, assessments: 7, status: 'Shortlisted', experience: '7 years', avatar: 'FM' },
  { id: '7', name: 'Grace Lee', email: 'grace@example.com', skills: ['JavaScript', 'Vue.js', 'CSS'], score: 72, assessments: 2, status: 'Rejected', experience: '2 years', avatar: 'GL' },
  { id: '8', name: 'Henry Wilson', email: 'henry@example.com', skills: ['Rust', 'Systems Programming', 'Linux'], score: 82, assessments: 4, status: 'Reviewed', experience: '5 years', avatar: 'HW' },
];

export default function CandidatesPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [skillFilter, setSkillFilter] = useState('all');
  const [selectedCandidate, setSelectedCandidate] = useState<typeof candidates[0] | null>(null);

  const allSkills = Array.from(new Set(candidates.flatMap(c => c.skills)));

  const filtered = candidates.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchSkill = skillFilter === 'all' || c.skills.some(s => s.toLowerCase() === skillFilter.toLowerCase());
    return matchSearch && matchStatus && matchSkill;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-500';
    if (score >= 80) return 'text-yellow-500';
    if (score >= 70) return 'text-orange-500';
    return 'text-red-500';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Interview': return <Badge variant="warning" className="text-[10px]">Interview</Badge>;
      case 'Shortlisted': return <Badge variant="success" className="text-[10px]">Shortlisted</Badge>;
      case 'Reviewed': return <Badge variant="secondary" className="text-[10px]">Reviewed</Badge>;
      case 'Rejected': return <Badge variant="destructive" className="text-[10px]">Rejected</Badge>;
      default: return <Badge variant="outline" className="text-[10px]">New</Badge>;
    }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Candidates</h1>
          <p className="text-muted-foreground mt-1">Review and manage job applicants.</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-1" />
          Export List
        </Button>
      </motion.div>

      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search candidates..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-32"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="New">New</SelectItem>
            <SelectItem value="Reviewed">Reviewed</SelectItem>
            <SelectItem value="Shortlisted">Shortlisted</SelectItem>
            <SelectItem value="Interview">Interview</SelectItem>
            <SelectItem value="Rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
        <Select value={skillFilter} onValueChange={setSkillFilter}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Skill" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Skills</SelectItem>
            {allSkills.map(skill => (
              <SelectItem key={skill} value={skill}>{skill}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-border/50">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Candidate</TableHead>
                  <TableHead>Skills</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Assessments</TableHead>
                  <TableHead>Experience</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((candidate) => (
                  <TableRow key={candidate.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar src="" alt={candidate.name} fallback={candidate.avatar} size="sm" />
                        <div>
                          <p className="text-sm font-medium">{candidate.name}</p>
                          <p className="text-xs text-muted-foreground">{candidate.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1 max-w-[200px]">
                        {candidate.skills.slice(0, 3).map((skill) => (
                          <Badge key={skill} variant="outline" className="text-[10px]">{skill}</Badge>
                        ))}
                        {candidate.skills.length > 3 && (
                          <Badge variant="outline" className="text-[10px]">+{candidate.skills.length - 3}</Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={cn('text-sm font-bold', getScoreColor(candidate.score))}>{candidate.score}%</span>
                        <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden hidden sm:block">
                          <div className={cn('h-full rounded-full', candidate.score >= 90 ? 'bg-green-500' : candidate.score >= 80 ? 'bg-yellow-500' : candidate.score >= 70 ? 'bg-orange-500' : 'bg-red-500')} style={{ width: `${candidate.score}%` }} />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell><span className="text-sm">{candidate.assessments}</span></TableCell>
                    <TableCell><span className="text-sm text-muted-foreground">{candidate.experience}</span></TableCell>
                    <TableCell>{getStatusBadge(candidate.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setSelectedCandidate(candidate)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-green-500">
                          <Check className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Showing {filtered.length} candidates</p>
      </motion.div>

      <Dialog open={!!selectedCandidate} onOpenChange={(o) => { if (!o) setSelectedCandidate(null); }}>
        <DialogContent className="sm:max-w-xl">
          {selectedCandidate && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <Avatar src="" alt={selectedCandidate.name} fallback={selectedCandidate.avatar} size="md" />
                  <div>
                    <p>{selectedCandidate.name}</p>
                    <p className="text-sm font-normal text-muted-foreground">{selectedCandidate.email}</p>
                  </div>
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-3 rounded-lg bg-muted/50 text-center">
                    <p className={cn('text-xl font-bold', getScoreColor(selectedCandidate.score))}>{selectedCandidate.score}%</p>
                    <p className="text-xs text-muted-foreground mt-1">Match Score</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50 text-center">
                    <p className="text-xl font-bold">{selectedCandidate.assessments}</p>
                    <p className="text-xs text-muted-foreground mt-1">Assessments</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50 text-center">
                    <p className="text-xl font-bold">{selectedCandidate.experience}</p>
                    <p className="text-xs text-muted-foreground mt-1">Experience</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Skills</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCandidate.skills.map((skill) => (
                      <Badge key={skill} variant="outline">{skill}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Assessment Scores</p>
                  <div className="space-y-2">
                    {['Algorithms', 'Data Structures', 'System Design', 'Problem Solving'].map((subject) => {
                      const score = Math.floor(Math.random() * 40) + 60;
                      return (
                        <div key={subject} className="flex items-center gap-3">
                          <span className="text-xs text-muted-foreground w-28">{subject}</span>
                          <Progress value={score} className="h-1.5 flex-1" />
                          <span className="text-xs font-medium w-8 text-right">{score}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Status:</span>
                  {getStatusBadge(selectedCandidate.status)}
                </div>
              </div>
              <DialogFooter className="gap-2">
                <Button variant="outline" className="text-green-500 border-green-500/20 hover:bg-green-500/10">
                  <Check className="w-4 h-4 mr-1" /> Shortlist
                </Button>
                <Button variant="outline" className="text-destructive border-destructive/20 hover:bg-destructive/10">
                  <X className="w-4 h-4 mr-1" /> Reject
                </Button>
                <Button>
                  <Star className="w-4 h-4 mr-1" /> Schedule Interview
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
