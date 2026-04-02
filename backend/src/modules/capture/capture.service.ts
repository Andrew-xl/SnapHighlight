import { Injectable, NotFoundException } from '@nestjs/common';
import { CaptureRepository } from './capture.repository';
import { SessionService } from '../session/session.service';
import { CreateCaptureDto } from './dto/create-capture.dto';
import { UpdateCaptureDto } from './dto/update-capture.dto';

@Injectable()
export class CaptureService {
  constructor(
    private captureRepository: CaptureRepository,
    private sessionService: SessionService,
  ) {}

  /**
   * 创建 Capture
   */
  async createCapture(userId: string, dto: CreateCaptureDto) {
    const capturedAt = new Date(dto.capturedAt);

    // 查找或创建 Session
    const session = dto.sessionId
      ? await this.sessionService.findSessionDetail(userId, dto.sessionId)
      : await this.sessionService.findOrCreateSessionForCapture(userId, capturedAt);

    const capture = await this.captureRepository.create({
      user: { connect: { id: userId } },
      session: { connect: { id: session.id } },
      sourceType: dto.sourceType,
      capturedAt,
      width: dto.width,
      height: dto.height,
    });

    await this.sessionService.incrementCaptureCount(session.id);

    return {
      ...capture,
      sessionId: session.id,
    };
  }

  /**
   * 查询 Capture 列表
   */
  async findUserCaptures(userId: string, sessionId?: string, page = 1, pageSize = 20) {
    const { captures, total } = await this.captureRepository.findByUserId(
      userId,
      page,
      pageSize,
      sessionId,
    );

    return { captures, total, page, pageSize };
  }

  /**
   * 查询单个 Capture
   */
  async findCaptureDetail(userId: string, captureId: string) {
    const capture = await this.captureRepository.findById(captureId);

    if (!capture || capture.userId !== userId) {
      throw new NotFoundException('Capture 不存在');
    }

    return capture;
  }

  /**
   * 更新 Capture
   */
  async updateCapture(userId: string, captureId: string, dto: UpdateCaptureDto) {
    const capture = await this.captureRepository.findById(captureId);

    if (!capture || capture.userId !== userId) {
      throw new NotFoundException('Capture 不存在');
    }

    return this.captureRepository.update(captureId, {
      originalAssetId: dto.originalAssetId,
      markedAssetId: dto.markedAssetId,
    });
  }

  /**
   * 删除 Capture (软删除)
   */
  async deleteCapture(userId: string, captureId: string) {
    const capture = await this.captureRepository.findById(captureId);

    if (!capture || capture.userId !== userId) {
      throw new NotFoundException('Capture 不存在');
    }

    const result = await this.captureRepository.delete(captureId);
    await this.sessionService.decrementCaptureCount(capture.sessionId);
    return result;
  }

  /**
   * 绑定原图资源
   */
  async bindOriginalAsset(userId: string, captureId: string, assetId: string) {
    return this.updateCapture(userId, captureId, { originalAssetId: assetId });
  }

  /**
   * 绑定标记图资源
   */
  async bindMarkedAsset(userId: string, captureId: string, assetId: string) {
    return this.updateCapture(userId, captureId, { markedAssetId: assetId });
  }
}
