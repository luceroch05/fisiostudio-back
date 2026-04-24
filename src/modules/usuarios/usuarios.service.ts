import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Usuario } from '../../entities/usuario.entity';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { AuditoriaService } from '../auditoria/auditoria.service';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly repo: Repository<Usuario>,
    private readonly auditoria: AuditoriaService,
  ) {}

  findAll() {
    return this.repo.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number) {
    const u = await this.repo.findOne({ where: { id } });
    if (!u) throw new NotFoundException('Usuario no encontrado');
    return u;
  }

  async create(dto: CreateUsuarioDto, actorId: number) {
    const existe = await this.repo.findOne({ where: { email: dto.email } });
    if (existe) throw new ConflictException('El email ya está registrado');

    const hash = await bcrypt.hash(dto.contrasena, 10);
    const usuario = this.repo.create({ ...dto, contrasena: hash });
    const saved = await this.repo.save(usuario);

    await this.auditoria.log(
      actorId, 'INSERT', 'usuarios', saved.id,
      `Creó el usuario «${saved.nombre}» (${saved.email}) · rol: ${saved.rol} · ${saved.activo ? 'Activo' : 'Inactivo'}`,
    );
    return saved;
  }

  async update(id: number, dto: UpdateUsuarioDto, actorId: number) {
    const usuario = await this.findOne(id);

    if (dto.contrasena) {
      dto.contrasena = await bcrypt.hash(dto.contrasena, 10);
    }

    Object.assign(usuario, dto);
    const saved = await this.repo.save(usuario);
    const cambios = descCambiosUsuario(dto);
    await this.auditoria.log(
      actorId, 'UPDATE', 'usuarios', id,
      `Editó al usuario «${saved.nombre}» (${saved.email}) — ${cambios}`,
    );
    return saved;
  }

  async remove(id: number, actorId: number) {
    const usuario = await this.findOne(id);
    await this.repo.remove(usuario);
    await this.auditoria.log(
      actorId, 'DELETE', 'usuarios', id,
      `Eliminó al usuario «${usuario.nombre}» (${usuario.email}) · rol era: ${usuario.rol}`,
    );
    return { message: 'Usuario eliminado' };
  }
}

function descCambiosUsuario(dto: UpdateUsuarioDto): string {
  const partes: string[] = [];
  if (dto.nombre     !== undefined) partes.push(`nombre → «${dto.nombre}»`);
  if (dto.email      !== undefined) partes.push(`email → ${dto.email}`);
  if (dto.rol        !== undefined) partes.push(`rol → ${dto.rol}`);
  if (dto.activo     !== undefined) partes.push(`estado → ${dto.activo ? 'Activo' : 'Inactivo'}`);
  if (dto.contrasena !== undefined) partes.push('contraseña cambiada');
  return partes.length ? partes.join(' · ') : 'sin cambios registrados';
}
