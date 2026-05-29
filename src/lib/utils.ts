import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

export function getTimeRemaining(endTime: Date | string): { days: number; hours: number; minutes: number; seconds: number; total: number } {
  const total = new Date(endTime).getTime() - Date.now();
  if (total <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  return { days, hours, minutes, seconds, total };
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty.toLowerCase()) {
    case 'easy': return 'text-green-500 bg-green-500/10';
    case 'medium': return 'text-yellow-500 bg-yellow-500/10';
    case 'hard': return 'text-red-500 bg-red-500/10';
    case 'expert': return 'text-purple-500 bg-purple-500/10';
    default: return 'text-gray-500 bg-gray-500/10';
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'ACCEPTED': return 'text-green-500 bg-green-500/10';
    case 'WRONG_ANSWER': return 'text-red-500 bg-red-500/10';
    case 'TIME_LIMIT_EXCEEDED': return 'text-orange-500 bg-orange-500/10';
    case 'COMPILATION_ERROR': return 'text-yellow-500 bg-yellow-500/10';
    case 'RUNTIME_ERROR': return 'text-red-500 bg-red-500/10';
    case 'PENDING': return 'text-gray-500 bg-gray-500/10';
    case 'PROCESSING': return 'text-blue-500 bg-blue-500/10';
    default: return 'text-gray-500 bg-gray-500/10';
  }
}

export function truncate(str: string, length = 100): string {
  if (str.length <= length) return str;
  return str.substring(0, length) + '...';
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function parseError(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  return 'An unexpected error occurred';
}
