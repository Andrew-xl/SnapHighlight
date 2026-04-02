import { IsOptional, IsDateString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class SyncPullDto {
  @ApiPropertyOptional({ description: '上次拉取时间' })
  @IsOptional()
  @IsDateString()
  lastPulledAt?: string;
}
