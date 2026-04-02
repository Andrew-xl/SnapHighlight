import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infra/prisma/prisma.service';
import { SyncPushDto } from './dto/sync-push.dto';

@Injectable()
export class SyncService {
  constructor(private prisma: PrismaService) {}

  /**
   * Push - 接收客户端增量上传
   */
  async pushChanges(userId: string, dto: SyncPushDto) {
    const now = new Date();

    // 处理 session 变更
    if (dto.sessions?.length) {
      for (const session of dto.sessions) {
        if (session.deleted) {
          await this.prisma.session.updateMany({
            where: { id: session.id, userId },
            data: { deletedAt: now },
          });
        } else {
          // 校验归属：若记录已存在，必须属于当前用户
          const existing = await this.prisma.session.findUnique({
            where: { id: session.id },
            select: { userId: true },
          });
          if (existing && existing.userId !== userId) {
            continue;
          }
          await this.prisma.session.upsert({
            where: { id: session.id },
            create: {
              id: session.id,
              userId,
              title: session.title,
              startedAt: new Date(session.startedAt),
              endedAt: new Date(session.endedAt),
            },
            update: {
              title: session.title,
              startedAt: new Date(session.startedAt),
              endedAt: new Date(session.endedAt),
            },
          });
        }
      }
    }

    // 处理 capture 变更
    if (dto.captures?.length) {
      for (const capture of dto.captures) {
        if (capture.deleted) {
          await this.prisma.capture.updateMany({
            where: { id: capture.id, userId },
            data: { deletedAt: now },
          });
        } else {
          // 校验归属：若记录已存在，必须属于当前用户
          const existing = await this.prisma.capture.findUnique({
            where: { id: capture.id },
            select: { userId: true },
          });
          if (existing && existing.userId !== userId) {
            continue;
          }
          await this.prisma.capture.upsert({
            where: { id: capture.id },
            create: {
              id: capture.id,
              userId,
              sessionId: capture.sessionId,
              sourceType: capture.sourceType as any,
              capturedAt: new Date(capture.capturedAt),
              originalAssetId: capture.originalAssetId,
              markedAssetId: capture.markedAssetId,
            },
            update: {
              sessionId: capture.sessionId,
              originalAssetId: capture.originalAssetId,
              markedAssetId: capture.markedAssetId,
            },
          });
        }
      }
    }

    // 处理 mark 变更（仅允许操作属于当前用户的 capture）
    if (dto.marks?.length) {
      for (const mark of dto.marks) {
        const capture = await this.prisma.capture.findUnique({
          where: { id: mark.captureId },
          select: { userId: true },
        });
        if (!capture || capture.userId !== userId) {
          continue;
        }
        await this.prisma.markStroke.upsert({
          where: { captureId: mark.captureId },
          create: {
            captureId: mark.captureId,
            strokeDataJson: mark.strokeDataJson as any,
            color: mark.color,
            lineWidth: mark.lineWidth,
          },
          update: {
            strokeDataJson: mark.strokeDataJson as any,
            color: mark.color,
            lineWidth: mark.lineWidth,
          },
        });
      }
    }

    // 更新同步游标
    await this.prisma.syncCursor.upsert({
      where: { userId },
      create: { userId, lastPushedAt: now },
      update: { lastPushedAt: now },
    });

    return {
      success: true,
      serverTime: now.toISOString(),
    };
  }

  /**
   * Pull - 下发服务端增量更新
   */
  async pullChanges(userId: string, lastPulledAt?: string) {
    const since = lastPulledAt ? new Date(lastPulledAt) : new Date(0);

    // 查询增量数据
    const [sessions, captures, userMarkStrokes] = await Promise.all([
      this.prisma.session.findMany({
        where: { userId, updatedAt: { gt: since } },
      }),
      this.prisma.capture.findMany({
        where: { userId, updatedAt: { gt: since } },
      }),
      this.prisma.markStroke.findMany({
        where: {
          updatedAt: { gt: since },
          capture: { userId },
        },
      }),
    ]);

    // 查询已删除的实体
    const [deletedSessions, deletedCaptures] = await Promise.all([
      this.prisma.session.findMany({
        where: { userId, deletedAt: { gt: since } },
        select: { id: true },
      }),
      this.prisma.capture.findMany({
        where: { userId, deletedAt: { gt: since } },
        select: { id: true },
      }),
    ]);

    // 更新同步游标
    const now = new Date();
    await this.prisma.syncCursor.upsert({
      where: { userId },
      create: { userId, lastPulledAt: now },
      update: { lastPulledAt: now },
    });

    return {
      sessions,
      captures,
      marks: userMarkStrokes,
      deletedEntities: [
        ...deletedSessions.map((s) => ({ type: 'session', id: s.id })),
        ...deletedCaptures.map((c) => ({ type: 'capture', id: c.id })),
      ],
      latestServerTime: now.toISOString(),
    };
  }
}
