import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive, Min } from 'class-validator';

export class CreateSalaDto {
  @ApiProperty({ example: 1, description: 'Número da sala (único)' })
  @IsInt()
  @IsPositive()
  numero: number;

  @ApiProperty({ example: 100, description: 'Capacidade máxima de assentos' })
  @IsInt()
  @Min(1)
  capacidade: number;
}
