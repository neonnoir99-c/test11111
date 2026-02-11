'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { EventStreamData } from '@/types/eventStream';

interface UseEventStreamReturn {
  tps: number;
  totalEvents: number;
  lastUpdated: number;
  isConnected: boolean;
  events: any[];
}

/**
 * Custom hook for managing real-time event stream data
 * Simulates live data stream with realistic TPS fluctuations
 */
export function useEventStream(): UseEventStreamReturn {
  const [tps, setTps] = useState(0);
  const [totalEvents, setTotalEvents] = useState(0);
  const [lastUpdated, setLastUpdated] = useState(Date.now());
  const [isConnected, setIsConnected] = useState(false);
  const [events, setEvents] = useState<any[]>([]);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const eventCountRef = useRef(0);
  const lastSecondRef = useRef(Date.now());
  const eventsInLastSecondRef = useRef(0);

  // Simulate realistic Solana TPS (typically 2000-4000 TPS)
  const generateRealisticTPS = useCallback(() => {
    const baseTPS = 2500;
    const variance = 1000;
    const noise = (Math.random() - 0.5) * 2 * variance;
    const trend = Math.sin(Date.now() / 10000) * 500; // Slow wave pattern
    return Math.max(0, Math.floor(baseTPS + noise + trend));
  }, []);

  useEffect(() => {
    // Simulate connection establishment
    const connectionTimeout = setTimeout(() => {
      setIsConnected(true);
    }, 500);

    // Main event stream simulation
    intervalRef.current = setInterval(() => {
      const now = Date.now();
      const currentTPS = generateRealisticTPS();

      // Calculate events to add based on TPS (update every 100ms)
      const eventsToAdd = Math.floor(currentTPS / 10);
      eventCountRef.current += eventsToAdd;
      eventsInLastSecondRef.current += eventsToAdd;

      // Update TPS every second
      if (now - lastSecondRef.current >= 1000) {
        setTps(eventsInLastSecondRef.current);
        eventsInLastSecondRef.current = 0;
        lastSecondRef.current = now;
      }

      // Update total events and timestamp
      setTotalEvents(eventCountRef.current);
      setLastUpdated(now);

      // Generate sample event data (keep last 100 events)
      const newEvent = {
        id: `event-${eventCountRef.current}`,
        timestamp: now,
        type: ['transfer', 'swap', 'stake', 'mint'][Math.floor(Math.random() * 4)],
        signature: `sig${Math.random().toString(36).substring(2, 15)}`,
      };

      setEvents((prev) => [newEvent, ...prev].slice(0, 100));
    }, 100); // Update every 100ms for smooth animations

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      clearTimeout(connectionTimeout);
    };
  }, [generateRealisticTPS]);

  // Simulate occasional disconnections (optional, for realism)
  useEffect(() => {
    const disconnectSimulation = setInterval(() => {
      // 5% chance of brief disconnect every 30 seconds
      if (Math.random() < 0.05) {
        setIsConnected(false);
        setTimeout(() => setIsConnected(true), 2000);
      }
    }, 30000);

    return () => clearInterval(disconnectSimulation);
  }, []);

  return {
    tps,
    totalEvents,
    lastUpdated,
    isConnected,
    events,
  };
}
