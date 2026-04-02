import { Injectable, NotFoundException } from '@nestjs/common';
import { SessionRepository } from './session.repository';
import { CreateSessionDto } from './dto/create-session.dto';
import { UpdateSessionDto } from './dto/update-session.dto';
import { SessionListQueryDto } from './dto/session-list-query.dto';

const SESSION_GROUP_INTERVAL_MS = 2 * 60 * 60 * 1000; // 2小时

@Injectable()
export class SessionService {
  constructor(private sessionRepository: SessionRepository) {}

  /**
   * 查询用户会话列表
   */
  async findUserSessions(
    userId: string,
    query: SessionListQueryDto,
  ) {
    const { sessions, total } = await this.sessionRepository.findByUserId(
      userId,
      query.page || 1,
      query.pageSize || 20,
    );

    return {
      sessions: sessions.map((s) => ({
        ...s,
        captureCount: s._count?.captures || s.captureCount,
      })),
      total,
      page: query.page || 1,
      pageSize: query.pageSize || 20,
    };
  }

  /**
   * 查询会话详情
   */
  async findSessionDetail(userId: string, sessionId: string) {
    const session = await this.sessionRepository.findById(sessionId);

    if (!session || session.userId !== userId) {
      throw new NotFoundException('会话不存在');
    }

    return session;
  }

  /**
   * 创建会话
   */
  async createSession(userId: string, dto: CreateSessionDto) {
    const now = new Date();
    const startedAt = dto.startedAt ? new Date(dto.startedAt) : now;

    return this.sessionRepository.create({
      user: { connect: { id: userId } },
      title: dto.title,
      startedAt,
      endedAt: startedAt,
    });
  }

  /**
   * 更新会话
   */
  async updateSession(userId: string, sessionId: string, dto: UpdateSessionDto) {
    const session = await this.sessionRepository.findById(sessionId);

    if (!session || session.userId !== userId) {
      throw new NotFoundException('会话不存在');
    }

    return this.sessionRepository.update(sessionId, {
      title: dto.title,
    });
  }

  /**
   * 删除会话
   */
  async deleteSession(userId: string, sessionId: string) {
    const session = await this.sessionRepository.findById(sessionId);

    if (!session || session.userId !== userId) {
      throw new NotFoundException('会话不存在');
    }

    return this.sessionRepository.delete(sessionId);
  }

  /**
   * 为 Capture 查找或创建 Session
   * 核心逻辑：自动归组
   */
  async findOrCreateSessionForCapture(userId: string, capturedAt: Date) {
    const latestSession = await this.sessionRepository.findLatestByUserId(userId);

    // 如果没有 session，或者间隔超过 2 小时，创建新 session
    if (!latestSession) {
      return this.createSession(userId, { startedAt: capturedAt.toISOString() });
    }

    const interval = capturedAt.getTime() - latestSession.endedAt.getTime();

    if (interval > SESSION_GROUP_INTERVAL_MS) {
      // 超过 2 小时，创建新 session
      return this.createSession(userId, { startedAt: capturedAt.toISOString() });
    }

    // 归入现有 session，更新 endedAt
    await this.sessionRepository.updateEndedAt(latestSession.id, capturedAt);

    return latestSession;
  }

  async incrementCaptureCount(sessionId: string): Promise<void> {
    await this.sessionRepository.incrementCaptureCount(sessionId);
  }

  async decrementCaptureCount(sessionId: string): Promise<void> {
    await this.sessionRepository.decrementCaptureCount(sessionId);
  }
}
