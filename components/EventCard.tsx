'use client';

import { memo } from 'react';
import { cn } from '@/lib/utils';
import { SolanaEvent } from '@/types/eventStream';

type EventType = 'transfer' | 'swap' | 'mint' | 'burn' | 'stake' | 'unstake' | 'nft' | 'nft_mint' | 'vote' | 'unknown';

interface EventCardProps {
  event: SolanaEvent;
  className?: string;
  onClick?: (event: SolanaEvent) => void;
}

// Type-based color accents using design system
const typeColors: Record<EventType, string> = {
  transfer: 'border-l-blue-500 bg-blue-500/5 dark:bg-blue-500/10',
  swap: 'border-l-purple-500 bg-purple-500/5 dark:bg-purple-500/10',
  mint: 'border-l-green-500 bg-green-500/5 dark:bg-green-500/10',
  burn: 'border-l-red-500 bg-red-500/5 dark:bg-red-500/10',
  stake: 'border-l-amber-500 bg-amber-500/5 dark:bg-amber-500/10',
  unstake: 'border-l-orange-500 bg-orange-500/5 dark:bg-orange-500/10',
  nft: 'border-l-pink-500 bg-pink-500/5 dark:bg-pink-500/10',
  nft_mint: 'border-l-pink-500 bg-pink-500/5 dark:bg-pink-500/10',
  vote: 'border-l-cyan-500 bg-cyan-500/5 dark:bg-cyan-500/10',
  unknown: 'border-l-muted-foreground/30 bg-muted/30',
};

const typeLabels: Record<EventType, string> = {
  transfer: 'Transfer',
  swap: 'Swap',
  mint: 'Mint',
  burn: 'Burn',
  stake: 'Stake',
  unstake: 'Unstake',
  nft: 'NFT',
  nft_mint: 'NFT Mint',
  vote: 'Vote',
  unknown: 'Unknown',
};

// Truncate address/signature for display
const truncateHash = (hash: string, startChars = 4, endChars = 4): string => {
  if (hash.length <= startChars + endChars) return hash;
  return `${hash.slice(0, startChars)}...${hash.slice(-endChars)}`;
};

// Format amount with proper decimals and abbreviations
const formatAmount = (amount: number): string => {
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toFixed(2)}B`;
  }
  if (amount >= 1_000_000) {
    return `${(amount / 1_000_000).toFixed(2)}M`;
  }
  if (amount >= 1_000) {
    return `${(amount / 1_000).toFixed(2)}K`;
  }
  if (amount >= 1) {
    return amount.toFixed(2);
  }
  return amount.toFixed(6);
};

// Format relative time (timestamp is in seconds)
const formatRelativeTime = (timestamp: number): string => {
  const seconds = Math.floor(Date.now() / 1000 - timestamp);
  
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
};

export const EventCard = memo(({ event, className, onClick }: EventCardProps) => {
  const colorClass = typeColors[event.type] || typeColors.unknown;

  return (
    <div
      onClick={() => onClick?.(event)}
      className={cn(
        'relative overflow-hidden rounded-lg border border-border/50',
        'border-l-4 p-3 backdrop-blur-sm',
        'transition-all duration-300 hover:shadow-md hover:scale-[1.02]',
        'hover:border-border',
        onClick && 'cursor-pointer hover:shadow-lg active:scale-[0.98]',
        colorClass,
        className
      )}
    >
      {/* Header: Type and Time */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
          {typeLabels[event.type]}
        </span>
        <span className="text-xs text-muted-foreground">
          {formatRelativeTime(event.timestamp)}
        </span>
      </div>

      {/* Signature */}
      <div className="mb-2">
        <p className="text-xs text-muted-foreground mb-0.5">Signature</p>
        <p className="font-mono text-xs text-foreground/80">
          {truncateHash(event.signature, 6, 6)}
        </p>
      </div>

      {/* From/To Addresses */}
      {(event.from || event.to) && (
        <div className="grid grid-cols-2 gap-2 mb-2">
          {event.from && (
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">From</p>
              <p className="font-mono text-xs text-foreground/80">
                {truncateHash(event.from)}
              </p>
            </div>
          )}
          {event.to && (
            <div>
              <p className="text-xs text-muted-foreground mb-0.5">To</p>
              <p className="font-mono text-xs text-foreground/80">
                {truncateHash(event.to)}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Amount */}
      {event.amount !== undefined && (
        <div className="flex items-baseline justify-between pt-2 border-t border-border/30">
          <span className="text-xs text-muted-foreground">Amount</span>
          <span className="font-semibold text-sm text-foreground">
            {formatAmount(event.amount)}
            {event.token && (
              <span className="ml-1 text-xs text-muted-foreground">
                {event.token}
              </span>
            )}
          </span>
        </div>
      )}
    </div>
  );
});

EventCard.displayName = 'EventCard';
