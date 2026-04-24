import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUsuarioDto {
  @ApiProperty({ example: 'Ana García' })
  @IsString()
  nombre: string;

  @ApiProperty({ example: 'ana@fisiostudio.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'contrasena123', minLength: 6 })
  @IsString()
  @MinLength(6)
  contrasena: string;

  @ApiPropertyOptional({ enum: ['admin', 'editor'], default: 'editor' })
  @IsOptional()
  @IsEnum(['admin', 'editor'])
  rol?: 'admin' | 'editor';
}
