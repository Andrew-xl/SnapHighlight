import { IsOptional, IsArray, ValidateNested, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

class SessionChangeDto {
  id: string;
  title?: string;
  startedAt: string;
  endedAt: string;
  deleted?: boolean;
}

class CaptureChangeDto {
  id: string;
  sessionId: string;
  sourceType: string;
  capturedAt: string;
  originalAssetId?: string;
  markedAssetId?: string;
  deleted?: boolean;
}

class MarkChangeDto {
  captureId: string;
  strokeDataJson: object;
  color?: string;
  lineWidth?: number;
  deleted?: boolean;
}

export class SyncPushDto {
  @ApiPropertyOptional({ description: '会话变更' })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SessionChangeDto)
  sessions?: SessionChangeDto[];

  @ApiPropertyOptional({ description: 'Capture 变更' })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CaptureChangeDto)
  captures?: CaptureChangeDto[];

  @ApiPropertyOptional({ description: '标记变更' })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MarkChangeDto)
  marks?: MarkChangeDto[];

  @ApiPropertyOptional({ description: '删除的实体 IDs' })
  @IsOptional()
  deletedIds?: { type: string; id: string }[];
}
