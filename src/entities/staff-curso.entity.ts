import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Staff } from './staff.entity';

@Entity('staff_cursos')
export class StaffCurso {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'staff_id' })
  staff_id: number;

  @ManyToOne(() => Staff, (staff) => staff.cursos, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'staff_id' })
  staff: Staff;

  @Column({ type: 'text' })
  descripcion: string;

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
}
