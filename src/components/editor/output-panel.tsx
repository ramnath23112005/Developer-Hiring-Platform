'use client';
import { useState } from 'react';
import { CheckCircle2, XCircle, Clock, Copy, Trash2, Loader2, AlertCircle, Terminal } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn, getStatusColor } from '@/lib/utils';
import type { SubmissionStatus } from '@/types';

interface TestResult {
  name: string;
  passed: boolean;
  input?: string;
  expectedOutput?: string;
  actualOutput?: string;
  error?: string;
}

interface Props {
  results?: TestResult[];
  stdout?: string;
  stderr?: string;
  status?: SubmissionStatus;
  time?: number;
  memory?: number;
  isRunning?: boolean;
  onClear?: () => void;
}

export default function OutputPanel({ results, stdout, stderr, status, time, memory, isRunning, onClear }: Props) {
  const [activeTab, setActiveTab] = useState('results');

  return (
    <div className="flex flex-col h-full bg-background rounded-lg border border-border/50">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border/50">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="results" className="text-xs">Test Results</TabsTrigger>
              <TabsTrigger value="console" className="text-xs">Console Output</TabsTrigger>
            </TabsList>
            <div className="flex items-center gap-2">
              {status && (
                <Badge className={cn(getStatusColor(status), 'text-xs')}>
                  {status === 'PROCESSING' && <Loader2 className="w-3 h-3 mr-1 animate-spin" />}
                  {status.replace(/_/g, ' ')}
                </Badge>
              )}
              {onClear && (
                <Button size="sm" variant="ghost" onClick={onClear} className="h-7 px-2">
                  <Trash2 className="w-3 h-3" />
                </Button>
              )}
            </div>
          </div>

          <TabsContent value="results" className="mt-0 flex-1">
            <div className="p-3 space-y-2 max-h-[300px] overflow-y-auto">
              {isRunning ? (
                <div className="flex items-center justify-center py-8 text-muted-foreground">
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Running tests...
                </div>
              ) : results && results.length > 0 ? (
                results.map((r, i) => (
                  <div
                    key={i}
                    className={cn(
                      'flex items-start gap-3 p-3 rounded-lg border text-sm',
                      r.passed ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5',
                    )}
                  >
                    {r.passed ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium">{r.name}</p>
                      {!r.passed && (
                        <div className="mt-1 space-y-1 text-xs">
                          {r.input && <p><span className="text-muted-foreground">Input:</span> <code className="bg-muted px-1 rounded">{r.input}</code></p>}
                          {r.expectedOutput && <p><span className="text-muted-foreground">Expected:</span> <code className="bg-muted px-1 rounded">{r.expectedOutput}</code></p>}
                          {r.actualOutput && <p><span className="text-muted-foreground">Got:</span> <code className="bg-muted px-1 rounded">{r.actualOutput}</code></p>}
                          {r.error && <p className="text-red-400">{r.error}</p>}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                  <AlertCircle className="w-8 h-8 mb-2 opacity-50" />
                  <p className="text-sm">Run your code to see test results</p>
                </div>
              )}
              {time !== undefined && (
                <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-border/50">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{time.toFixed(2)}ms</span>
                  {memory !== undefined && <span className="flex items-center gap-1">{memory.toFixed(1)} MB</span>}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="console" className="mt-0 flex-1">
            <div className="p-3 space-y-2 max-h-[300px] overflow-y-auto font-mono text-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">stdout</span>
                {stdout && (
                  <Button size="sm" variant="ghost" className="h-6 px-2 text-xs" onClick={() => navigator.clipboard.writeText(stdout || '')}>
                    <Copy className="w-3 h-3 mr-1" /> Copy
                  </Button>
                )}
              </div>
              <pre className={cn(
                'p-3 rounded-lg bg-code-bg text-code-text overflow-x-auto min-h-[60px]',
                !stdout && 'text-muted-foreground italic',
              )}>
                {stdout || (isRunning ? 'Running...' : 'No output')}
              </pre>
              {stderr && (
                <>
                  <div className="flex items-center justify-between mt-3 mb-2">
                    <span className="text-xs text-red-400">stderr</span>
                  </div>
                  <pre className="p-3 rounded-lg bg-red-500/10 text-red-400 overflow-x-auto">
                    {stderr}
                  </pre>
                </>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
