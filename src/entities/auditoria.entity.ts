import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('auditoria')
export class Auditoria {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: true })
  usuario_id: number | null;

  @Column({ type: 'enum', enum: ['INSERT', 'UPDATE', 'DELETE'] })
  accion: 'INSERT' | 'UPDATE' | 'DELETE';

  @Column({ type: 'varchar', length: 100 })
  tabla: string;

  @Column({ type: 'int', nullable: true })
  registro_id: number | null;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @CreateDateColumn()
  fecha: Date;
}
