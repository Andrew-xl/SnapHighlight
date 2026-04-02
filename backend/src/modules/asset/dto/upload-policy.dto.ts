import { IsString, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UploadPolicyDto {
  @ApiProperty({ description: '文件名' })
  @IsString()
  fileName: string;

  @ApiProperty({ description: 'MIME 类型' })
  @IsString()
  mimeType: string;

  @ApiProperty({ enum: ['ORIGINAL', 'MARKED', 'THUMBNAIL'], description: '资源类型' })
  @IsEnum(['ORIGINAL', 'MARKED', 'THUMBNAIL'])
  assetType: 'ORIGINAL' | 'MARKED' | 'THUMBNAIL';
}
