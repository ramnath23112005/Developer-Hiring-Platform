import Redis from 'ioredis';

const globalForRedis = globalThis as unknown as { redis: Redis | undefined };

export const redis =
  globalForRedis.redis ??
  new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
    maxRetriesPerRequest: 3,
    retryStrategy(times) {
      if (times > 3) return null;
      return Math.min(times * 200, 2000);
    },
  });

if (process.env.NODE_ENV !== 'production') globalForRedis.redis = redis;

export const CACHE_KEYS = {
  CHALLENGES_LIST: 'challenges:list',
  CHALLENGE: (id: string) => `challenge:${id}`,
  CONTEST: (id: string) => `contest:${id}`,
  LEADERBOARD: (contestId: string) => `leaderboard:${contestId}`,
  USER: (id: string) => `user:${id}`,
  RATE_LIMIT: (ip: string) => `ratelimit:${ip}`,
};

export async function getCachedOrFetch<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttl = 300,
): Promise<T> {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);
  const data = await fetcher();
  await redis.setex(key, ttl, JSON.stringify(data));
  return data;
}

export async function invalidateCache(pattern: string) {
  const keys = await redis.keys(pattern);
  if (keys.length > 0) await redis.del(...keys);
}

export default redis;
