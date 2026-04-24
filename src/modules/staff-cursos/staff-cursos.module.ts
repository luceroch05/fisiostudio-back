import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StaffCurso } from '../../entities/staff-curso.entity';
import { StaffCursosController } from './staff-cursos.controller';
import { StaffCursosService } from './staff-cursos.service';
import { AuditoriaModule } from '../auditoria/auditoria.module';

@Module({
  imports: [TypeOrmModule.forFeature([StaffCurso]), AuditoriaModule],
  controllers: [StaffCursosController],
  providers: [StaffCursosService],
})
export class StaffCursosModule {}
