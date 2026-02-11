import type { ApiMode } from "@/types/api";

/**
 * Determines the API mode based on environment configuration
 * Falls back to seed mode if HELIUS_API_KEY is not configured
 */
export function getApiMode(): ApiMode {
  const apiKey = process.env.NEXT_PUBLIC_HELIUS_API_KEY || process.env.HELIUS_API_KEY;
  return apiKey && apiKey.trim() !== "" ? "helius" : "seed";
}

/**
 * Gets the Helius API key from environment
 * Returns null if not configured
 */
export function getHeliusApiKey(): string | null {
  const apiKey = process.env.NEXT_PUBLIC_HELIUS_API_KEY || process.env.HELIUS_API_KEY;
  return apiKey && apiKey.trim() !== "" ? apiKey : null;
}

/**
 * Validates if Helius API is configured
 */
export function isHeliusConfigured(): boolean {
  return getApiMode() === "helius";
}
