/**
 * Runtime environment checks. Called once at server start (src/instrumentation.ts) so a
 * misconfigured UAT/production deployment fails fast with a clear message instead of
 * erroring on the first request.
 */

/** "production" | "uat" | "development". Only "production" may be indexed by search engines. */
export function siteEnv(): string {
  return (process.env.SITE_ENV || (process.env.NODE_ENV === "production" ? "uat" : "development")).toLowerCase();
}

export function isIndexable(): boolean {
  return siteEnv() === "production";
}

export function validateEnv(): void {
  if (process.env.NODE_ENV !== "production") return;
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!process.env.MONGODB_URI) errors.push("MONGODB_URI is not set (MongoDB Atlas connection string).");
  if (process.env.USE_MEMORY_DB === "true") warnings.push("USE_MEMORY_DB is ignored in production builds.");

  const secret = process.env.AUTH_SECRET || "";
  if (secret.length < 32 || secret === "change-me") {
    errors.push("AUTH_SECRET must be a random string of at least 32 characters.");
  }
  if (!process.env.NEXT_PUBLIC_SITE_URL) warnings.push("NEXT_PUBLIC_SITE_URL is not set; sitemap/RSS/OG links will use localhost.");
  if (!process.env.SEED_ADMIN_PASSWORD) {
    warnings.push("SEED_ADMIN_PASSWORD is not set; a newly seeded admin gets the demo password — change it after first login.");
  }

  for (const w of warnings) console.warn(`[env] ${w}`);
  if (errors.length) {
    throw new Error(`[env] Invalid configuration:\n- ${errors.join("\n- ")}\nSee .env.example.`);
  }
  console.log(`[env] OK (SITE_ENV=${siteEnv()}, indexing ${isIndexable() ? "allowed" : "blocked"})`);
}
