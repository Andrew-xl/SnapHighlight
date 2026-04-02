import { Module, forwardRef } from '@nestjs/common';
import { CaptureController } from './capture.controller';
import { CaptureService } from './capture.service';
import { CaptureRepository } from './capture.repository';
import { SessionModule } from '../session/session.module';

@Module({
  imports: [forwardRef(() => SessionModule)],
  controllers: [CaptureController],
  providers: [CaptureService, CaptureRepository],
  exports: [CaptureService],
})
export class CaptureModule {}
