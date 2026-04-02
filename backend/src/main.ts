import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 允许跨域
  app.enableCors();

  // 全局前缀
  app.setGlobalPrefix('api/v1');

  // 全局管道 - 参数验证
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // 全局异常过滤器
  app.useGlobalFilters(new HttpExceptionFilter());

  // 全局响应拦截器
  app.useGlobalInterceptors(new TransformInterceptor());

  // Swagger 文档
  const config = new DocumentBuilder()
    .setTitle(process.env.SWAGGER_TITLE || 'SnapHighlight API')
    .setDescription(process.env.SWAGGER_DESCRIPTION || '后端接口文档')
    .setVersion(process.env.SWAGGER_VERSION || '1.0')
    .addBearerAuth()
    .addTag('Auth', '认证相关')
    .addTag('Users', '用户相关')
    .addTag('Sessions', '会话相关')
    .addTag('Captures', 'Capture 相关')
    .addTag('Marks', '标记相关')
    .addTag('Assets', '资源相关')
    .addTag('Sync', '同步相关')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`🚀 SnapHighlight Backend running on: http://localhost:${port}`);
  console.log(`📚 Swagger API Docs: http://localhost:${port}/docs`);
}

bootstrap();
