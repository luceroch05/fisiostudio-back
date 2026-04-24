import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Alianza } from '../../entities/alianza.entity';
import { AlianzasController } from './alianzas.controller';
import { AlianzasService } from './alianzas.service';
import { AuditoriaModule } from '../auditoria/auditoria.module';

@Module({
  imports: [TypeOrmModule.forFeature([Alianza]), AuditoriaModule],
  controllers: [AlianzasController],
  providers: [AlianzasService],
  exports: [AlianzasService],
})
export class AlianzasModule {}
