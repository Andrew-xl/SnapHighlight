import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { AssetRepository } from './asset.repository';
import { StorageService } from '../../infra/storage/storage.service';
import { UploadPolicyDto } from './dto/upload-policy.dto';
import { UploadCompleteDto } from './dto/upload-complete.dto';

@Injectable()
export class AssetService {
  constructor(
    private assetRepository: AssetRepository,
    private storageService: StorageService,
  ) {}

  /**
   * 创建上传签名
   */
  async createUploadPolicy(userId: string, dto: UploadPolicyDto) {
    // 生成 objectKey
    const assetTypeMap = {
      ORIGINAL: 'original',
      MARKED: 'marked',
      THUMBNAIL: 'thumbnail',
    };

    const ext = dto.fileName.split('.').pop() || 'jpg';
    const objectKey = this.storageService.buildObjectKey(
      userId,
      assetTypeMap[dto.assetType],
      ext,
    );

    // 生成签名
    const policy = await this.storageService.createUploadPolicy(objectKey, dto.mimeType);

    return {
      objectKey,
      policy: policy.policy,
      signature: policy.signature,
      accessKeyId: policy.accessKeyId,
      host: policy.host,
      expire: policy.expire,
    };
  }

  /**
   * 确认上传完成
   */
  async completeUpload(userId: string, dto: UploadCompleteDto) {
    // 校验 objectKey 归属
    if (!this.storageService.validateObjectKeyOwner(dto.objectKey, userId)) {
      throw new BadRequestException('无效的 Object Key');
    }

    // 保存资产记录
    const asset = await this.assetRepository.create({
      user: { connect: { id: userId } },
      bucket: process.env.OSS_BUCKET || '',
      objectKey: dto.objectKey,
      url: dto.url,
      mimeType: dto.mimeType,
      size: dto.size,
      width: dto.width,
      height: dto.height,
      assetType: dto.assetType,
    });

    return asset;
  }

  /**
   * 获取资源详情
   */
  async getAssetById(userId: string, assetId: string) {
    const asset = await this.assetRepository.findById(assetId);

    if (!asset) {
      throw new NotFoundException('资源不存在');
    }

    if (asset.userId !== userId) {
      throw new BadRequestException('无权访问此资源');
    }

    return asset;
  }
}
