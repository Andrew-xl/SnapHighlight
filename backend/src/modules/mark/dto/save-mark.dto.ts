import { IsOptional, IsString, IsNumber, IsObject } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SaveMarkDto {
  @ApiProperty({ description: '标记轨迹数据 JSON' })
  @IsObject()
  strokeDataJson: object;

  @ApiPropertyOptional({ description: '标记颜色', example: '#FF5733' })
  @IsOptional()
  @IsString()
  color?: string;

  @ApiPropertyOptional({ description: '线条宽度', example: 3 })
  @IsOptional()
  @IsNumber()
  lineWidth?: number;

  @ApiPropertyOptional({ description: '标记图资源 ID' })
  @IsOptional()
  @IsString()
  markedAssetId?: string;
}
