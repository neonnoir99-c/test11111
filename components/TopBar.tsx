'use client';

import { useEffect, useState } from 'react';
import { AnimatedCounter } from './AnimatedCounter';
import { ApiStatus } from './ApiStatus';
import { ThemeToggle } from './ThemeToggle';
import { useEventStore } from '@/store/eventStore';
import { Activity, Database, Clock, Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TopBar() {
  const { totalEvents, eventsPerSecond, lastUpdate, globalPause, setGlobalPause } = useEventStore();
  const [currentTime, setCurrentTime] = useState(Date.now());
  
  // Update current time every second for relative time display
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  const getRelativeTime = (timestamp: number) => {
    const seconds = Math.floor((currentTime - timestamp) / 1000);
    if (seconds < 5) return 'just now';
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo/Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
              <Activity className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="hidden text-lg font-semibold text-foreground sm:inline-block">
              Solana Events
            </span>
            
            {/* Global Pause Button */}
            <button
              onClick={() => setGlobalPause(!globalPause)}
              className={cn(
                'p-2 rounded-lg transition-all duration-300',
                'hover:bg-muted/50 active:scale-95',
                globalPause ? 'text-yellow-500' : 'text-muted-foreground'
              )}
              aria-label={globalPause ? 'Resume' : 'Pause'}
            >
              {globalPause ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          </div>

          {/* Metrics */}
          <div className="flex flex-1 items-center justify-end gap-3 sm:gap-6">
            {/* TPS Counter */}
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 shadow-sm transition-smooth hover:shadow-elegant">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10">
                <Activity className="h-4 w-4 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">TPS</span>
                <div className="flex items-baseline gap-1">
                  <AnimatedCounter
                    value={eventsPerSecond}
                    decimals={0}
                    className={cn(
                      'text-lg font-bold tabular-nums transition-colors duration-300',
                      eventsPerSecond > 5 ? 'text-green-500' : 'text-foreground',
                      eventsPerSecond > 10 && 'text-yellow-500'
                    )}
                  />
                  <span className="text-xs text-muted-foreground">/s</span>
                </div>
              </div>
            </div>

            {/* Total Events Counter */}
            <div className="hidden items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 shadow-sm transition-smooth hover:shadow-elegant sm:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent/10">
                <Database className="h-4 w-4 text-accent-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">Total Events</span>
                <AnimatedCounter
                  value={totalEvents}
                  decimals={0}
                  className="text-lg font-bold tabular-nums text-foreground"
                />
              </div>
            </div>

            {/* Last Updated */}
            <div className="hidden items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 shadow-sm transition-smooth hover:shadow-elegant lg:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-muted">
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">Last Update</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-medium tabular-nums text-foreground">
                    {formatTimestamp(lastUpdate)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {getRelativeTime(lastUpdate)}
                  </span>
                </div>
              </div>
            </div>

            {/* API Status & Theme Toggle */}
            <ApiStatus />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>
  );
}
