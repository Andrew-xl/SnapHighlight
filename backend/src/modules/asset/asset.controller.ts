import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AssetService } from './asset.service';
import { UploadPolicyDto } from './dto/upload-policy.dto';
import { UploadCompleteDto } from './dto/upload-complete.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Assets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('assets')
export class AssetController {
  constructor(private assetService: AssetService) {}

  @Post('upload-policy')
  @ApiOperation({ summary: '获取上传签名' })
  async createUploadPolicy(
    @CurrentUser('id') userId: string,
    @Body() dto: UploadPolicyDto,
  ) {
    return this.assetService.createUploadPolicy(userId, dto);
  }

  @Post('complete')
  @ApiOperation({ summary: '确认上传完成' })
  async completeUpload(
    @CurrentUser('id') userId: string,
    @Body() dto: UploadCompleteDto,
  ) {
    return this.assetService.completeUpload(userId, dto);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取资源详情' })
  async getAssetById(
    @CurrentUser('id') userId: string,
    @Param('id') assetId: string,
  ) {
    return this.assetService.getAssetById(userId, assetId);
  }
}
