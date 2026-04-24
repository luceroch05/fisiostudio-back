import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Exclude } from 'class-transformer';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  nombre: string;

  @Column({ length: 150, unique: true })
  email: string;

  @Exclude()
  @Column({ length: 255 })
  contrasena: string;

  @Column({ type: 'enum', enum: ['admin', 'editor'], default: 'editor' })
  rol: 'admin' | 'editor';

  @Column({ type: 'tinyint', default: 1 })
  activo: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
