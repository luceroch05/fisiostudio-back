import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Servicio } from '../../entities/servicio.entity';
import { CreateServicioDto } from './dto/create-servicio.dto';
import { UpdateServicioDto } from './dto/update-servicio.dto';
import { AuditoriaService } from '../auditoria/auditoria.service';

@Injectable()
export class ServiciosService {
  constructor(
    @InjectRepository(Servicio)
    private readonly repo: Repository<Servicio>,
    private readonly auditoria: AuditoriaService,
  ) {}

  findAll() {
    return this.repo.find({ order: { orden: 'ASC', id: 'ASC' } });
  }

  async findOne(id: number) {
    const s = await this.repo.findOne({ where: { id } });
    if (!s) throw new NotFoundException('Servicio no encontrado');
    return s;
  }

  findActivos() {
    return this.repo.find({ where: { activo: 1 }, order: { orden: 'ASC' } });
  }

  async create(dto: CreateServicioDto, actorId: number) {
    const servicio = this.repo.create({ ...dto, user_id_crea: actorId });
    const saved = await this.repo.save(servicio);
    await this.auditoria.log(
      actorId, 'INSERT', 'servicios', saved.id,
      `Registró servicio «${saved.titulo}» · orden ${saved.orden} · ${saved.activo ? 'Activo' : 'Inactivo'}`,
    );
    return saved;
  }

  async update(id: number, dto: UpdateServicioDto, actorId: number) {
    const servicio = await this.findOne(id);
    Object.assign(servicio, { ...dto, user_id_actua: actorId, fecha_actua: new Date() });
    const saved = await this.repo.save(servicio);
    const cambios = descCambiosServicio(dto);
    await this.auditoria.log(
      actorId, 'UPDATE', 'servicios', id,
      `Editó servicio «${saved.titulo}» — ${cambios}`,
    );
    return saved;
  }

  async updateImagen(id: number, imagen_url: string, actorId: number) {
    const servicio = await this.findOne(id);
    servicio.imagen_url = imagen_url;
    servicio.user_id_actua = actorId;
    servicio.fecha_actua = new Date();
    const saved = await this.repo.save(servicio);
    await this.auditoria.log(
      actorId, 'UPDATE', 'servicios', id,
      `Subió nueva imagen de «${saved.titulo}»`,
    );
    return saved;
  }

  async remove(id: number, actorId: number) {
    const servicio = await this.findOne(id);
    await this.repo.remove(servicio);
    await this.auditoria.log(
      actorId, 'DELETE', 'servicios', id,
      `Eliminó el servicio «${servicio.titulo}»`,
    );
    return { message: 'Servicio eliminado' };
  }
}

function descCambiosServicio(dto: UpdateServicioDto): string {
  const partes: string[] = [];
  if (dto.titulo      !== undefined) partes.push(`título → «${dto.titulo}»`);
  if (dto.descripcion !== undefined) partes.push('descripción actualizada');
  if (dto.detalle     !== undefined) partes.push('detalle actualizado');
  if (dto.beneficios  !== undefined) partes.push('beneficios actualizados');
  if (dto.tag         !== undefined) partes.push(`etiqueta → «${dto.tag}»`);
  if (dto.orden       !== undefined) partes.push(`orden → ${dto.orden}`);
  if (dto.activo      !== undefined) partes.push(`estado → ${dto.activo ? 'Activo' : 'Inactivo'}`);
  return partes.length ? partes.join(' · ') : 'sin cambios registrados';
}
