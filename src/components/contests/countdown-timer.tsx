'use client';
import { useState, useEffect } from 'react';
import { getTimeRemaining } from '@/lib/utils';

interface Props {
  targetTime: string | Date;
  onComplete?: () => void;
}

export default function CountdownTimer({ targetTime, onComplete }: Props) {
  const [time, setTime] = useState(getTimeRemaining(targetTime));

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = getTimeRemaining(targetTime);
      setTime(remaining);
      if (remaining.total <= 0) {
        clearInterval(timer);
        onComplete?.();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetTime, onComplete]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="flex items-center gap-3">
      <TimeUnit value={time.days} label="Days" />
      <span className="text-2xl font-bold text-muted-foreground -mt-4">:</span>
      <TimeUnit value={time.hours} label="Hours" />
      <span className="text-2xl font-bold text-muted-foreground -mt-4">:</span>
      <TimeUnit value={time.minutes} label="Minutes" />
      <span className="text-2xl font-bold text-muted-foreground -mt-4">:</span>
      <TimeUnit value={time.seconds} label="Seconds" />
    </div>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-3xl md:text-4xl font-bold font-mono tabular-nums">{String(value).padStart(2, '0')}</span>
      <span className="text-xs text-muted-foreground mt-1">{label}</span>
    </div>
  );
}
