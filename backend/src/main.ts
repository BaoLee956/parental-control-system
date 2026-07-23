import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Cho phép Frontend (Web/Mobile) gọi API mà không bị chặn CORS
  app.enableCors();
  
  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log(`🚀 Backend Server đang chạy tại: http://localhost:${port}`);
}
bootstrap();