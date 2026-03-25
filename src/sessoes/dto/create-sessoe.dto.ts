import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNumber, IsPositive, Min } from 'class-validator';

export class CreateSessoeDto {
  @ApiProperty({ example: 1, description: 'ID do filme' })
  @IsInt()
  @IsPositive()
  filmeId: number;

  @ApiProperty({ example: 1, description: 'ID da sala' })
  @IsInt()
  @IsPositive()
  salaId: number;

  @ApiProperty({ example: '2026-04-01T20:00:00.000Z', description: 'Horário de início da sessão' })
  @IsDateString()
  horarioInicio: string;

  @ApiProperty({ example: 30.0, description: 'Valor do ingresso inteiro' })
  @IsNumber()
  @Min(0)
  valorIngresso: number;
}
