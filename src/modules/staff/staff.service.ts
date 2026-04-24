import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Staff } from '../../entities/staff.entity';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { AuditoriaService } from '../auditoria/auditoria.service';

@Injectable()
export class StaffService {
  constructor(
    @InjectRepository(Staff)
    private readonly repo: Repository<Staff>,
    private readonly auditoria: AuditoriaService,
  ) {}

  findAll() {
    return this.repo.find({ order: { orden: 'ASC', id: 'ASC' } });
  }

  async findOne(id: number) {
    const s = await this.repo.findOne({ where: { id } });
    if (!s) throw new NotFoundException('Profesional no encontrado');
    return s;
  }

  async create(dto: CreateStaffDto, actorId: number) {
    const staff = this.repo.create({ ...dto, user_id_crea: actorId });
    const saved = await this.repo.save(staff);
    const cod = saved.codigo_medico ? ` · CTMP: ${saved.codigo_medico}` : '';
    await this.auditoria.log(
      actorId, 'INSERT', 'staff', saved.id,
      `Registró al profesional «${saved.nombre}»${cod} · orden ${saved.orden} · ${saved.activo ? 'Activo' : 'Inactivo'}`,
    );
    return saved;
  }

  async update(id: number, dto: UpdateStaffDto, actorId: number) {
    const staff = await this.findOne(id);
    Object.assign(staff, { ...dto, user_id_actua: actorId, fecha_actua: new Date() });
    const saved = await this.repo.save(staff);
    const cambios = descCambiosStaff(dto);
    await this.auditoria.log(
      actorId, 'UPDATE', 'staff', id,
      `Editó a «${saved.nombre}» — ${cambios}`,
    );
    return saved;
  }

  async updateFoto(id: number, foto_url: string, actorId: number) {
    const staff = await this.findOne(id);
    staff.foto_url = foto_url;
    staff.user_id_actua = actorId;
    staff.fecha_actua = new Date();
    const saved = await this.repo.save(staff);
    await this.auditoria.log(
      actorId, 'UPDATE', 'staff', id,
      `Actualizó la foto de perfil de «${saved.nombre}»`,
    );
    return saved;
  }

  async remove(id: number, actorId: number) {
    const staff = await this.findOne(id);
    const cod = staff.codigo_medico ? ` (CTMP: ${staff.codigo_medico})` : '';
    await this.repo.remove(staff);
    await this.auditoria.log(
      actorId, 'DELETE', 'staff', id,
      `Eliminó al profesional «${staff.nombre}»${cod}`,
    );
    return { message: 'Profesional eliminado' };
  }
}

function descCambiosStaff(dto: UpdateStaffDto): string {
  const partes: string[] = [];
  if (dto.nombre        !== undefined) partes.push(`nombre → «${dto.nombre}»`);
  if (dto.codigo_medico !== undefined) partes.push(`cód. médico → ${dto.codigo_medico || '(vacío)'}`);
  if (dto.descripcion   !== undefined) partes.push('descripción actualizada');
  if (dto.orden         !== undefined) partes.push(`orden → ${dto.orden}`);
  if (dto.activo        !== undefined) partes.push(`estado → ${dto.activo ? 'Activo' : 'Inactivo'}`);
  return partes.length ? partes.join(' · ') : 'sin cambios registrados';
}
