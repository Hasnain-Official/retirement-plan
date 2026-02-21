import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import * as bodyParser from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.use(bodyParser.json({limit: '20mb'}));
  app.setGlobalPrefix('blackrock/challenges');
  await app.listen(process.env.PORT ?? 3000, () => {
    console.log(`App started on ${process.env.PORT ?? 3000}`);
  });
}
bootstrap();
