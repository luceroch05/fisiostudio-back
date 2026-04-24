import { IsString, IsOptional, IsNumber, IsDateString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class UpdatePopupDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  titulo?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  descripcion?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  fecha_inicio?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  fecha_fin?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  activo?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  whatsapp_mensaje?: string;
}
