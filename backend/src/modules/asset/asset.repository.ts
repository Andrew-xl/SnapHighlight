import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infra/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class AssetRepository {
  constructor(private prisma: PrismaService) {}

  async findById(id: string): Promise<any> {
    return this.prisma.asset.findUnique({
      where: { id },
    });
  }

  async findByUserId(userId: string, assetType?: string): Promise<any[]> {
    const where: any = { userId };
    if (assetType) {
      where.assetType = assetType;
    }
    return this.prisma.asset.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(data: Prisma.AssetCreateInput): Promise<any> {
    return this.prisma.asset.create({ data });
  }
}
