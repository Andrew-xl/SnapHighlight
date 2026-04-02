import { PrismaClient, CaptureSourceType, AssetType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('开始种子数据初始化...');

  // 创建测试用户
  const passwordHash = await bcrypt.hash('Test1234!', 10);

  const user = await prisma.user.upsert({
    where: { email: 'test@snaphighlight.app' },
    update: {},
    create: {
      email: 'test@snaphighlight.app',
      passwordHash,
      nickname: '测试用户',
    },
  });

  console.log(`用户已创建/确认: ${user.email} (id: ${user.id})`);

  // 创建示例 Session
  const now = new Date();
  const session = await prisma.session.upsert({
    where: { id: 'seed-session-001' },
    update: {},
    create: {
      id: 'seed-session-001',
      userId: user.id,
      title: '示例会话',
      startedAt: new Date(now.getTime() - 60 * 60 * 1000),
      endedAt: now,
      captureCount: 1,
    },
  });

  console.log(`会话已创建/确认: ${session.title} (id: ${session.id})`);

  // 创建示例 Capture
  const capture = await prisma.capture.upsert({
    where: { id: 'seed-capture-001' },
    update: {},
    create: {
      id: 'seed-capture-001',
      userId: user.id,
      sessionId: session.id,
      sourceType: CaptureSourceType.CAMERA,
      capturedAt: new Date(now.getTime() - 30 * 60 * 1000),
      width: 1080,
      height: 1920,
    },
  });

  console.log(`Capture 已创建/确认: id=${capture.id}`);

  // 创建示例 Asset
  await prisma.asset.upsert({
    where: { id: 'seed-asset-001' },
    update: {},
    create: {
      id: 'seed-asset-001',
      userId: user.id,
      bucket: 'snaphighlight',
      objectKey: 'seed/example.jpg',
      url: 'https://example.com/seed/example.jpg',
      mimeType: 'image/jpeg',
      size: 204800,
      width: 1080,
      height: 1920,
      assetType: AssetType.ORIGINAL,
    },
  });

  console.log('Asset 已创建/确认');
  console.log('种子数据初始化完成。');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
