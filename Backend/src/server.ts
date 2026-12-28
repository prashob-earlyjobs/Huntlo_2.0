import { createServer } from 'node:http';

import { createApp } from './app.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { getEnv } from './config/env.js';
import { getLogger } from './config/logger.js';
import { attachWebSocketServer } from './realtime/server.js';
import { startHcgGmailChangeStream } from './realtime/hcg-gmail-change-stream.js';
import { startHcgZohoChangeStream } from './realtime/hcg-zoho-change-stream.js';
import { startHcgOutlookChangeStream } from './realtime/hcg-outlook-change-stream.js';
import { startHcgWhatsappChangeStream } from './realtime/hcg-whatsapp-change-stream.js';
import { startHcgHunarChangeStream } from './realtime/hcg-hunar-change-stream.js';
import { startHcgZyvkaChangeStream } from './realtime/hcg-zyvka-change-stream.js';
import { startCampaignCallSync } from './modules/vocallabs/campaign-call-sync.service.js';
import { stopRealtimeRedisBridge } from './realtime/redis-bridge.js';
import { registerProcessHandlers, shutdownGracefully } from './shared/process/handlers.js';

async function startServer(): Promise<void> {
  registerProcessHandlers('huntlo-api');

  const logger = getLogger();
  const env = getEnv();

  await connectDatabase();

  const app = createApp();
  const httpServer = createServer(app);
  const realtime = attachWebSocketServer(httpServer);
  const stopHcgGmailChangeStream = startHcgGmailChangeStream();
  const stopHcgZohoChangeStream = startHcgZohoChangeStream();
  const stopHcgOutlookChangeStream = startHcgOutlookChangeStream();
  const stopHcgWhatsappChangeStream = startHcgWhatsappChangeStream();
  const stopHcgHunarChangeStream = startHcgHunarChangeStream();
  const stopHcgZyvkaChangeStream = startHcgZyvkaChangeStream();
  startCampaignCallSync();

  await new Promise<void>((resolve) => {
    httpServer.listen(env.PORT, () => {
      logger.info({ port: env.PORT, env: env.APP_ENV }, 'Huntlo API server listening');
      resolve();
    });
  });

  const shutdownSignals: NodeJS.Signals[] = ['SIGINT', 'SIGTERM'];
  for (const signal of shutdownSignals) {
    process.on(signal, () => {
      void shutdownGracefully('huntlo-api', async () => {
        await new Promise<void>((resolve, reject) => {
          httpServer.close((error) => {
            if (error) reject(error);
            else resolve();
          });
        });

        if (realtime) {
          await realtime.close();
        }

        await stopHcgGmailChangeStream();
        await stopHcgZohoChangeStream();
        await stopHcgOutlookChangeStream();
        await stopHcgWhatsappChangeStream();
        await stopHcgHunarChangeStream();
        await stopHcgZyvkaChangeStream();
        await stopRealtimeRedisBridge();
        await disconnectDatabase();
      });
    });
  }
}

startServer().catch((error) => {
  getLogger().fatal({ err: error }, 'Failed to start API server');
  process.exit(1);
});
