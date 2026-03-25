"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors();
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle('CineWeb API')
        .setDescription('API de gerenciamento de cinema — NestJS + Prisma + SQLite')
        .setVersion('1.0')
        .addTag('generos')
        .addTag('filmes')
        .addTag('salas')
        .addTag('sessoes')
        .addTag('ingressos')
        .addTag('lanche-combos')
        .addTag('pedidos')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api', app, document);
    const port = process.env.PORT ?? 3001;
    await app.listen(port);
    console.log(`API rodando em: http://localhost:${port}`);
    console.log(`Swagger em:    http://localhost:${port}/api`);
}
bootstrap();
//# sourceMappingURL=main.js.map