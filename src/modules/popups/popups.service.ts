import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import { Popup } from '../../entities/popup.entity';
import { CreatePopupDto } from './dto/create-popup.dto';
import { UpdatePopupDto } from './dto/update-popup.dto';
import { AuditoriaService } from '../auditoria/auditoria.service';

@Injectable()
export class PopupsService {
  constructor(
    @InjectRepository(Popup)
    private readonly repo: Repository<Popup>,
    private readonly auditoria: AuditoriaService,
  ) {}

  findAll() {
    return this.repo.find({ order: { created_at: 'DESC' } });
  }

  async findOne(id: number) {
    const p = await this.repo.findOne({ where: { id } });
    if (!p) throw new NotFoundException('Popup no encontrado');
    return p;
  }

  findActivos() {
    const now = new Date();
    return this.repo.find({
      where: {
        activo: 1,
        fecha_inicio: LessThanOrEqual(now),
        fecha_fin: MoreThanOrEqual(now),
      },
      order: { created_at: 'DESC' },
    });
  }

  async create(dto: CreatePopupDto, actorId: number) {
    const popup = this.repo.create({ ...dto, user_id_crea: actorId });
    const saved = await this.repo.save(popup);
    const titulo = saved.titulo ? `«${saved.titulo}»` : '(sin título)';
    await this.auditoria.log(
      actorId, 'INSERT', 'popups', saved.id,
      `Creó el popup ${titulo} · ${saved.activo ? 'Activo' : 'Inactivo'}${saved.whatsapp_mensaje ? ' · con botón WhatsApp' : ''}`,
    );
    return saved;
  }

  async update(id: number, dto: UpdatePopupDto, actorId: number) {
    const popup = await this.findOne(id);
    Object.assign(popup, { ...dto, user_id_actua: actorId, fecha_actua: new Date() });
    const saved = await this.repo.save(popup);
    const titulo = saved.titulo ? `«${saved.titulo}»` : '(sin título)';
    const cambios = descCambiosPopup(dto);
    await this.auditoria.log(
      actorId, 'UPDATE', 'popups', id,
      `Editó el popup ${titulo} — ${cambios}`,
    );
    return saved;
  }

  async updateImagen(id: number, imagen_url: string, actorId: number) {
    const popup = await this.findOne(id);
    popup.imagen_url = imagen_url;
    popup.user_id_actua = actorId;
    popup.fecha_actua = new Date();
    const saved = await this.repo.save(popup);
    const titulo = saved.titulo ? `«${saved.titulo}»` : '(sin título)';
    await this.auditoria.log(
      actorId, 'UPDATE', 'popups', id,
      `Subió nueva imagen al popup ${titulo}`,
    );
    return saved;
  }

  async remove(id: number, actorId: number) {
    const popup = await this.findOne(id);
    const titulo = popup.titulo ? `«${popup.titulo}»` : '(sin título)';
    await this.repo.remove(popup);
    await this.auditoria.log(
      actorId, 'DELETE', 'popups', id,
      `Eliminó el popup ${titulo}`,
    );
    return { message: 'Popup eliminado' };
  }
}

function descCambiosPopup(dto: UpdatePopupDto): string {
  const partes: string[] = [];
  if (dto.titulo           !== undefined) partes.push(`título → «${dto.titulo || '(vacío)'}»`);
  if (dto.descripcion      !== undefined) partes.push('descripción actualizada');
  if (dto.activo           !== undefined) partes.push(`estado → ${dto.activo ? 'Activo' : 'Inactivo'}`);
  if (dto.fecha_inicio     !== undefined) partes.push(`inicio → ${dto.fecha_inicio ? new Date(dto.fecha_inicio).toLocaleDateString('es-PE') : '—'}`);
  if (dto.fecha_fin        !== undefined) partes.push(`fin → ${dto.fecha_fin ? new Date(dto.fecha_fin).toLocaleDateString('es-PE') : '—'}`);
  if (dto.whatsapp_mensaje !== undefined) partes.push(dto.whatsapp_mensaje ? 'mensaje WhatsApp actualizado' : 'mensaje WhatsApp eliminado');
  return partes.length ? partes.join(' · ') : 'sin cambios registrados';
}
