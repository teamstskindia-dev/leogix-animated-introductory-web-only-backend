import "reflect-metadata";
import { Logger, ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { ConfigService } from "@nestjs/config";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  app.setGlobalPrefix("api");
  app.enableCors({
    origin: config
      .get<string>("CORS_ORIGINS", "http://localhost:4220,http://localhost:4222")
      .split(",")
      .map((o) => o.trim())
      .filter(Boolean),
    methods: ["GET", "POST"],
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.enableShutdownHooks();

  const port = Number(config.get("PORT", 4223));
  await app.listen(port);
  Logger.log(`Leogix Sales API ready on http://localhost:${port}/api`, "Bootstrap");
}

void bootstrap();
