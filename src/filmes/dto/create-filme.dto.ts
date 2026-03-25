import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsPositive, IsString, Min } from 'class-validator';

export class CreateFilmeDto {
  @ApiProperty({ example: 'Interestelar' })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({ example: 'Um filme sobre buracos negros', required: false })
  @IsString()
  @IsOptional()
  sinopse?: string;

  @ApiProperty({ example: '12 anos' })
  @IsString()
  @IsNotEmpty()
  classificacaoEtaria: string;

  @ApiProperty({ example: 169, description: 'Duração em minutos' })
  @IsInt()
  @Min(1)
  duracao: number;

  @ApiProperty({ example: 1, description: 'ID do gênero' })
  @IsInt()
  @IsPositive()
  generoId: number;
}
