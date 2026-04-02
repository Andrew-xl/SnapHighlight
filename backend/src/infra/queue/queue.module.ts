import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { QueueService, QUEUE_NAMES } from './queue.service';

@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST || '127.0.0.1',
        port: parseInt(process.env.REDIS_PORT || '6379'),
        password: process.env.REDIS_PASSWORD || undefined,
      },
    }),
    BullModule.registerQueue(
      { name: QUEUE_NAMES.ASSET_PROCESSING },
      { name: QUEUE_NAMES.SYNC_RETRY },
    ),
  ],
  providers: [QueueService],
  exports: [QueueService],
})
export class QueueModule {}
