'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Trash2, MoreHorizontal, Shield, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar } from '@/components/ui/avatar';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { cn, formatDate } from '@/lib/utils';

const users = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'CANDIDATE', status: 'Active', createdAt: '2024-01-15', avatar: 'AJ', submissions: 47 },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'RECRUITER', status: 'Active', createdAt: '2024-02-20', avatar: 'BS', submissions: 0 },
  { id: '3', name: 'Carol White', email: 'carol@example.com', role: 'CANDIDATE', status: 'Inactive', createdAt: '2024-03-10', avatar: 'CW', submissions: 23 },
  { id: '4', name: 'David Brown', email: 'david@example.com', role: 'ADMIN', status: 'Active', createdAt: '2024-01-05', avatar: 'DB', submissions: 156 },
  { id: '5', name: 'Eve Davis', email: 'eve@example.com', role: 'CANDIDATE', status: 'Active', createdAt: '2024-04-18', avatar: 'ED', submissions: 89 },
  { id: '6', name: 'Frank Miller', email: 'frank@example.com', role: 'RECRUITER', status: 'Inactive', createdAt: '2024-03-22', avatar: 'FM', submissions: 0 },
  { id: '7', name: 'Grace Lee', email: 'grace@example.com', role: 'CANDIDATE', status: 'Active', createdAt: '2024-05-01', avatar: 'GL', submissions: 12 },
  { id: '8', name: 'Henry Wilson', email: 'henry@example.com', role: 'CANDIDATE', status: 'Active', createdAt: '2024-04-30', avatar: 'HW', submissions: 34 },
];

export default function UsersPage() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteDialog, setDeleteDialog] = useState<string | null>(null);

  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    const matchStatus = statusFilter === 'all' || u.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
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
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="text-muted-foreground mt-1">Manage platform users, roles, and permissions.</p>
      </motion.div>

      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search by name or email..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="w-32"><SelectValue placeholder="Role" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="CANDIDATE">Candidate</SelectItem>
            <SelectItem value="RECRUITER">Recruiter</SelectItem>
            <SelectItem value="ADMIN">Admin</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-32"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-border/50">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Submissions</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar src="" alt={user.name} fallback={user.avatar} size="sm" />
                        <div>
                          <p className="text-sm font-medium">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.role === 'ADMIN' ? 'default' : user.role === 'RECRUITER' ? 'secondary' : 'outline'} className="text-[10px]">
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <span className={cn('w-2 h-2 rounded-full', user.status === 'Active' ? 'bg-green-500' : 'bg-red-500')} />
                        <span className="text-sm">{user.status}</span>
                      </div>
                    </TableCell>
                    <TableCell><span className="text-sm">{user.submissions}</span></TableCell>
                    <TableCell><span className="text-sm text-muted-foreground">{formatDate(user.createdAt)}</span></TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Select defaultValue={user.role}>
                          <SelectTrigger className="h-8 w-auto text-xs px-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="CANDIDATE">Candidate</SelectItem>
                            <SelectItem value="RECRUITER">Recruiter</SelectItem>
                            <SelectItem value="ADMIN">Admin</SelectItem>
                          </SelectContent>
                        </Select>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="text-green-500">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              {user.status === 'Active' ? 'Deactivate' : 'Activate'}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive" onClick={() => setDeleteDialog(user.id)}>
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete User
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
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
        <p className="text-sm text-muted-foreground">Showing {filtered.length} users</p>
      </motion.div>

      <Dialog open={!!deleteDialog} onOpenChange={(o) => { if (!o) setDeleteDialog(null); }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete User</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this user? This action cannot be undone. All user data including submissions and progress will be permanently removed.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-destructive/5 border border-destructive/10">
            <XCircle className="w-8 h-8 text-destructive shrink-0" />
            <div>
              <p className="text-sm font-medium">This will permanently delete:</p>
              <ul className="text-xs text-muted-foreground mt-1 list-disc list-inside">
                <li>User profile and account</li>
                <li>All code submissions</li>
                <li>Contest participation history</li>
                <li>Assessment results</li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialog(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => setDeleteDialog(null)}>Delete User</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
