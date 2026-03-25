import { Module } from '@nestjs/common';
import { LancheCombosService } from './lanche-combos.service';
import { LancheCombosController } from './lanche-combos.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [LancheCombosController],
  providers: [LancheCombosService],
})
export class LancheCombosModule {}
