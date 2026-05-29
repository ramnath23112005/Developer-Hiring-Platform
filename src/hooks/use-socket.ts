'use client';
import { useEffect, useRef, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';

export function useSocket(url?: string) {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const wsUrl = url || process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001';
    socketRef.current = io(wsUrl, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, [url]);

  const joinContest = useCallback((contestId: string) => {
    socketRef.current?.emit('join:contest', contestId);
  }, []);

  const leaveContest = useCallback((contestId: string) => {
    socketRef.current?.emit('leave:contest', contestId);
  }, []);

  const joinChallenge = useCallback((challengeId: string) => {
    socketRef.current?.emit('join:challenge', challengeId);
  }, []);

  const onLeaderboardUpdate = useCallback((callback: (data: any) => void) => {
    socketRef.current?.on('leaderboard:update', callback);
    return () => {
      socketRef.current?.off('leaderboard:update', callback);
    };
  }, []);

  const onSubmissionResult = useCallback((callback: (data: any) => void) => {
    socketRef.current?.on('submission:result', callback);
    return () => {
      socketRef.current?.off('submission:result', callback);
    };
  }, []);

  return { socket: socketRef, joinContest, leaveContest, joinChallenge, onLeaderboardUpdate, onSubmissionResult };
}
