import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('alianzas')
export class Alianza {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150, nullable: true })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ length: 255, nullable: true })
  logo_url: string;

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
