/**
 * Environment variable utilities
 * Provides type-safe access to environment variables
 */

export const env = {
  helius: {
    apiKey: process.env.NEXT_PUBLIC_HELIUS_API_KEY || process.env.HELIUS_API_KEY || "",
  },
  isDevelopment: process.env.NODE_ENV === "development",
  isProduction: process.env.NODE_ENV === "production",
} as const;

/**
 * Validates required environment variables
 * Logs warnings for missing optional variables
 */
export function validateEnv(): void {
  if (!env.helius.apiKey && env.isDevelopment) {
    console.warn(
      "⚠️  HELIUS_API_KEY not configured. Running in seed mode. " +
      "Add HELIUS_API_KEY to .env.local for full functionality."
    );
  }
}
