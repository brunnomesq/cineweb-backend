import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsInt, IsNumber, IsPositive, Min } from 'class-validator';

export class CreateIngressoDto {
  @ApiProperty({ example: 1, description: 'ID da sessão' })
  @IsInt()
  @IsPositive()
  sessaoId: number;

  @ApiProperty({ example: 'Inteira', description: 'Tipo do ingresso: Inteira ou Meia' })
  @IsIn(['Inteira', 'Meia'])
  tipo: string;

  @ApiProperty({ example: 30.0, description: 'Valor pago pelo ingresso' })
  @IsNumber()
  @Min(0)
  valorPago: number;
}
