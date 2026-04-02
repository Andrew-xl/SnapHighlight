import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SessionService } from './session.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { UpdateSessionDto } from './dto/update-session.dto';
import { SessionListQueryDto } from './dto/session-list-query.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Sessions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('sessions')
export class SessionController {
  constructor(private sessionService: SessionService) {}

  @Get()
  @ApiOperation({ summary: '查询会话列表' })
  async findUserSessions(
    @CurrentUser('id') userId: string,
    @Query() query: SessionListQueryDto,
  ) {
    return this.sessionService.findUserSessions(userId, query);
  }

  @Get(':id')
  @ApiOperation({ summary: '查询会话详情' })
  async findSessionDetail(
    @CurrentUser('id') userId: string,
    @Param('id') sessionId: string,
  ) {
    return this.sessionService.findSessionDetail(userId, sessionId);
  }

  @Post()
  @ApiOperation({ summary: '创建会话' })
  async createSession(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateSessionDto,
  ) {
    return this.sessionService.createSession(userId, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新会话' })
  async updateSession(
    @CurrentUser('id') userId: string,
    @Param('id') sessionId: string,
    @Body() dto: UpdateSessionDto,
  ) {
    return this.sessionService.updateSession(userId, sessionId, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除会话' })
  async deleteSession(
    @CurrentUser('id') userId: string,
    @Param('id') sessionId: string,
  ) {
    return this.sessionService.deleteSession(userId, sessionId);
  }
}
