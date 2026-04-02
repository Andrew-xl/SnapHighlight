import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infra/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CaptureRepository {
  constructor(private prisma: PrismaService) {}

  async findById(id: string): Promise<any> {
    return this.prisma.capture.findUnique({
      where: { id },
      include: {
        markStroke: true,
        session: true,
      },
    });
  }

  async findByUserId(
    userId: string,
    page: number = 1,
    pageSize: number = 20,
    sessionId?: string,
  ): Promise<{ captures: any[]; total: number }> {
    const skip = (page - 1) * pageSize;

    const where: any = {
      userId,
      deletedAt: null,
    };

    if (sessionId) {
      where.sessionId = sessionId;
    }

    const [captures, total] = await Promise.all([
      this.prisma.capture.findMany({
        where,
        orderBy: { capturedAt: 'desc' },
        skip,
        take: pageSize,
      }),
      this.prisma.capture.count({ where }),
    ]);

    return { captures, total };
  }

  async create(data: Prisma.CaptureCreateInput): Promise<any> {
    return this.prisma.capture.create({ data });
  }

  async update(id: string, data: Prisma.CaptureUpdateInput): Promise<any> {
    return this.prisma.capture.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<any> {
    return this.prisma.capture.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
