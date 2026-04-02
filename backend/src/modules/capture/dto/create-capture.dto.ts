import { IsString, IsOptional, IsNumber, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCaptureDto {
  @ApiProperty({ enum: ['CAMERA', 'GALLERY'], description: '图片来源' })
  @IsString()
  sourceType: 'CAMERA' | 'GALLERY';

  @ApiProperty({ description: '拍摄/导入时间' })
  @IsDateString()
  capturedAt: string;

  @ApiPropertyOptional({ description: '宽度' })
  @IsOptional()
  @IsNumber()
  width?: number;

  @ApiPropertyOptional({ description: '高度' })
  @IsOptional()
  @IsNumber()
  height?: number;

  @ApiPropertyOptional({ description: '指定 Session ID，不指定则自动归组' })
  @IsOptional()
  @IsString()
  sessionId?: string;
}
