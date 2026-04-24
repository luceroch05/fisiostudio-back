import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StaffCurso } from '../../entities/staff-curso.entity';
import { CreateStaffCursoDto } from './dto/create-staff-curso.dto';
import { UpdateStaffCursoDto } from './dto/update-staff-curso.dto';
import { AuditoriaService } from '../auditoria/auditoria.service';

@Injectable()
export class StaffCursosService {
  constructor(
    @InjectRepository(StaffCurso)
    private readonly repo: Repository<StaffCurso>,
    private readonly auditoria: AuditoriaService,
  ) {}

  findByStaff(staffId: number) {
    return this.repo.find({
      where: { staff_id: staffId },
      order: { orden: 'ASC', id: 'ASC' },
    });
  }

  async findOne(id: number) {
    const c = await this.repo.findOne({ where: { id } });
    if (!c) throw new NotFoundException('Curso no encontrado');
    return c;
  }

  async create(staffId: number, dto: CreateStaffCursoDto, actorId: number) {
    const curso = this.repo.create({ ...dto, staff_id: staffId, user_id_crea: actorId });
    const saved = await this.repo.save(curso);
    await this.auditoria.log(actorId, 'INSERT', 'staff_cursos', saved.id, `Curso agregado al staff ${staffId}`);
    return saved;
  }

  async update(id: number, dto: UpdateStaffCursoDto, actorId: number) {
    const curso = await this.findOne(id);
    Object.assign(curso, { ...dto, user_id_actua: actorId, fecha_actua: new Date() });
    const saved = await this.repo.save(curso);
    await this.auditoria.log(actorId, 'UPDATE', 'staff_cursos', id, `Curso actualizado`);
    return saved;
  }

  async remove(id: number, actorId: number) {
    const curso = await this.findOne(id);
    await this.repo.remove(curso);
    await this.auditoria.log(actorId, 'DELETE', 'staff_cursos', id, `Curso eliminado`);
    return { message: 'Curso eliminado' };
  }
}
