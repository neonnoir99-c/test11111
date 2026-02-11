'use client';

import { useState, useCallback } from 'react';

export function useLanePause() {
  const [pausedLanes, setPausedLanes] = useState<Set<number>>(new Set());

  const pauseLane = useCallback((laneId: number) => {
    setPausedLanes(prev => new Set(prev).add(laneId));
  }, []);

  const resumeLane = useCallback((laneId: number) => {
    setPausedLanes(prev => {
      const next = new Set(prev);
      next.delete(laneId);
      return next;
    });
  }, []);

  const resumeAllLanes = useCallback(() => {
    setPausedLanes(new Set());
  }, []);

  const isLanePaused = useCallback((laneId: number) => {
    return pausedLanes.has(laneId);
  }, [pausedLanes]);

  return {
    pausedLanes,
    pauseLane,
    resumeLane,
    resumeAllLanes,
    isLanePaused
  };
}