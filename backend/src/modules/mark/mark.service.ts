import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { MarkRepository } from './mark.repository';
import { PrismaService } from '../../infra/prisma/prisma.service';
import { SaveMarkDto } from './dto/save-mark.dto';

@Injectable()
export class MarkService {
  constructor(
    private markRepository: MarkRepository,
    private prisma: PrismaService,
  ) {}

  /**
   * 保存标记
   */
  async saveMark(userId: string, captureId: string, dto: SaveMarkDto) {
    // 校验 capture 属于当前用户
    const capture = await this.prisma.capture.findUnique({
      where: { id: captureId },
    });

    if (!capture) {
      throw new NotFoundException('Capture 不存在');
    }

    if (capture.userId !== userId) {
      throw new ForbiddenException('无权操作此 Capture');
    }

    // Upsert mark
    const mark = await this.markRepository.upsert(captureId, {
      strokeDataJson: dto.strokeDataJson as any,
      color: dto.color,
      lineWidth: dto.lineWidth,
    });

    // 如果有标记图资源，更新 capture
    if (dto.markedAssetId) {
      await this.prisma.capture.update({
        where: { id: captureId },
        data: { markedAssetId: dto.markedAssetId },
      });
    }

    return mark;
  }

  /**
   * 获取 Capture 的标记
   */
  async getMarkByCaptureId(userId: string, captureId: string) {
    // 校验 capture 属于当前用户
    const capture = await this.prisma.capture.findUnique({
      where: { id: captureId },
    });

    if (!capture) {
      throw new NotFoundException('Capture 不存在');
    }

    if (capture.userId !== userId) {
      throw new ForbiddenException('无权操作此 Capture');
    }

    const mark = await this.markRepository.findByCaptureId(captureId);

    return mark || { message: '暂无标记' };
  }
}
