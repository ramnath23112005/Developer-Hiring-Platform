'use client';
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, SlidersHorizontal, Code2 } from 'lucide-react';
import ChallengeCard from '@/components/challenges/challenge-card';
import ChallengeFilters from '@/components/challenges/challenge-filters';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import type { Challenge, ChallengeDifficulty } from '@/types';

const mockChallenges: Challenge[] = [
  { id: '1', title: 'Two Sum', slug: 'two-sum', description: 'Find two numbers that add up to target', difficulty: 'EASY', category: 'Arrays', tags: ['Array', 'Hash Table'], points: 100, timeLimit: 10000, memoryLimit: 256, isPublished: true, boilerplateCode: null, solutionCode: null, solutionLanguage: null, totalSubmissions: 15420, acceptedSubmissions: 8230, createdById: '1', createdAt: '2024-01-15', updatedAt: '2024-06-01' },
  { id: '2', title: 'Reverse Linked List', slug: 'reverse-linked-list', description: 'Reverse a singly linked list', difficulty: 'EASY', category: 'Linked Lists', tags: ['Linked List', 'Recursion'], points: 150, timeLimit: 10000, memoryLimit: 256, isPublished: true, boilerplateCode: null, solutionCode: null, solutionLanguage: null, totalSubmissions: 12300, acceptedSubmissions: 5600, createdById: '1', createdAt: '2024-01-20', updatedAt: '2024-06-01' },
  { id: '3', title: 'Longest Substring Without Repeating Characters', slug: 'longest-substring', description: 'Find the length of the longest substring without repeating characters', difficulty: 'MEDIUM', category: 'Strings', tags: ['String', 'Sliding Window', 'Hash Table'], points: 300, timeLimit: 10000, memoryLimit: 256, isPublished: true, boilerplateCode: null, solutionCode: null, solutionLanguage: null, totalSubmissions: 9800, acceptedSubmissions: 3800, createdById: '1', createdAt: '2024-02-01', updatedAt: '2024-06-01' },
  { id: '4', title: 'LRU Cache', slug: 'lru-cache', description: 'Design and implement an LRU cache', difficulty: 'MEDIUM', category: 'Design', tags: ['Design', 'Hash Table', 'Linked List'], points: 400, timeLimit: 10000, memoryLimit: 256, isPublished: true, boilerplateCode: null, solutionCode: null, solutionLanguage: null, totalSubmissions: 7600, acceptedSubmissions: 2400, createdById: '1', createdAt: '2024-02-15', updatedAt: '2024-06-01' },
  { id: '5', title: 'Merge K Sorted Lists', slug: 'merge-k-sorted-lists', description: 'Merge k sorted linked lists into one', difficulty: 'HARD', category: 'Linked Lists', tags: ['Linked List', 'Divide and Conquer', 'Heap'], points: 600, timeLimit: 10000, memoryLimit: 256, isPublished: true, boilerplateCode: null, solutionCode: null, solutionLanguage: null, totalSubmissions: 4200, acceptedSubmissions: 1100, createdById: '1', createdAt: '2024-03-01', updatedAt: '2024-06-01' },
  { id: '6', title: 'Median of Two Sorted Arrays', slug: 'median-two-sorted-arrays', description: 'Find the median of two sorted arrays', difficulty: 'HARD', category: 'Arrays', tags: ['Array', 'Binary Search', 'Divide and Conquer'], points: 800, timeLimit: 10000, memoryLimit: 256, isPublished: true, boilerplateCode: null, solutionCode: null, solutionLanguage: null, totalSubmissions: 3100, acceptedSubmissions: 680, createdById: '1', createdAt: '2024-03-15', updatedAt: '2024-06-01' },
  { id: '7', title: 'Dynamic Programming: Knapsack', slug: 'knapsack', description: 'Solve the 0/1 knapsack problem', difficulty: 'MEDIUM', category: 'Dynamic Programming', tags: ['DP', 'Optimization'], points: 350, timeLimit: 15000, memoryLimit: 512, isPublished: true, boilerplateCode: null, solutionCode: null, solutionLanguage: null, totalSubmissions: 5400, acceptedSubmissions: 1900, createdById: '1', createdAt: '2024-04-01', updatedAt: '2024-06-01' },
  { id: '8', title: 'Graph: Dijkstra\'s Algorithm', slug: 'dijkstra', description: 'Implement Dijkstra\'s shortest path algorithm', difficulty: 'HARD', category: 'Graphs', tags: ['Graph', 'Shortest Path', 'Heap'], points: 500, timeLimit: 15000, memoryLimit: 512, isPublished: true, boilerplateCode: null, solutionCode: null, solutionLanguage: null, totalSubmissions: 3800, acceptedSubmissions: 1200, createdById: '1', createdAt: '2024-04-15', updatedAt: '2024-06-01' },
  { id: '9', title: 'Binary Tree Level Order Traversal', slug: 'binary-tree-level-order', description: 'Traverse a binary tree level by level', difficulty: 'EASY', category: 'Trees', tags: ['Tree', 'BFS'], points: 120, timeLimit: 10000, memoryLimit: 256, isPublished: true, boilerplateCode: null, solutionCode: null, solutionLanguage: null, totalSubmissions: 8900, acceptedSubmissions: 4900, createdById: '1', createdAt: '2024-05-01', updatedAt: '2024-06-01' },
  { id: '10', title: 'Advanced Graph: Network Flow', slug: 'network-flow', description: 'Implement max flow algorithm', difficulty: 'EXPERT', category: 'Graphs', tags: ['Graph', 'Network Flow', 'Max Flow'], points: 1000, timeLimit: 20000, memoryLimit: 1024, isPublished: true, boilerplateCode: null, solutionCode: null, solutionLanguage: null, totalSubmissions: 1200, acceptedSubmissions: 180, createdById: '1', createdAt: '2024-05-15', updatedAt: '2024-06-01' },
];

const ITEMS_PER_PAGE = 6;

export default function ChallengesPage() {
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const filtered = useMemo(() => {
    let result = [...mockChallenges];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((c) => c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q) || c.tags.some((t) => t.toLowerCase().includes(q)));
    }
    if (difficulty) result = result.filter((c) => c.difficulty === difficulty);
    result.sort((a, b) => {
      switch (sort) {
        case 'solved': return b.acceptedSubmissions - a.acceptedSubmissions;
        case 'acceptance': return (b.acceptedSubmissions / b.totalSubmissions) - (a.acceptedSubmissions / a.totalSubmissions);
        case 'points': return b.points - a.points;
        default: return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });
    return result;
  }, [search, difficulty, sort]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Challenges</h1>
        <p className="text-sm text-muted-foreground">
          Browse our collection of coding challenges and improve your skills
        </p>
      </div>

      <ChallengeFilters
        search={search}
        onSearchChange={(v) => { setSearch(v); setPage(1); }}
        difficulty={difficulty}
        onDifficultyChange={(v) => { setDifficulty(v); setPage(1); }}
        sort={sort}
        onSortChange={(v) => { setSort(v); setPage(1); }}
      />

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="border-border/50">
              <CardContent className="p-5 space-y-3">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-16" />
                </div>
                <div className="flex gap-4">
                  <Skeleton className="h-4 w-12" />
                  <Skeleton className="h-4 w-12" />
                  <Skeleton className="h-4 w-12" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : paginated.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((challenge) => (
            <ChallengeCard key={challenge.id} challenge={challenge} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold">No challenges found</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Try adjusting your search or filter criteria
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => { setSearch(''); setDifficulty(''); setPage(1); }}
          >
            Clear Filters
          </Button>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Button
              key={p}
              variant={p === page ? 'default' : 'outline'}
              size="sm"
              className="min-w-[36px]"
              onClick={() => setPage(p)}
            >
              {p}
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </Button>
        </div>
      )}
    </motion.div>
  );
}
