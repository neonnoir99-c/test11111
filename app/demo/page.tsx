'use client';

import { EventLaneGrid } from '@/components/EventLaneGrid';
import { DetailDrawer } from '@/components/DetailDrawer';
import { useLanePause } from '@/hooks/useLanePause';
import { type SolanaEvent } from '@/types/eventStream';
import { useMemo, useState } from 'react';

// Generate mock event data
const generateMockEvents = (count: number): SolanaEvent[] => {
  const types = ['transfer', 'swap', 'mint', 'burn', 'stake', 'unstake', 'nft'] as const;
  const tokens = ['SOL', 'USDC', 'BONK', 'JUP', 'WIF', 'PYTH'];
  const statuses = ['confirmed', 'finalized', 'processed'] as const;
  
  return Array.from({ length: count }, (_, i) => {
    const type = types[Math.floor(Math.random() * types.length)];
    const timestamp = Math.floor(Date.now() / 1000) - Math.floor(Math.random() * 3600); // Random time in last hour (in seconds)
    const amount = Math.random() > 0.2 ? Math.floor(Math.random() * 10000000000) : undefined; // in lamports
    
    return {
      id: `event-${i}`,
      type,
      signature: `${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}`,
      from: Math.random() > 0.3 ? `${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}` : undefined,
      to: Math.random() > 0.3 ? `${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}` : undefined,
      amount,
      token: Math.random() > 0.2 ? tokens[Math.floor(Math.random() * tokens.length)] : undefined,
      timestamp,
      slot: Math.floor(Math.random() * 1000000) + 200000000,
      fee: Math.floor(Math.random() * 10000),
      status: statuses[Math.floor(Math.random() * statuses.length)],
      success: Math.random() > 0.1,
      metadata: Math.random() > 0.5 ? {
        program: type === 'swap' ? 'Jupiter' : type === 'nft' ? 'Magic Eden' : 'System Program',
        instruction: type,
        ...( type === 'swap' && { slippage: `${(Math.random() * 2).toFixed(2)}%` }),
      } : undefined,
    };
  });
};

export default function DemoPage() {
  // Generate 100 mock events
  const events = useMemo(() => generateMockEvents(100), []);
  
  // Drawer and pause state
  const [selectedEvent, setSelectedEvent] = useState<SolanaEvent | null>(null);
  const [selectedLane, setSelectedLane] = useState<number | null>(null);
  const { pausedLanes, pauseLane, resumeLane } = useLanePause();
  
  const handleEventClick = (event: SolanaEvent, laneId: number) => {
    setSelectedEvent(event);
    setSelectedLane(laneId);
    pauseLane(laneId);
  };
  
  const handleCloseDrawer = () => {
    if (selectedLane !== null) {
      resumeLane(selectedLane);
    }
    setSelectedEvent(null);
    setSelectedLane(null);
  };

  return (
    <div className="relative">
      {/* Header overlay */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">
            Solana Event Stream
          </h1>
          <p className="text-sm text-muted-foreground">
            Real-time blockchain events with continuous scrolling animation
          </p>
        </div>
      </div>

      {/* Event lanes grid */}
      <div className="pt-20">
        <EventLaneGrid 
          events={events} 
          pausedLanes={pausedLanes}
          onEventClick={handleEventClick}
        />
      </div>
      
      {/* Detail drawer */}
      <DetailDrawer
        event={selectedEvent}
        isOpen={selectedEvent !== null}
        onClose={handleCloseDrawer}
      />
    </div>
  );
}
