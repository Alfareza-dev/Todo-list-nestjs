import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  const url = await app.getUrl();
  console.log(`Aplikasi berjalan di ${url}`);
}
bootstrap();
