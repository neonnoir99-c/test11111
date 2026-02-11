'use client';

import { useEffect } from 'react';
import { TopBar } from '@/components/TopBar';
import { EventLaneGrid } from '@/components/EventLaneGrid';
import { DetailDrawer } from '@/components/DetailDrawer';
import { useEventStore } from '@/store/eventStore';
import { useApiMode } from '@/hooks/useApiMode';

export default function Home() {
  const { events, selectedEvent, setSelectedEvent, globalPause } = useEventStore();
  const { apiMode, apiConnected } = useApiMode();
  
  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // ESC to close drawer
      if (e.key === 'Escape' && selectedEvent) {
        setSelectedEvent(null);
      }
      
      // Space to toggle global pause
      if (e.key === ' ' && e.target === document.body) {
        e.preventDefault();
        useEventStore.getState().setGlobalPause(!globalPause);
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedEvent, setSelectedEvent, globalPause]);
  
  return (
    <div className="h-screen w-screen overflow-hidden bg-background">
      {/* Top Bar */}
      <TopBar />
      
      {/* Main Content - Event Lanes */}
      <main className="h-[calc(100vh-4rem)] w-full">
        <EventLaneGrid
          events={events}
          onEventClick={setSelectedEvent}
        />
      </main>
      
      {/* Detail Drawer */}
      <DetailDrawer
        event={selectedEvent}
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
      
      {/* Loading State */}
      {!apiConnected && events.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-muted-foreground">
              {apiMode === 'live' ? 'Connecting to Solana network...' : 'Initializing seed mode...'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
