'use client';

import { useEffect } from 'react';
import { useEventStore } from '@/store/eventStore';
import { SolanaEvent } from '@/types/eventStream';

// Seed mode event generator
const EVENT_TYPES = ['swap', 'transfer', 'nft_mint', 'stake', 'vote'] as const;
const PROGRAMS = [
  'Jupiter Aggregator v6',
  'Raydium AMM v4',
  'Orca Whirlpool',
  'Magic Eden',
  'Tensor',
  'Marinade Finance',
  'Jito Staking',
];

const TOKENS = ['SOL', 'USDC', 'BONK', 'JTO', 'JUP', 'PYTH', 'WIF', 'RNDR'];

/**
 * Generate a realistic seed event for testing/demo purposes
 * Creates events with proper type-specific fields
 */
function generateSeedEvent(): SolanaEvent {
  const type = EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)];
  const program = PROGRAMS[Math.floor(Math.random() * PROGRAMS.length)];
  const signature = `${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
  
  const event: SolanaEvent = {
    id: signature,
    signature,
    timestamp: Math.floor(Date.now() / 1000), // Unix timestamp in seconds
    type,
    program,
    status: Math.random() > 0.05 ? 'success' : 'failed',
    fee: Math.random() * 0.001,
    slot: Math.floor(Math.random() * 1000000) + 200000000,
    success: Math.random() > 0.05,
  };
  
  // Add type-specific data
  switch (type) {
    case 'swap':
      const tokenIn = TOKENS[Math.floor(Math.random() * TOKENS.length)];
      let tokenOut = TOKENS[Math.floor(Math.random() * TOKENS.length)];
      while (tokenOut === tokenIn) {
        tokenOut = TOKENS[Math.floor(Math.random() * TOKENS.length)];
      }
      event.amount = Math.random() * 1000;
      event.tokenIn = tokenIn;
      event.tokenOut = tokenOut;
      event.amountOut = event.amount * (0.9 + Math.random() * 0.2);
      break;
      
    case 'transfer':
      event.amount = Math.random() * 500;
      event.token = TOKENS[Math.floor(Math.random() * TOKENS.length)];
      event.from = `${Math.random().toString(36).substring(2, 15)}`;
      event.to = `${Math.random().toString(36).substring(2, 15)}`;
      break;
      
    case 'nft_mint':
      event.collection = ['DeGods', 'Mad Lads', 'Tensorians', 'SMB'][Math.floor(Math.random() * 4)];
      event.price = Math.random() * 10;
      break;
      
    case 'stake':
      event.amount = Math.random() * 1000;
      event.token = 'SOL';
      event.validator = `Validator ${Math.floor(Math.random() * 100)}`;
      break;
      
    case 'vote':
      event.proposal = `Proposal #${Math.floor(Math.random() * 500)}`;
      event.votePower = Math.random() * 10000;
      break;
  }
  
  return event;
}

/**
 * Custom hook for managing API mode (seed vs live)
 * Handles event generation in seed mode and connection management
 * 
 * @returns {Object} Current API mode and connection status
 */
export function useApiMode() {
  const { apiMode, apiConnected, addEvents, setEventsPerSecond, setApiConnected } = useEventStore();
  
  useEffect(() => {
    if (apiMode === 'seed') {
      // Seed mode: Generate mock events
      setApiConnected(true);
      
      // Generate events at varying rates (2-8 events per second)
      const interval = setInterval(() => {
        try {
          const eventsCount = Math.floor(Math.random() * 6) + 2; // 2-8 events
          const newEvents = Array.from({ length: eventsCount }, generateSeedEvent);
          addEvents(newEvents);
          setEventsPerSecond(eventsCount);
        } catch (error) {
          console.error('Error generating seed events:', error);
        }
      }, 1000);
      
      return () => clearInterval(interval);
    } else {
      // Live mode - would connect to real API
      // For now, set as disconnected
      setApiConnected(false);
      
      // TODO: Implement WebSocket connection to Helius/Solana RPC
      // const ws = new WebSocket('wss://...');
      // ws.onmessage = (event) => {
      //   const data = JSON.parse(event.data);
      //   addEvents([parseTransaction(data)]);
      // };
      // ws.onerror = (error) => {
      //   console.error('WebSocket error:', error);
      //   setApiConnected(false);
      // };
      // ws.onopen = () => setApiConnected(true);
      // ws.onclose = () => setApiConnected(false);
      // return () => ws.close();
    }
  }, [apiMode, addEvents, setEventsPerSecond, setApiConnected]);
  
  return { apiMode, apiConnected };
}
