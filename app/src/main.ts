import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { HttpExceptionFilter } from '../common/filters/http-exception.filter';
import { GlobalValidationPipe } from '../common/pipes/global-validation.pipe';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(helmet());
  app.enableCors({
    origin: '',
  });

  // swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Lojita REST API')
    .setDescription(
      'Lojita is a multi-vendor marketplace that helps small sellers establish an online presence and manage their stores, while allowing shoppers to discover and shop for products from different vendors in one place.',
    )
    .setVersion('1.0')
    .addTag('lojita')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory);

  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalPipes(new GlobalValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
