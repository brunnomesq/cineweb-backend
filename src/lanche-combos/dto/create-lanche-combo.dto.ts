import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsPositive, IsString, IsNotEmpty, Min } from 'class-validator';

export class CreateLancheComboDto {
  @ApiProperty({ example: 'Combo Família' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'Pipoca grande + 2 refrigerantes', required: false })
  @IsString()
  @IsOptional()
  descricao?: string;

  @ApiProperty({ example: 45.0 })
  @IsNumber()
  @Min(0)
  preco: number;
}
