import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infra/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class SessionRepository {
  constructor(private prisma: PrismaService) {}

  async findById(id: string): Promise<any> {
    return this.prisma.session.findUnique({
      where: { id },
      include: {
        captures: {
          where: { deletedAt: null },
          orderBy: { capturedAt: 'desc' },
        },
      },
    });
  }

  async findByUserId(
    userId: string,
    page: number = 1,
    pageSize: number = 20,
  ): Promise<{ sessions: any[]; total: number }> {
    const skip = (page - 1) * pageSize;

    const [sessions, total] = await Promise.all([
      this.prisma.session.findMany({
        where: { userId, deletedAt: null },
        orderBy: { startedAt: 'desc' },
        skip,
        take: pageSize,
        include: {
          _count: {
            select: { captures: true },
          },
        },
      }),
      this.prisma.session.count({
        where: { userId, deletedAt: null },
      }),
    ]);

    return { sessions, total };
  }

  async findLatestByUserId(userId: string): Promise<any> {
    return this.prisma.session.findFirst({
      where: { userId, deletedAt: null },
      orderBy: { endedAt: 'desc' },
    });
  }

  async create(data: Prisma.SessionCreateInput): Promise<any> {
    return this.prisma.session.create({ data });
  }

  async update(id: string, data: Prisma.SessionUpdateInput): Promise<any> {
    return this.prisma.session.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<any> {
    return this.prisma.session.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  async incrementCaptureCount(id: string): Promise<void> {
    await this.prisma.session.update({
      where: { id },
      data: {
        captureCount: { increment: 1 },
      },
    });
  }

  async decrementCaptureCount(id: string): Promise<void> {
    await this.prisma.session.update({
      where: { id },
      data: {
        captureCount: { decrement: 1 },
      },
    });
  }

  async updateEndedAt(id: string, endedAt: Date): Promise<void> {
    await this.prisma.session.update({
      where: { id },
      data: { endedAt },
    });
  }
}
