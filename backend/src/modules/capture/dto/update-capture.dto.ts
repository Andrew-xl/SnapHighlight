import { IsString, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateCaptureDto {
  @ApiPropertyOptional({ description: '原图资源 ID' })
  @IsOptional()
  @IsString()
  originalAssetId?: string;

  @ApiPropertyOptional({ description: '标记图资源 ID' })
  @IsOptional()
  @IsString()
  markedAssetId?: string;
}
