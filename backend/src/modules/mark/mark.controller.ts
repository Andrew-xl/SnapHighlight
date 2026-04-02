import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { MarkService } from './mark.service';
import { SaveMarkDto } from './dto/save-mark.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Marks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('captures/:captureId/mark')
export class MarkController {
  constructor(private markService: MarkService) {}

  @Post()
  @ApiOperation({ summary: '保存 Capture 的标记' })
  async saveMark(
    @CurrentUser('id') userId: string,
    @Param('captureId') captureId: string,
    @Body() dto: SaveMarkDto,
  ) {
    return this.markService.saveMark(userId, captureId, dto);
  }

  @Get()
  @ApiOperation({ summary: '获取 Capture 的标记' })
  async getMark(
    @CurrentUser('id') userId: string,
    @Param('captureId') captureId: string,
  ) {
    return this.markService.getMarkByCaptureId(userId, captureId);
  }
}
