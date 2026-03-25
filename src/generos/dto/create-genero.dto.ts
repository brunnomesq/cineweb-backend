import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateGeneroDto {
  @ApiProperty({ example: 'Ação', description: 'Nome do gênero (único)' })
  @IsString()
  @IsNotEmpty()
  nome: string;
}
