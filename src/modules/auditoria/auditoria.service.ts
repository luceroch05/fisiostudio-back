import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Auditoria } from '../../entities/auditoria.entity';

@Injectable()
export class AuditoriaService {
  constructor(
    @InjectRepository(Auditoria)
    private readonly repo: Repository<Auditoria>,
  ) {}

  async log(
    usuario_id: number | null,
    accion: 'INSERT' | 'UPDATE' | 'DELETE',
    tabla: string,
    registro_id: number,
    descripcion: string,
  ): Promise<void> {
    const registro = this.repo.create({ usuario_id, accion, tabla, registro_id, descripcion });
    await this.repo.save(registro);
  }

  async findAll(tabla?: string,usuario_id?:number): Promise<any[]> {
    let sql = `
      SELECT
        a.id, a.accion, a.tabla, a.registro_id, a.descripcion, a.fecha,
        a.usuario_id,
        COALESCE(u.nombre, 'Sistema') AS usuario_nombre
      FROM auditoria a
      LEFT JOIN usuarios u ON u.id = a.usuario_id
      WHERE 1=1
    `;
    const params: any[] = [];
    if (tabla) {
      sql += ' AND a.tabla = ?';
      params.push(tabla);
    }
    sql += ' ORDER BY a.fecha DESC LIMIT 300';
    return this.repo.query(sql, params);
  }
}
