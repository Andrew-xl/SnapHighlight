import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infra/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class MarkRepository {
  constructor(private prisma: PrismaService) {}

  async findByCaptureId(captureId: string): Promise<any> {
    return this.prisma.markStroke.findUnique({
      where: { captureId },
    });
  }

  async upsert(captureId: string, data: Prisma.MarkStrokeCreateInput): Promise<any> {
    return this.prisma.markStroke.upsert({
      where: { captureId },
      create: {
        capture: { connect: { id: captureId } },
        ...data,
      },
      update: data,
    });
  }
}
