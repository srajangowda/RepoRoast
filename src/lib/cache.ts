import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const TTL_SECONDS = 60 * 60 * 24; // 24 hours

interface MemoryEntry<T> {
  value: T;
  expiresAt: number;
}

const globalForCache = globalThis as unknown as {
  __repoRoastCache?: Map<string, MemoryEntry<unknown>>;
  __repoRoastRateLimits?: Map<string, { count: number; resetAt: number }>;
};

const memoryCache =
  globalForCache.__repoRoastCache ??
  (globalForCache.__repoRoastCache = new Map<string, MemoryEntry<unknown>>());

const memoryRateLimits =
  globalForCache.__repoRoastRateLimits ??
  (globalForCache.__repoRoastRateLimits = new Map<
    string,
    { count: number; resetAt: number }
  >());

let redisClient: Redis | null = null;
let upstashRatelimit: Ratelimit | null = null;

function getRedis(): Redis | null {
  if (redisClient) return redisClient;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    redisClient = new Redis({ url, token });
    return redisClient;
  }
  return null;
}

function getRatelimiter(): Ratelimit | null {
  if (upstashRatelimit) return upstashRatelimit;
  const redis = getRedis();
  if (!redis) return null;
  upstashRatelimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(20, "1 m"),
    analytics: true,
    prefix: "reporoast:rl",
  });
  return upstashRatelimit;
}

export async function getCached<T>(key: string): Promise<T | null> {
  const redis = getRedis();
  if (redis) {
    try {
      const val = await redis.get<T>(key);
      return val ?? null;
    } catch {
      // Fall back to memory cache if Redis errors
    }
  }

  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    memoryCache.delete(key);
    return null;
  }
  return entry.value as T;
}

export async function setCached<T>(
  key: string,
  value: T,
  ttlSeconds: number = TTL_SECONDS
): Promise<void> {
  const redis = getRedis();
  if (redis) {
    try {
      await redis.set(key, value, { ex: ttlSeconds });
      return;
    } catch {
      // Fall back to memory cache if Redis errors
    }
  }

  memoryCache.set(key, {
    value,
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
}

export async function deleteCached(key: string): Promise<void> {
  const redis = getRedis();
  if (redis) {
    try {
      await redis.del(key);
    } catch {
      // ignore
    }
  }
  memoryCache.delete(key);
}

export async function checkRateLimit(identifier: string): Promise<{
  success: boolean;
  remaining: number;
  resetInSeconds: number;
}> {
  const limiter = getRatelimiter();
  if (limiter) {
    try {
      const res = await limiter.limit(identifier);
      return {
        success: res.success,
        remaining: res.remaining,
        resetInSeconds: Math.max(1, Math.ceil((res.reset - Date.now()) / 1000)),
      };
    } catch {
      // Fall back to in-memory rate limit
    }
  }

  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxRequests = 20;
  const existing = memoryRateLimits.get(identifier);

  if (!existing || now > existing.resetAt) {
    memoryRateLimits.set(identifier, { count: 1, resetAt: now + windowMs });
    return { success: true, remaining: maxRequests - 1, resetInSeconds: 60 };
  }

  if (existing.count >= maxRequests) {
    return {
      success: false,
      remaining: 0,
      resetInSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return {
    success: true,
    remaining: maxRequests - existing.count,
    resetInSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
  };
}
