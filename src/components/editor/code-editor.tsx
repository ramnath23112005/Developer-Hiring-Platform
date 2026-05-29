'use client';
import { useState, useRef, useCallback, KeyboardEvent } from 'react';
import { Play, RotateCcw, Maximize2, Minimize2, Sun, Moon, ChevronDown, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const LANGUAGES = [
  { id: 'javascript', label: 'JavaScript', extension: 'js' },
  { id: 'python', label: 'Python', extension: 'py' },
  { id: 'java', label: 'Java', extension: 'java' },
  { id: 'cpp', label: 'C++', extension: 'cpp' },
  { id: 'c', label: 'C', extension: 'c' },
  { id: 'go', label: 'Go', extension: 'go' },
  { id: 'rust', label: 'Rust', extension: 'rs' },
  { id: 'typescript', label: 'TypeScript', extension: 'ts' },
  { id: 'swift', label: 'Swift', extension: 'swift' },
  { id: 'kotlin', label: 'Kotlin', extension: 'kt' },
];

const KEYBOARD_SHORTCUTS = [
  { key: 'Ctrl + Enter', action: 'Run Code' },
  { key: 'Ctrl + S', action: 'Save' },
  { key: 'Ctrl + /', action: 'Toggle Comment' },
  { key: 'Tab', action: 'Indent' },
];

const BOILERPLATES: Record<string, string> = {
  javascript: `function solution(input) {\n  // Write your code here\n  return input;\n}\n\n// Test\nconsole.log(solution("hello"));`,
  python: `def solution(input):\n    # Write your code here\n    return input\n\n# Test\nprint(solution("hello"))`,
  java: `public class Solution {\n    public static String solution(String input) {\n        // Write your code here\n        return input;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(solution("hello"));\n    }\n}`,
  cpp: `#include <iostream>\n#include <string>\nusing namespace std;\n\nstring solution(string input) {\n    // Write your code here\n    return input;\n}\n\nint main() {\n    cout << solution("hello") << endl;\n    return 0;\n}`,
  go: `package main\n\nimport "fmt"\n\nfunc solution(input string) string {\n    // Write your code here\n    return input\n}\n\nfunc main() {\n    fmt.Println(solution("hello"))\n}`,
  rust: `fn solution(input: &str) -> String {\n    // Write your code here\n    input.to_string()\n}\n\nfn main() {\n    println!("{}", solution("hello"));\n}`,
  typescript: `function solution(input: string): string {\n  // Write your code here\n  return input;\n}\n\nconsole.log(solution("hello"));`,
  swift: `func solution(_ input: String) -> String {\n    // Write your code here\n    return input\n}\n\nprint(solution("hello"))`,
  kotlin: `fun solution(input: String): String {\n    // Write your code here\n    return input\n}\n\nfun main() {\n    println(solution("hello"))\n}`,
  c: `#include <stdio.h>\n#include <string.h>\n\nvoid solution(char* input) {\n    // Write your code here\n    printf("%s", input);\n}\n\nint main() {\n    solution("hello");\n    return 0;\n}`,
};

interface Props {
  initialCode?: string;
  initialLanguage?: string;
  onRun?: (code: string, language: string) => void;
  onSubmit?: (code: string, language: string) => void;
  readOnly?: boolean;
}

export default function CodeEditor({ initialCode, initialLanguage = 'javascript', onRun, onSubmit, readOnly = false }: Props) {
  const [language, setLanguage] = useState(initialLanguage);
  const [code, setCode] = useState(initialCode || BOILERPLATES[initialLanguage] || '');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [fontSize, setFontSize] = useState(14);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    if (!initialCode) {
      setCode(BOILERPLATES[lang] || '');
    }
  };

  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      const newCode = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newCode);
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }
    if (e.ctrlKey && e.key === '/') {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const lines = code.split('\n');
      const lineIndex = code.substring(0, start).split('\n').length - 1;
      const line = lines[lineIndex];
      if (line.trim().startsWith('//')) {
        lines[lineIndex] = line.replace('//', '');
      } else {
        lines[lineIndex] = line.trimStart() ? `// ${line}` : line;
      }
      setCode(lines.join('\n'));
    }
  }, [code]);

  const lineCount = code.split('\n').length;

  return (
    <div className={cn('flex flex-col bg-code-bg rounded-lg overflow-hidden border border-border/50', isFullscreen && 'fixed inset-0 z-50 rounded-none')}>
      <div className="flex items-center justify-between px-4 py-2 bg-code-bg border-b border-border/20">
        <div className="flex items-center gap-2">
          <div className="relative">
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="appearance-none bg-background/20 text-code-text border border-border/30 rounded px-3 py-1.5 pr-8 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
              disabled={readOnly}
            >
              {LANGUAGES.map((l) => (<option key={l.id} value={l.id}>{l.label}</option>))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-code-text/60 pointer-events-none" />
          </div>
          <div className="h-4 w-px bg-border/30 mx-2" />
          <button
            onClick={() => setFontSize((s) => Math.max(10, s - 1))}
            className="text-code-text/60 hover:text-code-text text-xs px-1"
          >
            A-
          </button>
          <span className="text-code-text/60 text-xs">{fontSize}</span>
          <button
            onClick={() => setFontSize((s) => Math.min(24, s + 1))}
            className="text-code-text/60 hover:text-code-text text-xs px-1"
          >
            A+
          </button>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsDarkTheme(!isDarkTheme)}
            className="p-1.5 rounded hover:bg-white/10 text-code-text/60 hover:text-code-text transition-colors"
            title={isDarkTheme ? 'Light theme' : 'Dark theme'}
          >
            {isDarkTheme ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setShowShortcuts(!showShortcuts)}
            className="p-1.5 rounded hover:bg-white/10 text-code-text/60 hover:text-code-text transition-colors"
            title="Keyboard shortcuts"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded hover:bg-white/10 text-code-text/60 hover:text-code-text transition-colors"
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {showShortcuts && (
        <div className="px-4 py-2 bg-background/10 border-b border-border/20">
          <div className="flex flex-wrap gap-4 text-xs text-code-text/60">
            {KEYBOARD_SHORTCUTS.map((s) => (
              <span key={s.key}><kbd className="px-1.5 py-0.5 bg-background/20 rounded text-code-text/80">{s.key}</kbd> {s.action}</span>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-1 relative">
        <div className="flex flex-col items-end px-3 py-3 bg-code-bg text-code-text/40 text-sm font-mono select-none border-r border-border/10">
          {Array.from({ length: lineCount }, (_, i) => (
            <span key={i + 1} className="leading-6">{i + 1}</span>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
          readOnly={readOnly}
          className={cn(
            'flex-1 bg-transparent text-code-text font-mono p-3 outline-none resize-none leading-6',
            'placeholder:text-code-text/30',
            'scrollbar-thin scrollbar-thumb-white/10',
          )}
          style={{ fontSize: `${fontSize}px`, minHeight: '400px' }}
          spellCheck={false}
          placeholder="Write your code here..."
        />
      </div>

      <div className="flex items-center justify-between px-4 py-2 bg-code-bg border-t border-border/20">
        <span className="text-xs text-code-text/40">{language} · {lineCount} lines</span>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setCode(BOILERPLATES[language] || '')}
            className="text-code-text/60 hover:text-code-text"
          >
            <RotateCcw className="w-4 h-4 mr-1" /> Reset
          </Button>
          {!readOnly && (
            <>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onRun?.(code, language)}
                className="bg-green-600/20 text-green-400 hover:bg-green-600/30 border-green-600/30"
              >
                <Play className="w-4 h-4 mr-1" /> Run
              </Button>
              <Button
                size="sm"
                onClick={() => onSubmit?.(code, language)}
              >
                Submit
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
