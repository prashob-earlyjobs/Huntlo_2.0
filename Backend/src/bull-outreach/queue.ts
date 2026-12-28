import { Queue } from 'bullmq';

import { getLogger } from '../config/logger.js';
import { getBullConnection } from './redis.js';

export const OUTREACH_QUEUE_NAME = 'huntlo-outreach';

const REDIS_READY_TIMEOUT_MS = 3_000;

let queue: Queue | null = null;

export function getOutreachQueue(): Queue {
  if (queue) return queue;
  queue = new Queue(OUTREACH_QUEUE_NAME, {
    // Fail at once when Redis drops instead of holding commands until it returns.
    connection: { ...getBullConnection(), enableOfflineQueue: false },
  });
  queue.on('error', (err) => {
    getLogger().warn({ err, component: 'bull-outreach-queue' }, 'Outreach queue Redis error');
  });
  return queue;
}

/**
 * BullMQ waits forever for a first connection. Callers put a job back to
 * `pending` when a push fails, so give up here and let cron retry it.
 */
async function waitForRedis(): Promise<void> {
  let timer: NodeJS.Timeout | undefined;
  try {
    await Promise.race([
      getOutreachQueue().waitUntilReady(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new Error('Redis is not reachable')),
          REDIS_READY_TIMEOUT_MS
        );
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

export async function pushToQueue(mongoJobId: string): Promise<void> {
  await waitForRedis();
  // Mongo + cron owns retry policy (up to 5). BullMQ should run once per push;
  // a stable jobId would block re-queue after Redis marks the job failed.
  await getOutreachQueue().add(
    'run',
    { mongoJobId },
    {
      jobId: `${mongoJobId}-${Date.now()}`,
      removeOnComplete: 1000,
      removeOnFail: 2000,
      attempts: 1,
    }
  );
}

export async function closeOutreachQueue(): Promise<void> {
  if (!queue) return;
  await queue.close();
  queue = null;
}
