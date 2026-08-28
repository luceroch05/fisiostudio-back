import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { StaffService } from '../staff/staff.service';
import { PopupsService } from '../popups/popups.service';
import { AlianzasService } from '../alianzas/alianzas.service';
import { ServiciosService } from '../servicios/servicios.service';
import { ConfigService } from '@nestjs/config';

@ApiTags('Público (sin autenticación)')
@Controller('public')
export class PublicController {
  constructor(
    private readonly staffService: StaffService,
    private readonly popupsService: PopupsService,
    private readonly alianzasService: AlianzasService,
    private readonly serviciosService: ServiciosService,
    private readonly config: ConfigService,
  ) {}

  @Get('staff')
  getStaff() {
    return this.staffService.findAll();
  }

  @Get('popups')
  async getPopups() {
    const popups = await this.popupsService.findActivos();
    const numero = this.config.get<string>('WHATSAPP_NUMBER', '51999999999');

    return popups.map((p) => ({
      ...p,
      whatsapp_link: p.whatsapp_mensaje
        ? `https://wa.me/${numero}?text=${encodeURIComponent(p.whatsapp_mensaje)}`
        : null,
    }));
  }

  @Get('alianzas')
  getAlianzas() {
    return this.alianzasService.findActivas();
  }

  @Get('servicios')
  getServicios() {
    return this.serviciosService.findActivos();
  }
}
