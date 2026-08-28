import { Module } from '@nestjs/common';
import { PublicController } from './public.controller';
import { StaffModule } from '../staff/staff.module';
import { PopupsModule } from '../popups/popups.module';
import { AlianzasModule } from '../alianzas/alianzas.module';
import { ServiciosModule } from '../servicios/servicios.module';

@Module({
  imports: [StaffModule, PopupsModule, AlianzasModule, ServiciosModule],
  controllers: [PublicController],
})
export class PublicModule {}
