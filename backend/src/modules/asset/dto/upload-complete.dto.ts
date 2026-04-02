import { IsString, IsOptional, IsNumber, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UploadCompleteDto {
  @ApiProperty({ description: 'OSS Object Key' })
  @IsString()
  objectKey: string;

  @ApiProperty({ description: '资源 URL' })
  @IsString()
  url: string;

  @ApiPropertyOptional({ description: 'MIME 类型' })
  @IsOptional()
  @IsString()
  mimeType?: string;

  @ApiPropertyOptional({ description: '文件大小' })
  @IsOptional()
  @IsNumber()
  size?: number;

  @ApiPropertyOptional({ description: '宽度' })
  @IsOptional()
  @IsNumber()
  width?: number;

  @ApiPropertyOptional({ description: '高度' })
  @IsOptional()
  @IsNumber()
  height?: number;

  @ApiProperty({ enum: ['ORIGINAL', 'MARKED', 'THUMBNAIL'], description: '资源类型' })
  @IsEnum(['ORIGINAL', 'MARKED', 'THUMBNAIL'])
  assetType: 'ORIGINAL' | 'MARKED' | 'THUMBNAIL';
}
