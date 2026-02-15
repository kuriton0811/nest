import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  // Nestアプリのエントリーポイント。ここで全体設定を行う。
  const app = await NestFactory.create(AppModule);

  // すべてのAPIに /api プレフィックスを付ける（例: /api/users）
  app.setGlobalPrefix('api');

  // DTOに付けた class-validator デコレータを有効化する。
  // whitelist: DTOにない項目を除去
  // forbidNonWhitelisted: DTOにない項目が来たら400で拒否
  // transform: 受け取った値をDTO型へ変換
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // OpenAPI(Swagger)のドキュメントを生成して /api-docs で公開する。
  const openApiConfig = new DocumentBuilder()
    .setTitle('User Management API')
    .setDescription('User management backend API built with NestJS')
    .setVersion('1.0.0')
    .build();
  const openApiDocument = SwaggerModule.createDocument(app, openApiConfig);
  SwaggerModule.setup('api-docs', app, openApiDocument);

  const port = Number(process.env.PORT ?? 3000);
  await app.listen(port);
}

void bootstrap();
