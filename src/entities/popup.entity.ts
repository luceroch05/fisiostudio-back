import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('popups')
export class Popup {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150, nullable: true })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ length: 255, nullable: true })
  imagen_url: string;

  @Column({ type: 'datetime', nullable: true })
  fecha_inicio: Date;

  @Column({ type: 'datetime', nullable: true })
  fecha_fin: Date;

  @Column({ type: 'tinyint', default: 1 })
  activo: number;

  @Column({ type: 'text', nullable: true })
  whatsapp_mensaje: string;

  @Column({ nullable: true })
  user_id_crea: number;

  @Column({ nullable: true })
  user_id_actua: number;

  @Column({ type: 'timestamp', nullable: true })
  fecha_actua: Date;

  @CreateDateColumn()
  created_at: Date;
}
