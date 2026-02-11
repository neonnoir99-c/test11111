'use client';

import { X, ChevronDown, ChevronRight, Copy, CheckCircle2, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { SolanaEvent } from '@/types/eventStream';

interface DetailDrawerProps {
  event: SolanaEvent | null;
  isOpen: boolean;
  onClose: () => void;
}

export function DetailDrawer({ event, isOpen, onClose }: DetailDrawerProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['overview', 'metadata']));
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!event) return null;

  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(section)) {
        next.delete(section);
      } else {
        next.add(section);
      }
      return next;
    });
  };

  const copyToClipboard = async (text: string, field: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return {
      full: date.toLocaleString(),
      relative: getRelativeTime(timestamp)
    };
  };

  const getRelativeTime = (timestamp: number) => {
    const seconds = Math.floor(Date.now() / 1000 - timestamp);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const formatAmount = (lamports: number) => {
    const sol = lamports / 1e9;
    return {
      sol: sol.toFixed(9),
      lamports: lamports.toLocaleString()
    };
  };

  const truncateHash = (hash: string, start = 8, end = 8) => {
    if (hash.length <= start + end) return hash;
    return `${hash.slice(0, start)}...${hash.slice(-end)}`;
  };

  const getExplorerUrl = (signature: string) => {
    return `https://explorer.solana.com/tx/${signature}`;
  };

  const time = formatTimestamp(event.timestamp);
  const amount = event.amount ? formatAmount(event.amount) : null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-background/80 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[600px] bg-background border-l border-border z-50 shadow-2xl transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border bg-muted/30">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold text-foreground mb-1">Transaction Details</h2>
              <p className="text-sm text-muted-foreground truncate">
                {event.signature}
              </p>
            </div>
            <button
              onClick={onClose}
              className="ml-4 p-2 rounded-lg hover:bg-muted transition-colors flex-shrink-0"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Overview Section */}
            <section>
              <button
                onClick={() => toggleSection('overview')}
                className="flex items-center justify-between w-full mb-4 group"
              >
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  {expandedSections.has('overview') ? (
                    <ChevronDown className="w-5 h-5 text-primary" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  )}
                  Overview
                </h3>
              </button>

              {expandedSections.has('overview') && (
                <div className="space-y-4 pl-7">
                  {/* Event Type */}
                  <div className="flex items-start justify-between">
                    <span className="text-sm text-muted-foreground">Event Type</span>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        event.type === 'transfer' ? 'bg-blue-500/20 text-blue-400' :
                        event.type === 'swap' ? 'bg-purple-500/20 text-purple-400' :
                        event.type === 'stake' ? 'bg-green-500/20 text-green-400' :
                        'bg-orange-500/20 text-orange-400'
                      }`}>
                        {event.type.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Signature */}
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-sm text-muted-foreground">Signature</span>
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-mono text-foreground">
                        {truncateHash(event.signature, 12, 12)}
                      </code>
                      <button
                        onClick={() => copyToClipboard(event.signature, 'signature')}
                        className="p-1 hover:bg-muted rounded transition-colors"
                        title="Copy signature"
                      >
                        {copiedField === 'signature' ? (
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4 text-muted-foreground" />
                        )}
                      </button>
                      <a
                        href={getExplorerUrl(event.signature)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 hover:bg-muted rounded transition-colors"
                        title="View on Solana Explorer"
                      >
                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      </a>
                    </div>
                  </div>

                  {/* Timestamp */}
                  <div className="flex items-start justify-between">
                    <span className="text-sm text-muted-foreground">Time</span>
                    <div className="text-right">
                      <div className="text-sm font-medium text-foreground">{time.full}</div>
                      <div className="text-xs text-muted-foreground">{time.relative}</div>
                    </div>
                  </div>

                  {/* From Address */}
                  {event.from && (
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-sm text-muted-foreground">From</span>
                      <div className="flex items-center gap-2">
                        <code className="text-xs font-mono text-foreground">
                          {truncateHash(event.from)}
                        </code>
                        <button
                          onClick={() => copyToClipboard(event.from!, 'from')}
                          className="p-1 hover:bg-muted rounded transition-colors"
                          title="Copy address"
                        >
                          {copiedField === 'from' ? (
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4 text-muted-foreground" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* To Address */}
                  {event.to && (
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-sm text-muted-foreground">To</span>
                      <div className="flex items-center gap-2">
                        <code className="text-xs font-mono text-foreground">
                          {truncateHash(event.to)}
                        </code>
                        <button
                          onClick={() => copyToClipboard(event.to!, 'to')}
                          className="p-1 hover:bg-muted rounded transition-colors"
                          title="Copy address"
                        >
                          {copiedField === 'to' ? (
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4 text-muted-foreground" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Amount */}
                  {amount && (
                    <div className="flex items-start justify-between">
                      <span className="text-sm text-muted-foreground">Amount</span>
                      <div className="text-right">
                        <div className="text-sm font-bold text-primary">{amount.sol} SOL</div>
                        <div className="text-xs text-muted-foreground">{amount.lamports} lamports</div>
                      </div>
                    </div>
                  )}

                  {/* Fee */}
                  {event.fee && (
                    <div className="flex items-start justify-between">
                      <span className="text-sm text-muted-foreground">Fee</span>
                      <div className="text-sm font-medium text-foreground">
                        {formatAmount(event.fee).sol} SOL
                      </div>
                    </div>
                  )}

                  {/* Status */}
                  {event.status && (
                    <div className="flex items-start justify-between">
                      <span className="text-sm text-muted-foreground">Status</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        event.status === 'confirmed' ? 'bg-green-500/20 text-green-400' :
                        event.status === 'finalized' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {event.status.toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Metadata Section */}
            {event.metadata && Object.keys(event.metadata).length > 0 && (
              <section>
                <button
                  onClick={() => toggleSection('metadata')}
                  className="flex items-center justify-between w-full mb-4 group"
                >
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    {expandedSections.has('metadata') ? (
                      <ChevronDown className="w-5 h-5 text-primary" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    )}
                    Metadata
                  </h3>
                </button>

                {expandedSections.has('metadata') && (
                  <div className="space-y-3 pl-7">
                    {Object.entries(event.metadata).map(([key, value]) => (
                      <div key={key} className="flex items-start justify-between gap-4">
                        <span className="text-sm text-muted-foreground capitalize">
                          {key.replace(/_/g, ' ')}
                        </span>
                        <div className="text-sm font-medium text-foreground text-right max-w-[300px] break-words">
                          {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Raw JSON Section */}
            <section>
              <button
                onClick={() => toggleSection('raw')}
                className="flex items-center justify-between w-full mb-4 group"
              >
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  {expandedSections.has('raw') ? (
                    <ChevronDown className="w-5 h-5 text-primary" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  )}
                  Raw JSON
                </h3>
              </button>

              {expandedSections.has('raw') && (
                <div className="pl-7">
                  <div className="relative">
                    <button
                      onClick={() => copyToClipboard(JSON.stringify(event, null, 2), 'raw')}
                      className="absolute top-3 right-3 p-2 bg-muted hover:bg-muted/80 rounded transition-colors z-10"
                      title="Copy JSON"
                    >
                      {copiedField === 'raw' ? (
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      ) : (
                        <Copy className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                    <pre className="bg-muted/50 border border-border rounded-lg p-4 overflow-x-auto text-xs font-mono text-foreground max-h-[500px] overflow-y-auto">
                      {JSON.stringify(event, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-border bg-muted/30">
            <button
              onClick={onClose}
              className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Close & Resume Lane
            </button>
          </div>
        </div>
      </div>
    </>
  );
}