import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppConfigModule } from './config/app.config';
import { DatabaseConfigModule } from './config/database.config';
import { AuthConfigModule } from './config/auth.config';
import { RedisConfigModule } from './config/redis.config';
import { StorageConfigModule } from './config/storage.config';
import { PrismaModule } from './infra/prisma/prisma.module';
import { RedisModule } from './infra/redis/redis.module';
import { QueueModule } from './infra/queue/queue.module';
import { StorageModule } from './infra/storage/storage.module';

// 模块
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { SessionModule } from './modules/session/session.module';
import { CaptureModule } from './modules/capture/capture.module';
import { MarkModule } from './modules/mark/mark.module';
import { AssetModule } from './modules/asset/asset.module';
import { SyncModule } from './modules/sync/sync.module';

@Module({
  imports: [
    // 配置模块
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    AppConfigModule,
    DatabaseConfigModule,
    AuthConfigModule,
    RedisConfigModule,
    StorageConfigModule,

    // 基础设施模块
    PrismaModule,
    RedisModule,
    QueueModule,
    StorageModule,

    // 业务模块
    AuthModule,
    UserModule,
    SessionModule,
    CaptureModule,
    MarkModule,
    AssetModule,
    SyncModule,
  ],
})
export class AppModule {}
