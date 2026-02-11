'use client';

import { memo, useEffect, useRef, useState } from 'react';
import { EventCard } from './EventCard';
import { SolanaEvent } from '@/types/eventStream';
import { cn } from '@/lib/utils';

interface ScrollingLaneProps {
  events: SolanaEvent[];
  speed?: number; // pixels per second
  className?: string;
  isPaused?: boolean;
  onEventClick?: (event: SolanaEvent) => void;
  laneId?: number;
}

export const ScrollingLane = memo(({ events, speed = 30, className, isPaused = false, onEventClick, laneId }: ScrollingLaneProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [duplicatedEvents, setDuplicatedEvents] = useState<SolanaEvent[]>([]);

  // Duplicate events to create seamless loop
  useEffect(() => {
    // Create enough duplicates to fill at least 2x viewport height
    const duplicates = [...events, ...events, ...events];
    setDuplicatedEvents(duplicates);
  }, [events]);

  // Calculate animation duration based on speed
  // The container scrolls its full height upward
  const animationDuration = duplicatedEvents.length > 0 
    ? `${(duplicatedEvents.length * 200) / speed}s` // Assuming ~200px per card
    : '30s';

  return (
    <div className={cn('relative h-full overflow-hidden', className)}>
      {/* Gradient fade at top */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
      
      {/* Gradient fade at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />

      {/* Scrolling container */}
      <div
        ref={containerRef}
        className="animate-scroll-up space-y-4 pb-4"
        style={{
          animationDuration,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
          animationPlayState: isPaused ? 'paused' : 'running',
        }}
      >
        {duplicatedEvents.map((event, index) => (
          <EventCard
            key={`${event.id}-${index}`}
            event={event}
            className="mx-2"
            onClick={onEventClick}
          />
        ))}
      </div>
    </div>
  );
});

ScrollingLane.displayName = 'ScrollingLane';
