import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

export const QUEUE_NAMES = {
  ASSET_PROCESSING: 'asset-processing',
  SYNC_RETRY: 'sync-retry',
} as const;

@Injectable()
export class QueueService {
  private readonly logger = new Logger(QueueService.name);

  constructor(
    @InjectQueue(QUEUE_NAMES.ASSET_PROCESSING) private assetQueue: Queue,
    @InjectQueue(QUEUE_NAMES.SYNC_RETRY) private syncQueue: Queue,
  ) {}

  async addAssetProcessingJob(data: {
    assetId: string;
    userId: string;
    assetType: string;
  }): Promise<void> {
    await this.assetQueue.add('process', data, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 1000,
      },
    });
    this.logger.log(`Added asset processing job for asset: ${data.assetId}`);
  }

  async addSyncRetryJob(data: {
    userId: string;
    syncType: 'push' | 'pull';
  }): Promise<void> {
    await this.syncQueue.add('retry', data, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000,
      },
    });
    this.logger.log(`Added sync retry job for user: ${data.userId}`);
  }
}
