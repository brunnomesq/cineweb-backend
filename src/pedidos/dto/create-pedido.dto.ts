import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt, IsOptional, IsPositive } from 'class-validator';

export class CreatePedidoDto {
  @ApiProperty({ example: [1, 2], description: 'IDs dos ingressos incluídos no pedido', required: false })
  @IsArray()
  @IsInt({ each: true })
  @IsPositive({ each: true })
  @IsOptional()
  ingressoIds?: number[];

  @ApiProperty({ example: [1], description: 'IDs dos lanche/combos incluídos no pedido', required: false })
  @IsArray()
  @IsInt({ each: true })
  @IsPositive({ each: true })
  @IsOptional()
  lancheComboIds?: number[];
}
