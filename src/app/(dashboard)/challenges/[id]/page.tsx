'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, CheckCircle, Loader2, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ChallengeDescription from '@/components/challenges/challenge-description';
import CodeEditor from '@/components/editor/code-editor';
import OutputPanel from '@/components/editor/output-panel';
import type { Challenge, TestCase } from '@/types';

const mockChallenge: Challenge = {
  id: '1',
  title: 'Two Sum',
  slug: 'two-sum',
  description: `### Problem Statement

Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

### Example 1

**Input:** nums = [2,7,11,15], target = 9
**Output:** [0,1]
**Explanation:** Because nums[0] + nums[1] == 9, we return [0, 1].

### Example 2

**Input:** nums = [3,2,4], target = 6
**Output:** [1,2]

### Example 3

**Input:** nums = [3,3], target = 6
**Output:** [0,1]

### Constraints

- 2 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9
- -10^9 <= target <= 10^9
- Only one valid answer exists.

### Follow-up

Can you come up with an algorithm that is less than O(n^2) time complexity?`,
  difficulty: 'EASY',
  category: 'Arrays',
  tags: ['Array', 'Hash Table'],
  points: 100,
  timeLimit: 10000,
  memoryLimit: 256,
  isPublished: true,
  boilerplateCode: null,
  solutionCode: null,
  solutionLanguage: null,
  totalSubmissions: 15420,
  acceptedSubmissions: 8230,
  createdById: '1',
  createdAt: '2024-01-15',
  updatedAt: '2024-06-01',
  testCases: [
    { id: 'tc1', challengeId: '1', input: 'nums = [2,7,11,15], target = 9', expectedOutput: '[0, 1]', isSample: true, explanation: 'nums[0] + nums[1] = 2 + 7 = 9, so we return [0, 1]', order: 1 },
    { id: 'tc2', challengeId: '1', input: 'nums = [3,2,4], target = 6', expectedOutput: '[1, 2]', isSample: true, explanation: 'nums[1] + nums[2] = 2 + 4 = 6, so we return [1, 2]', order: 2 },
    { id: 'tc3', challengeId: '1', input: 'nums = [3,3], target = 6', expectedOutput: '[0, 1]', isSample: true, explanation: 'nums[0] + nums[1] = 3 + 3 = 6, so we return [0, 1]', order: 3 },
    { id: 'tc4', challengeId: '1', input: 'nums = [1,5,8,3], target = 9', expectedOutput: '[1, 2]', isSample: false, order: 4 },
    { id: 'tc5', challengeId: '1', input: 'nums = [-1,-2,-3,-4,-5], target = -8', expectedOutput: '[2, 4]', isSample: false, order: 5 },
    { id: 'tc6', challengeId: '1', input: 'nums = [0,4,3,0], target = 0', expectedOutput: '[0, 3]', isSample: false, order: 6 },
  ] as TestCase[],
};

export default function ChallengeDetailPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState<Array<{ name: string; passed: boolean; input?: string; expectedOutput?: string; actualOutput?: string; error?: string }> | undefined>(undefined);
  const [stdout, setStdout] = useState<string | undefined>(undefined);
  const [stderr, setStderr] = useState<string | undefined>(undefined);
  const [status, setStatus] = useState<'PENDING' | 'PROCESSING' | 'ACCEPTED' | 'WRONG_ANSWER' | undefined>(undefined);

  const handleRun = async (code: string, language: string) => {
    setIsRunning(true);
    setResults(undefined);
    setStdout(undefined);
    setStderr(undefined);
    setStatus('PROCESSING');
    await new Promise((r) => setTimeout(r, 2000));
    const sampleTests = mockChallenge.testCases?.filter((tc) => tc.isSample) || [];
    setResults(sampleTests.map((tc) => ({ name: `Example ${tc.order}`, passed: true, input: tc.input, expectedOutput: tc.expectedOutput, actualOutput: tc.expectedOutput })));
    setStdout('All sample test cases passed!\n');
    setStatus('ACCEPTED');
    setIsRunning(false);
  };

  const handleSubmit = async (code: string, language: string) => {
    setIsSubmitting(true);
    setResults(undefined);
    setStdout(undefined);
    setStderr(undefined);
    setStatus('PROCESSING');
    await new Promise((r) => setTimeout(r, 3000));
    const allTests = mockChallenge.testCases || [];
    setResults(allTests.map((tc) => ({ name: `Test Case ${tc.order}`, passed: Math.random() > 0.2, input: tc.input, expectedOutput: tc.expectedOutput, actualOutput: Math.random() > 0.3 ? tc.expectedOutput : '[]', error: undefined })));
    setStdout('Submitted successfully. Processing results...\n');
    setStatus('ACCEPTED');
    setIsSubmitting(false);
  };

  const handleClear = () => {
    setResults(undefined);
    setStdout(undefined);
    setStderr(undefined);
    setStatus(undefined);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-[calc(100vh-8rem)] flex-col"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/challenges">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold">{mockChallenge.title}</h1>
              <Badge variant={mockChallenge.difficulty === 'EASY' ? 'success' : mockChallenge.difficulty === 'MEDIUM' ? 'warning' : 'destructive'}>
                {mockChallenge.difficulty}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">{mockChallenge.category}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => handleRun('', '')}
            disabled={isRunning || isSubmitting}
          >
            {isRunning ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Play className="mr-1 h-4 w-4" />}
            Run
          </Button>
          <Button
            size="sm"
            onClick={() => handleSubmit('', '')}
            disabled={isRunning || isSubmitting}
          >
            {isSubmitting ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <CheckCircle className="mr-1 h-4 w-4" />}
            Submit
          </Button>
        </div>
      </div>

      <div className="flex flex-1 gap-4 overflow-hidden">
        <div className="w-1/2 min-w-0 overflow-hidden rounded-lg border border-border/50 bg-background">
          <ChallengeDescription challenge={mockChallenge} />
        </div>
        <div className="flex w-1/2 min-w-0 flex-col gap-4">
          <div className="flex-1 overflow-hidden rounded-lg border border-border/50">
            <CodeEditor
              onRun={handleRun}
              onSubmit={handleSubmit}
            />
          </div>
          <div className="h-[200px] shrink-0">
            <OutputPanel
              results={results}
              stdout={stdout}
              stderr={stderr}
              status={status}
              isRunning={isRunning}
              onClear={handleClear}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
