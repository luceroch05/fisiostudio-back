import { IsEmail, IsEnum, IsOptional, IsString, IsNumber, MinLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUsuarioDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  nombre?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ minLength: 6 })
  @IsOptional()
  @IsString()
  @MinLength(6)
  contrasena?: string;

  @ApiPropertyOptional({ enum: ['admin', 'editor'] })
  @IsOptional()
  @IsEnum(['admin', 'editor'])
  rol?: 'admin' | 'editor';

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsNumber()
  activo?: number;
}
