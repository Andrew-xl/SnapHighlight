import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../infra/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { EmailRegisterDto } from './dto/email-register.dto';
import { EmailLoginDto } from './dto/email-login.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import { jwtPayload } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  /**
   * 邮箱注册
   */
  async registerByEmail(dto: EmailRegisterDto): Promise<AuthResponseDto> {
    // 检查邮箱是否已存在
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException('邮箱已被注册');
    }

    // 密码加密
    const passwordHash = await bcrypt.hash(dto.password, 10);

    // 创建用户
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        passwordHash,
      },
    });

    // 生成 token
    return this.generateTokens(user.id, user.email);
  }

  /**
   * 邮箱登录
   */
  async loginByEmail(dto: EmailLoginDto): Promise<AuthResponseDto> {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('账号或密码错误');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('账号或密码错误');
    }

    return this.generateTokens(user.id, user.email);
  }

  /**
   * 刷新 Token
   */
  async refreshTokens(refreshToken: string): Promise<AuthResponseDto> {
    // 查找 refresh token
    const tokenRecord = await this.prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: true },
    });

    if (!tokenRecord || tokenRecord.revokedAt) {
      throw new UnauthorizedException('Refresh token 无效');
    }

    if (tokenRecord.expiresAt < new Date()) {
      throw new UnauthorizedException('Refresh token 已过期');
    }

    // 吊销旧 token
    await this.prisma.refreshToken.update({
      where: { id: tokenRecord.id },
      data: { revokedAt: new Date() },
    });

    // 生成新 tokens
    return this.generateTokens(tokenRecord.userId, tokenRecord.user.email);
  }

  /**
   * 退出登录
   */
  async logout(refreshToken: string): Promise<void> {
    await this.prisma.refreshToken.updateMany({
      where: { token: refreshToken, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  /**
   * 获取当前用户
   */
  async getCurrentUser(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        nickname: true,
        avatarUrl: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('用户不存在');
    }

    return user;
  }

  /**
   * 生成 access token 和 refresh token
   */
  private async generateTokens(
    userId: string,
    email: string,
  ): Promise<AuthResponseDto> {
    const payload: jwtPayload = {
      sub: userId,
      email,
    };

    const accessTokenExpires = this.parseExpires(
      process.env.JWT_ACCESS_EXPIRES || '7d',
    );
    const refreshTokenExpires = this.parseExpires(
      process.env.JWT_REFRESH_EXPIRES || '30d',
    );

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: process.env.JWT_ACCESS_SECRET,
        expiresIn: accessTokenExpires,
      }),
      this.jwtService.signAsync(payload, {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: refreshTokenExpires,
      }),
    ]);

    // 存储 refresh token
    await this.prisma.refreshToken.create({
      data: {
        userId,
        token: refreshToken,
        expiresAt: new Date(Date.now() + refreshTokenExpires * 1000),
      },
    });

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        nickname: true,
        avatarUrl: true,
      },
    });

    return {
      accessToken,
      refreshToken,
      expiresIn: accessTokenExpires,
      user: user!,
    };
  }

  /**
   * 解析 expires 字符串为秒数
   */
  private parseExpires(expires: string): number {
    const match = expires.match(/^(\d+)([dhms])$/);
    if (!match) return 7 * 24 * 60 * 60; // 默认 7 天

    const value = parseInt(match[1]);
    const unit = match[2];

    const multipliers: Record<string, number> = {
      s: 1,
      m: 60,
      h: 60 * 60,
      d: 24 * 60 * 60,
    };

    return value * multipliers[unit];
  }
}
