import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CaptureService } from './capture.service';
import { CreateCaptureDto } from './dto/create-capture.dto';
import { UpdateCaptureDto } from './dto/update-capture.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Captures')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('captures')
export class CaptureController {
  constructor(private captureService: CaptureService) {}

  @Post()
  @ApiOperation({ summary: '创建 Capture' })
  async createCapture(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateCaptureDto,
  ) {
    return this.captureService.createCapture(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: '查询 Capture 列表' })
  async findUserCaptures(
    @CurrentUser('id') userId: string,
    @Query('sessionId') sessionId?: string,
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
  ) {
    return this.captureService.findUserCaptures(
      userId,
      sessionId,
      parseInt(page || '1'),
      parseInt(pageSize || '20'),
    );
  }

  @Get(':id')
  @ApiOperation({ summary: '查询单个 Capture' })
  async findCaptureDetail(
    @CurrentUser('id') userId: string,
    @Param('id') captureId: string,
  ) {
    return this.captureService.findCaptureDetail(userId, captureId);
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新 Capture' })
  async updateCapture(
    @CurrentUser('id') userId: string,
    @Param('id') captureId: string,
    @Body() dto: UpdateCaptureDto,
  ) {
    return this.captureService.updateCapture(userId, captureId, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除 Capture' })
  async deleteCapture(
    @CurrentUser('id') userId: string,
    @Param('id') captureId: string,
  ) {
    return this.captureService.deleteCapture(userId, captureId);
  }
}
