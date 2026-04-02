import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { EmailRegisterDto } from './dto/email-register.dto';
import { EmailLoginDto } from './dto/email-login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('email/register')
  @ApiOperation({ summary: '邮箱注册' })
  async register(@Body() dto: EmailRegisterDto) {
    return this.authService.registerByEmail(dto);
  }

  @Post('register')
  @ApiOperation({ summary: '邮箱注册（兼容别名）' })
  async registerAlias(@Body() dto: EmailRegisterDto) {
    return this.authService.registerByEmail(dto);
  }

  @Post('email/login')
  @ApiOperation({ summary: '邮箱登录' })
  async login(@Body() dto: EmailLoginDto) {
    return this.authService.loginByEmail(dto);
  }

  @Post('login')
  @ApiOperation({ summary: '邮箱登录（兼容别名）' })
  async loginAlias(@Body() dto: EmailLoginDto) {
    return this.authService.loginByEmail(dto);
  }

  @Post('refresh')
  @ApiOperation({ summary: '刷新 Token' })
  async refresh(@Body() dto: RefreshTokenDto) {
    return this.authService.refreshTokens(dto.refreshToken);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '退出登录' })
  async logout(@Body() dto: RefreshTokenDto) {
    await this.authService.logout(dto.refreshToken);
    return { message: '退出成功' };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '获取当前用户信息' })
  async getCurrentUser(@CurrentUser('id') userId: string) {
    return this.authService.getCurrentUser(userId);
  }
}
