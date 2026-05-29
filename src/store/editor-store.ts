import { create } from 'zustand';

interface EditorState {
  code: string;
  language: string;
  isRunning: boolean;
  output: string | null;
  error: string | null;
  setCode: (code: string) => void;
  setLanguage: (language: string) => void;
  setRunning: (running: boolean) => void;
  setOutput: (output: string | null) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  code: '',
  language: 'javascript',
  isRunning: false,
  output: null,
  error: null,
  setCode: (code) => set({ code }),
  setLanguage: (language) => set({ language }),
  setRunning: (isRunning) => set({ isRunning }),
  setOutput: (output) => set({ output, isRunning: false }),
  setError: (error) => set({ error, isRunning: false }),
  reset: () => set({ code: '', output: null, error: null, isRunning: false }),
}));
