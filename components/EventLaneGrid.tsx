'use client';

import { memo, useMemo } from 'react';
import { ScrollingLane } from './ScrollingLane';
import { SolanaEvent } from '@/types/eventStream';
import { cn } from '@/lib/utils';

interface EventLaneGridProps {
  events: SolanaEvent[];
  className?: string;
  onEventClick?: (event: SolanaEvent) => void;
}

// Distribute events across lanes
const distributeEventsToLanes = (events: SolanaEvent[], laneCount: number): SolanaEvent[][] => {
  const lanes: SolanaEvent[][] = Array.from({ length: laneCount }, () => []);
  
  events.forEach((event, index) => {
    lanes[index % laneCount].push(event);
  });
  
  return lanes;
};

import { useEventStore } from '@/store/eventStore';

export const EventLaneGrid = memo(({ events, className, onEventClick }: EventLaneGridProps) => {
  const { pausedLanes, globalPause } = useEventStore();
  // Distribute events across lanes
  const lanes = useMemo(() => {
    // Determine lane count based on viewport (handled by CSS grid)
    // We'll create 8 lanes and let CSS grid handle responsive columns
    const laneCount = 8;
    return distributeEventsToLanes(events, laneCount);
  }, [events]);

  // Vary speeds slightly for visual interest
  const speeds = useMemo(() => {
    return lanes.map((_, index) => 25 + (index % 3) * 5); // 25, 30, 35, 25, 30...
  }, [lanes]);

  return (
    <div
      className={cn(
        'h-screen w-full',
        'grid gap-4 p-4',
        // Responsive column count
        'grid-cols-1',           // Mobile: 1 column
        'sm:grid-cols-2',        // Small: 2 columns
        'md:grid-cols-3',        // Medium: 3 columns
        'lg:grid-cols-4',        // Large: 4 columns
        'xl:grid-cols-5',        // XL: 5 columns
        '2xl:grid-cols-6',       // 2XL: 6 columns
        className
      )}
    >
      {lanes.map((laneEvents, index) => (
        <ScrollingLane
          key={index}
          events={laneEvents}
          speed={speeds[index]}
          className="min-h-0" // Allow grid to control height
          isPaused={pausedLanes.has(index) || globalPause}
          onEventClick={onEventClick}
        />
      ))}
    </div>
  );
});

EventLaneGrid.displayName = 'EventLaneGrid';
