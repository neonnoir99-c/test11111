/**
 * Event stream data types
 */

export interface EventStreamData {
  tps: number;
  totalEvents: number;
  lastUpdated: number;
  isConnected: boolean;
}

export type EventType = 'transfer' | 'swap' | 'stake' | 'unstake' | 'mint' | 'burn' | 'nft' | 'nft_mint' | 'vote' | 'unknown';

export type EventStatus = 'confirmed' | 'finalized' | 'processed' | 'success' | 'failed';

export interface SolanaEvent {
  // Core fields (required)
  signature: string;
  timestamp: number;
  type: EventType;
  
  // Common optional fields
  id?: string;
  program?: string;
  status?: EventStatus;
  fee?: number;
  slot?: number;
  blockTime?: number;
  success?: boolean;
  metadata?: Record<string, any>;
  
  // Transfer fields
  from?: string;
  to?: string;
  token?: string;
  amount?: number;
  
  // Swap fields
  tokenIn?: string;
  tokenOut?: string;
  amountOut?: number;
  
  // NFT fields
  collection?: string;
  price?: number;
  
  // Stake fields
  validator?: string;
  
  // Vote fields
  proposal?: string;
  votePower?: number;
}

export interface EventStreamConfig {
  updateInterval?: number;
  maxEvents?: number;
  enableReconnect?: boolean;
  reconnectDelay?: number;
}
