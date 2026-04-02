import { Injectable, Logger } from '@nestjs/common';
import OSS from 'ali-oss';

export interface UploadPolicy {
  objectKey: string;
  policy: string;
  signature: string;
  accessKeyId: string;
  host: string;
  expire: number;
}

@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);
  private client: OSS;

  constructor() {
    this.client = new OSS({
      region: process.env.OSS_REGION || 'oss-cn-beijing',
      accessKeyId: process.env.OSS_ACCESS_KEY_ID || '',
      accessKeySecret: process.env.OSS_ACCESS_KEY_SECRET || '',
      bucket: process.env.OSS_BUCKET || 'snaphighlight-dev',
    });
  }

  /**
   * 生成 objectKey
   * 格式: snaphighlight/{userId}/{yyyyMMdd}/{assetType}/{timestamp}_{random}.{ext}
   */
  buildObjectKey(
    userId: string,
    assetType: 'original' | 'marked' | 'thumbnail',
    extension: string,
  ): string {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);

    return `snaphighlight/${userId}/${dateStr}/${assetType}/${timestamp}_${random}.${extension}`;
  }

  /**
   * 生成上传签名
   */
  async createUploadPolicy(
    objectKey: string,
    mimeType: string,
  ): Promise<UploadPolicy> {
    const expire = Math.floor(Date.now() / 1000) + 3600; // 1小时后过期
    const policy = this.client.getPolicySignature(objectKey, expire);

    return {
      objectKey,
      policy: policy.policy,
      signature: policy.signature,
      accessKeyId: policy.AccessKeyId,
      host: `https://${process.env.OSS_BUCKET}.${process.env.OSS_ENDPOINT?.replace('https://', '')}`,
      expire,
    };
  }

  /**
   * 构建公开访问 URL
   */
  buildPublicUrl(objectKey: string): string {
    const baseUrl = process.env.OSS_PUBLIC_BASE_URL || `https://${process.env.OSS_BUCKET}.${process.env.OSS_ENDPOINT?.replace('https://', '')}`;
    return `${baseUrl}/${objectKey}`;
  }

  /**
   * 校验 objectKey 归属
   */
  validateObjectKeyOwner(objectKey: string, userId: string): boolean {
    const expectedPrefix = `snaphighlight/${userId}/`;
    return objectKey.startsWith(expectedPrefix);
  }
}
