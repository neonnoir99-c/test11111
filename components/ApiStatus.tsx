'use client';

import { useEventStore } from '@/store/eventStore';
import { cn } from '@/lib/utils';

export function ApiStatus() {
  const { apiMode, apiConnected, setApiMode } = useEventStore();
  
  return (
    <div className="flex items-center gap-3">
      {/* Status Indicator */}
      <div className="flex items-center gap-2">
        <div
          className={cn(
            'w-2 h-2 rounded-full transition-all duration-500',
            apiConnected
              ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-pulse'
              : 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]'
          )}
        />
        <span className="text-sm text-muted-foreground">
          {apiConnected ? 'Connected' : 'Disconnected'}
        </span>
      </div>
      
      {/* Mode Toggle */}
      <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-1">
        <button
          onClick={() => setApiMode('seed')}
          className={cn(
            'px-3 py-1 text-xs font-medium rounded-md transition-all duration-300',
            apiMode === 'seed'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          Seed
        </button>
        <button
          onClick={() => setApiMode('live')}
          className={cn(
            'px-3 py-1 text-xs font-medium rounded-md transition-all duration-300',
            apiMode === 'live'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          Live
        </button>
      </div>
    </div>
  );
}
