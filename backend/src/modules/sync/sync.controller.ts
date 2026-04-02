import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SyncService } from './sync.service';
import { SyncPushDto } from './dto/sync-push.dto';
import { SyncPullDto } from './dto/sync-pull.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Sync')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('sync')
export class SyncController {
  constructor(private syncService: SyncService) {}

  @Post('push')
  @ApiOperation({ summary: '推送本地变更到服务端' })
  async push(
    @CurrentUser('id') userId: string,
    @Body() dto: SyncPushDto,
  ) {
    return this.syncService.pushChanges(userId, dto);
  }

  @Post('pull')
  @ApiOperation({ summary: '从服务端拉取变更' })
  async pull(
    @CurrentUser('id') userId: string,
    @Body() dto: SyncPullDto,
  ) {
    return this.syncService.pullChanges(userId, dto.lastPulledAt);
  }
}
