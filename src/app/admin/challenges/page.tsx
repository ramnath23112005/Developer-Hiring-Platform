'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit3, Trash2, Filter, Code2, MoreHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { cn, getDifficultyColor, formatDate } from '@/lib/utils';

const challenges = [
  { id: '1', title: 'Two Sum', difficulty: 'EASY', category: 'Algorithms', status: 'Published', submissions: 2847, acceptance: 78, createdAt: '2024-05-20' },
  { id: '2', title: 'Reverse Linked List', difficulty: 'MEDIUM', category: 'Data Structures', status: 'Published', submissions: 1942, acceptance: 65, createdAt: '2024-05-18' },
  { id: '3', title: 'LRU Cache', difficulty: 'HARD', category: 'System Design', status: 'Published', submissions: 1234, acceptance: 42, createdAt: '2024-05-15' },
  { id: '4', title: 'Binary Search Tree', difficulty: 'MEDIUM', category: 'Data Structures', status: 'Draft', submissions: 0, acceptance: 0, createdAt: '2024-05-12' },
  { id: '5', title: 'Dynamic Programming Basics', difficulty: 'EXPERT', category: 'Algorithms', status: 'Published', submissions: 856, acceptance: 28, createdAt: '2024-05-10' },
  { id: '6', title: 'Graph Traversal', difficulty: 'HARD', category: 'Algorithms', status: 'Draft', submissions: 0, acceptance: 0, createdAt: '2024-05-08' },
  { id: '7', title: 'String Manipulation', difficulty: 'EASY', category: 'Strings', status: 'Published', submissions: 3210, acceptance: 82, createdAt: '2024-05-05' },
  { id: '8', title: 'Merge Sort Implementation', difficulty: 'MEDIUM', category: 'Algorithms', status: 'Archived', submissions: 567, acceptance: 55, createdAt: '2024-05-01' },
];

const ITEMS_PER_PAGE = 5;

export default function ChallengesPage() {
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);

  const filtered = challenges.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchDifficulty = difficultyFilter === 'all' || c.difficulty === difficultyFilter;
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchDifficulty && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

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
          <h1 className="text-2xl font-bold">Challenges</h1>
          <p className="text-muted-foreground mt-1">Manage coding challenges across the platform.</p>
        </div>
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-1" /> Create Challenge</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle>Create New Challenge</DialogTitle>
              <DialogDescription>Fill in the details for the new coding challenge.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Title</label>
                <Input placeholder="Enter challenge title" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Difficulty</label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select difficulty" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="EASY">Easy</SelectItem>
                      <SelectItem value="MEDIUM">Medium</SelectItem>
                      <SelectItem value="HARD">Hard</SelectItem>
                      <SelectItem value="EXPERT">Expert</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Category</label>
                  <Input placeholder="e.g. Algorithms" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Description</label>
                <Textarea rows={5} placeholder="Describe the challenge..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Time Limit (ms)</label>
                  <Input type="number" defaultValue="1000" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Points</label>
                  <Input type="number" defaultValue="100" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button>Create Challenge</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </motion.div>

      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search challenges..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="pl-9" />
        </div>
        <Select value={difficultyFilter} onValueChange={(v) => { setDifficultyFilter(v); setPage(1); }}>
          <SelectTrigger className="w-32"><SelectValue placeholder="Difficulty" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Difficulties</SelectItem>
            <SelectItem value="EASY">Easy</SelectItem>
            <SelectItem value="MEDIUM">Medium</SelectItem>
            <SelectItem value="HARD">Hard</SelectItem>
            <SelectItem value="EXPERT">Expert</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
          <SelectTrigger className="w-32"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Published">Published</SelectItem>
            <SelectItem value="Draft">Draft</SelectItem>
            <SelectItem value="Archived">Archived</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="ghost" size="sm"><Filter className="w-4 h-4 mr-1" /> More Filters</Button>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-border/50">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Difficulty</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Submissions</TableHead>
                  <TableHead>Acceptance</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginated.map((challenge) => (
                  <TableRow key={challenge.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-muted-foreground shrink-0" />
                        <span className="font-medium text-sm">{challenge.title}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={cn('text-[10px]', getDifficultyColor(challenge.difficulty))}>{challenge.difficulty}</Badge>
                    </TableCell>
                    <TableCell><span className="text-sm text-muted-foreground">{challenge.category}</span></TableCell>
                    <TableCell>
                      <Badge variant={challenge.status === 'Published' ? 'success' : challenge.status === 'Draft' ? 'warning' : 'secondary'} className="text-[10px]">
                        {challenge.status}
                      </Badge>
                    </TableCell>
                    <TableCell><span className="text-sm">{challenge.submissions.toLocaleString()}</span></TableCell>
                    <TableCell>
                      <span className={cn('text-sm font-medium', challenge.acceptance >= 60 ? 'text-green-500' : challenge.acceptance >= 40 ? 'text-yellow-500' : 'text-red-500')}>
                        {challenge.acceptance}%
                      </span>
                    </TableCell>
                    <TableCell><span className="text-sm text-muted-foreground">{challenge.createdAt}</span></TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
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
      </motion.div>

      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {(page - 1) * ITEMS_PER_PAGE + 1}-{Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length} challenges
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          {Array.from({ length: totalPages }, (_, i) => (
            <Button key={i} variant={page === i + 1 ? 'default' : 'outline'} size="sm" className="w-8" onClick={() => setPage(i + 1)}>
              {i + 1}
            </Button>
          ))}
          <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
