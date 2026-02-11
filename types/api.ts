/**
 * API-related type definitions
 */

export type ApiMode = "helius" | "seed";

export interface ApiConfig {
  mode: ApiMode;
  apiKey?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
