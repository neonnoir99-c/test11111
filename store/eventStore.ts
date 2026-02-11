import { create } from 'zustand';
import { SolanaEvent } from '@/types/eventStream';

interface EventStore {
  // Events state
  events: SolanaEvent[];
  totalEvents: number;
  eventsPerSecond: number;
  
  // Lane pause state
  pausedLanes: Set<number>;
  globalPause: boolean;
  
  // API mode
  apiMode: 'seed' | 'live';
  apiConnected: boolean;
  lastUpdate: number;
  
  // Selected event for drawer
  selectedEvent: SolanaEvent | null;
  
  // Actions
  addEvents: (newEvents: SolanaEvent[]) => void;
  setEventsPerSecond: (eps: number) => void;
  toggleLanePause: (laneId: number) => void;
  setGlobalPause: (paused: boolean) => void;
  setApiMode: (mode: 'seed' | 'live') => void;
  setApiConnected: (connected: boolean) => void;
  setSelectedEvent: (event: SolanaEvent | null) => void;
  clearEvents: () => void;
  updateLastUpdate: () => void;
}

export const useEventStore = create<EventStore>((set, get) => ({
  // Initial state
  events: [],
  totalEvents: 0,
  eventsPerSecond: 0,
  pausedLanes: new Set<number>(),
  globalPause: false,
  apiMode: 'seed',
  apiConnected: false,
  lastUpdate: Date.now(),
  selectedEvent: null,
  
  // Actions
  addEvents: (newEvents) => {
    set((state) => {
      const updatedEvents = [...state.events, ...newEvents].slice(-1000); // Keep last 1000 events
      return {
        events: updatedEvents,
        totalEvents: state.totalEvents + newEvents.length,
        lastUpdate: Date.now(),
      };
    });
  },
  
  setEventsPerSecond: (eps) => set({ eventsPerSecond: eps }),
  
  toggleLanePause: (laneId) => {
    set((state) => {
      const newPausedLanes = new Set(state.pausedLanes);
      if (newPausedLanes.has(laneId)) {
        newPausedLanes.delete(laneId);
      } else {
        newPausedLanes.add(laneId);
      }
      return { pausedLanes: newPausedLanes };
    });
  },
  
  setGlobalPause: (paused) => set({ globalPause: paused }),
  
  setApiMode: (mode) => {
    set({ apiMode: mode });
    // Clear events when switching modes
    get().clearEvents();
  },
  
  setApiConnected: (connected) => set({ apiConnected: connected }),
  
  setSelectedEvent: (event) => set({ selectedEvent: event }),
  
  clearEvents: () => set({ events: [], totalEvents: 0, eventsPerSecond: 0 }),
  
  updateLastUpdate: () => set({ lastUpdate: Date.now() }),
}));
