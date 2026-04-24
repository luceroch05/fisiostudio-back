import { Module } from '@nestjs/common';
import { PublicController } from './public.controller';
import { StaffModule } from '../staff/staff.module';
import { PopupsModule } from '../popups/popups.module';
import { AlianzasModule } from '../alianzas/alianzas.module';

@Module({
  imports: [StaffModule, PopupsModule, AlianzasModule],
  controllers: [PublicController],
})
export class PublicModule {}
