import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { mongoConnectionEvents } from './database/mongo.connection';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Attach MongoDB events
  mongoConnectionEvents();

  const port = process.env.PORT ?? 3000;

  await app.listen(port);

  console.log(`🚀 Server running on http://localhost:${port}`);
}

bootstrap();