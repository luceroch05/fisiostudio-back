import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Alianza } from '../../entities/alianza.entity';
import { CreateAlianzaDto } from './dto/create-alianza.dto';
import { UpdateAlianzaDto } from './dto/update-alianza.dto';
import { AuditoriaService } from '../auditoria/auditoria.service';

@Injectable()
export class AlianzasService {
  constructor(
    @InjectRepository(Alianza)
    private readonly repo: Repository<Alianza>,
    private readonly auditoria: AuditoriaService,
  ) {}

  findAll() {
    return this.repo.find({ order: { orden: 'ASC', id: 'ASC' } });
  }

  async findOne(id: number) {
    const a = await this.repo.findOne({ where: { id } });
    if (!a) throw new NotFoundException('Alianza no encontrada');
    return a;
  }

  findActivas() {
    return this.repo.find({ where: { activo: 1 }, order: { orden: 'ASC' } });
  }

  async create(dto: CreateAlianzaDto, actorId: number) {
    const alianza = this.repo.create({ ...dto, user_id_crea: actorId });
    const saved = await this.repo.save(alianza);
    await this.auditoria.log(
      actorId, 'INSERT', 'alianzas', saved.id,
      `Registró alianza con «${saved.nombre}» · orden ${saved.orden} · ${saved.activo ? 'Activo' : 'Inactivo'}`,
    );
    return saved;
  }

  async update(id: number, dto: UpdateAlianzaDto, actorId: number) {
    const alianza = await this.findOne(id);
    Object.assign(alianza, { ...dto, user_id_actua: actorId, fecha_actua: new Date() });
    const saved = await this.repo.save(alianza);
    const cambios = descCambiosAlianza(dto);
    await this.auditoria.log(
      actorId, 'UPDATE', 'alianzas', id,
      `Editó alianza «${saved.nombre}» — ${cambios}`,
    );
    return saved;
  }

  async updateLogo(id: number, logo_url: string, actorId: number) {
    const alianza = await this.findOne(id);
    alianza.logo_url = logo_url;
    alianza.user_id_actua = actorId;
    alianza.fecha_actua = new Date();
    const saved = await this.repo.save(alianza);
    await this.auditoria.log(
      actorId, 'UPDATE', 'alianzas', id,
      `Subió nuevo logo de «${saved.nombre}»`,
    );
    return saved;
  }

  async remove(id: number, actorId: number) {
    const alianza = await this.findOne(id);
    await this.repo.remove(alianza);
    await this.auditoria.log(
      actorId, 'DELETE', 'alianzas', id,
      `Eliminó la alianza con «${alianza.nombre}»`,
    );
    return { message: 'Alianza eliminada' };
  }
}

function descCambiosAlianza(dto: UpdateAlianzaDto): string {
  const partes: string[] = [];
  if (dto.nombre      !== undefined) partes.push(`nombre → «${dto.nombre}»`);
  if (dto.descripcion !== undefined) partes.push('descripción actualizada');
  if (dto.orden       !== undefined) partes.push(`orden → ${dto.orden}`);
  if (dto.activo      !== undefined) partes.push(`estado → ${dto.activo ? 'Activo' : 'Inactivo'}`);
  return partes.length ? partes.join(' · ') : 'sin cambios registrados';
}
