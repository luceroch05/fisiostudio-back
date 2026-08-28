import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('servicios')
export class Servicio {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150, nullable: true })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'text', nullable: true })
  detalle: string;

  @Column({ type: 'text', nullable: true })
  beneficios: string;

  @Column({ length: 80, nullable: true })
  tag: string;

  @Column({ length: 255, nullable: true })
  imagen_url: string;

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
}
