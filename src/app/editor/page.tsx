'use client';
import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Play, Send, RotateCcw, Maximize2, Minimize2, Code2, ChevronDown, Terminal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { cn } from '@/lib/utils';

const LANGUAGES = [
  { value: 'javascript', label: 'JavaScript', extension: 'js' },
  { value: 'typescript', label: 'TypeScript', extension: 'ts' },
  { value: 'python', label: 'Python', extension: 'py' },
  { value: 'java', label: 'Java', extension: 'java' },
  { value: 'cpp', label: 'C++', extension: 'cpp' },
  { value: 'go', label: 'Go', extension: 'go' },
  { value: 'rust', label: 'Rust', extension: 'rs' },
  { value: 'ruby', label: 'Ruby', extension: 'rb' },
];

const DEFAULT_CODES: Record<string, string> = {
  javascript: '// Write your JavaScript code here\n\nfunction solution() {\n  // Your code here\n}\n\nconsole.log(solution());',
  typescript: '// Write your TypeScript code here\n\nfunction solution(): void {\n  // Your code here\n}\n\nsolution();',
  python: '# Write your Python code here\n\ndef solution():\n    # Your code here\n    pass\n\nprint(solution())',
  java: '// Write your Java code here\n\npublic class Main {\n    public static void main(String[] args) {\n        // Your code here\n    }\n}',
  cpp: '// Write your C++ code here\n\n#include <iostream>\nusing namespace std;\n\nint main() {\n    // Your code here\n    return 0;\n}',
  go: '// Write your Go code here\n\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    // Your code here\n}',
  rust: '// Write your Rust code here\n\nfn main() {\n    // Your code here\n}',
  ruby: '# Write your Ruby code here\n\ndef solution\n  # Your code here\nend\n\nputs solution',
};

const OUTPUT_MOCK: Record<string, { success: boolean; output: string }> = {
  javascript: { success: true, output: '> "Hello from JavaScript!"\n> undefined\n\n✓ Program executed successfully (0.024s)' },
  typescript: { success: true, output: '> "Hello from TypeScript!"\n> undefined\n\n✓ Program executed successfully (0.031s)' },
  python: { success: true, output: '> Hello from Python!\n\n✓ Program executed successfully (0.018s)' },
  java: { success: true, output: '> Hello from Java!\n\n✓ Program executed successfully (0.124s)' },
  cpp: { success: true, output: '> Hello from C++!\n\n✓ Program executed successfully (0.008s)' },
  go: { success: true, output: '> Hello from Go!\n\n✓ Program executed successfully (0.012s)' },
  rust: { success: true, output: '> Hello from Rust!\n\n✓ Program executed successfully (0.015s)' },
  ruby: { success: true, output: '> Hello from Ruby!\n\n✓ Program executed successfully (0.022s)' },
};

export default function EditorPage() {
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(DEFAULT_CODES.javascript);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showOutput, setShowOutput] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleLanguageChange = useCallback((value: string) => {
    setLanguage(value);
    setCode(DEFAULT_CODES[value] || '');
    setOutput('');
    setError(null);
  }, []);

  const handleRun = useCallback(() => {
    setIsRunning(true);
    setError(null);
    setOutput('');
    setTimeout(() => {
      const result = OUTPUT_MOCK[language] || { success: true, output: '> Program executed successfully\n' };
      setOutput(result.output);
      setIsRunning(false);
    }, 1500);
  }, [language]);

  const handleSubmit = useCallback(() => {
    setIsRunning(true);
    setError(null);
    setOutput('');
    setTimeout(() => {
      const passed = Math.random() > 0.3;
      if (passed) {
        setOutput('✓ All test cases passed! (12/12)\n\nScore: 100/100\nTime: 0.045s\nMemory: 8.2 MB');
      } else {
        setOutput('✗ Some test cases failed. (8/12)\n\nFailed test cases:\n  - Test #4: Expected 42, got 43\n  - Test #7: Expected [1,2,3], got [1,2]\n  - Test #9: Time limit exceeded\n  - Test #11: Expected 0, got -1');
      }
      setIsRunning(false);
    }, 2000);
  }, []);

  const handleReset = useCallback(() => {
    setCode(DEFAULT_CODES[language] || '');
    setOutput('');
    setError(null);
  }, [language]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const newValue = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newValue);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    }
  }, [code]);

  const lineCount = code.split('\n').length;

  return (
    <div className={cn(
      'flex flex-col bg-background',
      isFullscreen ? 'fixed inset-0 z-50' : 'h-screen',
    )}>
      <header className="flex items-center justify-between px-4 h-14 border-b border-border/50 bg-card shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-primary" />
            <span className="font-bold text-sm">Code Editor</span>
          </div>
          <div className="h-4 w-px bg-border/50" />
          <Badge variant="outline" className="text-[10px]">Standalone Mode</Badge>
        </div>
        <div className="flex items-center gap-2">
          <Select value={language} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-36 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>{lang.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-lg hover:bg-accent transition-colors text-muted-foreground"
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <div className="flex-1 flex flex-col overflow-hidden border-r border-border/50">
          <div className="flex items-center justify-between px-4 py-2 bg-muted/30 border-b border-border/50">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-mono font-medium text-foreground">main.{LANGUAGES.find(l => l.value === language)?.extension || 'txt'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={handleReset}>
                <RotateCcw className="w-3 h-3 mr-1" />
                Reset
              </Button>
            </div>
          </div>
          <div className="flex-1 flex overflow-hidden">
            <div className="text-right px-3 py-4 text-xs text-muted-foreground font-mono leading-6 select-none bg-muted/20 border-r border-border/50">
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i + 1}>{i + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent text-sm font-mono leading-6 p-4 outline-none resize-none text-foreground placeholder:text-muted-foreground"
              spellCheck={false}
              placeholder="Write your code here..."
              style={{ tabSize: 2 }}
            />
          </div>
        </div>

        <div className={cn(
          'lg:w-96 flex flex-col bg-card',
          showOutput ? 'flex' : 'hidden lg:flex',
        )}>
          <div className="flex items-center justify-between px-4 py-2 border-b border-border/50">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Terminal className="w-4 h-4 text-muted-foreground" />
              Output
            </div>
            <button onClick={() => setShowOutput(false)} className="lg:hidden p-1 rounded hover:bg-accent text-muted-foreground">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto font-mono text-sm">
            {output ? (
              <pre className={cn(
                'whitespace-pre-wrap leading-relaxed',
                output.includes('failed') || output.includes('✗') ? 'text-red-400' : 'text-green-400',
              )}>
                {output}
              </pre>
            ) : (
              <p className="text-muted-foreground italic">Run your code to see output here...</p>
            )}
            {error && (
              <div className="mt-2 p-2 rounded bg-destructive/10 text-destructive text-xs">
                {error}
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="flex items-center justify-between px-4 h-14 border-t border-border/50 bg-card shrink-0">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>Language: <span className="font-medium text-foreground">{LANGUAGES.find(l => l.value === language)?.label}</span></span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">Lines: {lineCount}</span>
        </div>
        <div className="flex items-center gap-2">
          {!showOutput && (
            <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setShowOutput(true)}>
              <Terminal className="w-3.5 h-3.5 mr-1" />
              Output
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={handleRun} disabled={isRunning}>
            {isRunning ? (
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                Running...
              </span>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 mr-1" />
                Run
              </>
            )}
          </Button>
          <Button size="sm" onClick={handleSubmit} disabled={isRunning}>
            <Send className="w-3.5 h-3.5 mr-1" />
            Submit
          </Button>
        </div>
      </footer>
    </div>
  );
}
