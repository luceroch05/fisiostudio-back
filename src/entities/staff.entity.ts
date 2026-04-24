import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { StaffCurso } from './staff-curso.entity';

@Entity('staff')
export class Staff {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ length: 20, nullable: true })
  codigo_medico: string;

  @Column({ length: 255, nullable: true })
  foto_url: string;

  @Column({ default: 1 })
  orden: number;

  @Column({ type: 'tinyint', default: 1 })
  activo: number;

  @Column({ nullable: true })
  user_id_crea: number;

  @Column({ nullable: true })
  user_id_actua: number;

  @Column({ type: 'timestamp', nullable: true })
  fecha_actua: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => StaffCurso, (curso) => curso.staff, { cascade: true, eager: true })
  cursos: StaffCurso[];
}
