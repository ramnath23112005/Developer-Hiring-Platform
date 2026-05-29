'use client';
import { useState } from 'react';
import { Clock, Database, CheckCircle, Users, ChevronDown, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn, getDifficultyColor } from '@/lib/utils';
import type { Challenge, TestCase } from '@/types';

interface ChallengeDescriptionProps {
  challenge: Challenge;
}

function renderMarkdown(text: string): string {
  return text
    .split('\n')
    .map((line) => {
      if (line.startsWith('### ')) return `<h3 class="text-lg font-semibold mt-4 mb-2">${line.slice(4)}</h3>`;
      if (line.startsWith('## ')) return `<h2 class="text-xl font-bold mt-5 mb-2">${line.slice(3)}</h2>`;
      if (line.startsWith('# ')) return `<h2 class="text-xl font-bold mt-5 mb-2">${line.slice(2)}</h2>`;
      if (line.startsWith('```')) return '';
      if (line.startsWith('- ')) return `<li class="ml-4 list-disc text-sm text-muted-foreground">${line.slice(2)}</li>`;
      if (line.startsWith('**') && line.endsWith('**')) return `<p class="font-semibold mt-2">${line.slice(2, -2)}</p>`;
      if (line.trim() === '') return '<br />';
      return `<p class="text-sm text-muted-foreground leading-relaxed">${line}</p>`;
    })
    .join('');
}

function TestCaseCard({
  testCase,
  index,
  defaultOpen,
  showResult,
  result,
}: {
  testCase: TestCase;
  index: number;
  defaultOpen?: boolean;
  showResult?: boolean;
  result?: { passed: boolean; actualOutput?: string };
}) {
  const [open, setOpen] = useState(defaultOpen || index === 0);

  return (
    <div className="border rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-2.5 bg-muted/30 hover:bg-muted/50 transition-colors text-sm font-medium"
      >
        <div className="flex items-center gap-2">
          {showResult && result && (
            <span
              className={cn(
                'w-2 h-2 rounded-full',
                result.passed ? 'bg-green-500' : 'bg-red-500'
              )}
            />
          )}
          <span>
            {testCase.isSample ? 'Example' : 'Test'} #{index + 1}
          </span>
          {testCase.isSample && (
            <Badge variant="outline" className="text-[10px] px-1.5 py-0">
              Sample
            </Badge>
          )}
        </div>
        {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>
      {open && (
        <div className="p-4 space-y-3 border-t">
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Input:</p>
            <pre className="bg-muted/50 rounded p-2 text-sm font-mono overflow-x-auto whitespace-pre-wrap">
              {testCase.input}
            </pre>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Expected Output:</p>
            <pre className="bg-muted/50 rounded p-2 text-sm font-mono overflow-x-auto whitespace-pre-wrap">
              {testCase.expectedOutput}
            </pre>
          </div>
          {showResult && result?.actualOutput !== undefined && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Actual Output:</p>
              <pre
                className={cn(
                  'rounded p-2 text-sm font-mono overflow-x-auto whitespace-pre-wrap',
                  result.passed ? 'bg-green-500/10' : 'bg-red-500/10'
                )}
              >
                {result.actualOutput}
              </pre>
            </div>
          )}
          {testCase.explanation && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Explanation:</p>
              <p className="text-sm text-muted-foreground">{testCase.explanation}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ChallengeDescription({ challenge }: ChallengeDescriptionProps) {
  const difficultyColor = getDifficultyColor(challenge.difficulty);
  const acceptanceRate = challenge.totalSubmissions > 0
    ? Math.round((challenge.acceptedSubmissions / challenge.totalSubmissions) * 100)
    : 0;
  const sampleTests = challenge.testCases?.filter((tc) => tc.isSample) || [];
  const otherTests = challenge.testCases?.filter((tc) => !tc.isSample) || [];

  return (
    <ScrollArea className="h-full">
      <div className="p-6 space-y-6">
        <div>
          <div className="flex items-start justify-between mb-3">
            <div>
              <h1 className="text-2xl font-bold">{challenge.title}</h1>
              <p className="text-sm text-muted-foreground mt-1">{challenge.category}</p>
            </div>
            <Badge className={cn('ml-2', difficultyColor)}>
              {challenge.difficulty}
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              <span>{acceptanceRate}% acceptance</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{challenge.totalSubmissions} submissions</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{(challenge.timeLimit / 1000).toFixed(1)}s</span>
            </div>
            <div className="flex items-center gap-1">
              <Database className="w-4 h-4" />
              <span>{challenge.memoryLimit}MB</span>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <Badge variant="secondary" className="text-xs">
              {challenge.points} pts
            </Badge>
            {challenge.tags?.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <div
          className="prose prose-sm dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(challenge.description) }}
        />

        {sampleTests.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-3">Examples</h3>
            <div className="space-y-3">
              {sampleTests.map((tc, i) => (
                <TestCaseCard key={tc.id} testCase={tc} index={i} defaultOpen />
              ))}
            </div>
          </div>
        )}

        {otherTests.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-3">Test Cases</h3>
            <div className="space-y-3">
              {otherTests.map((tc, i) => (
                <TestCaseCard key={tc.id} testCase={tc} index={sampleTests.length + i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
