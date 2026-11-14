import mongoose from "mongoose";

/**
 * MongoDB connection (cached across hot reloads / serverless invocations).
 *
 * - Production / normal dev: set MONGODB_URI (MongoDB Atlas connection string) in .env.
 * - Local dev without a URI: if USE_MEMORY_DB=true, an ephemeral in-memory MongoDB
 *   (mongodb-memory-server) is started instead. Data is lost when the dev server stops.
 *
 * On first connection to an empty database the seed data (src/lib/seed.ts) is loaded,
 * unless AUTO_SEED=false.
 */

interface Cache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  seeded: Promise<void> | null;
}

const g = globalThis as unknown as { __tbeMongo?: Cache };
const cache: Cache = g.__tbeMongo ?? (g.__tbeMongo = { conn: null, promise: null, seeded: null });

async function resolveUri(): Promise<string> {
  const uri = process.env.MONGODB_URI;
  if (uri) return uri;
  if (process.env.USE_MEMORY_DB === "true" && process.env.NODE_ENV !== "production") {
    // One server per process (survives hot reloads). First start on Windows can be slow.
    const g = globalThis as unknown as { __tbeMemUri?: Promise<string> };
    g.__tbeMemUri ??= import("mongodb-memory-server").then(async ({ MongoMemoryServer }) => {
      const server = await MongoMemoryServer.create({ instance: { launchTimeout: 120_000 } });
      console.log("[db] Using in-memory MongoDB (data is not persisted)");
      return server.getUri("the-bengal-eye");
    });
    try {
      return await g.__tbeMemUri;
    } catch (err) {
      g.__tbeMemUri = undefined;
      throw err;
    }
  }
  throw new Error(
    "MONGODB_URI is not set. Add your MongoDB Atlas connection string to .env (see .env.example).",
  );
}

export async function connectDB(): Promise<typeof mongoose> {
  if (cache.conn) {
    await cache.seeded;
    return cache.conn;
  }
  if (!cache.promise) {
    cache.promise = resolveUri().then((uri) =>
      mongoose.connect(uri, {
        dbName: process.env.MONGODB_DB || undefined,
        bufferCommands: false,
        serverSelectionTimeoutMS: 10000,
      }),
    );
  }
  try {
    cache.conn = await cache.promise;
  } catch (err) {
    cache.promise = null;
    throw err;
  }
  if (!cache.seeded) {
    cache.seeded =
      process.env.AUTO_SEED === "false"
        ? Promise.resolve()
        : import("./seed").then(async (m) => {
            await m.seedIfEmpty();
          }).catch((err) => {
            cache.seeded = null;
            console.error("[db] auto-seed failed", err);
          });
  }
  await cache.seeded;
  return cache.conn;
}
