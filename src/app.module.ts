import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Usuario } from './entities/usuario.entity';
import { Staff } from './entities/staff.entity';
import { StaffCurso } from './entities/staff-curso.entity';
import { Popup } from './entities/popup.entity';
import { Alianza } from './entities/alianza.entity';
import { Servicio } from './entities/servicio.entity';
import { Auditoria } from './entities/auditoria.entity';

import { AuditoriaModule } from './modules/auditoria/auditoria.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { StaffModule } from './modules/staff/staff.module';
import { StaffCursosModule } from './modules/staff-cursos/staff-cursos.module';
import { PopupsModule } from './modules/popups/popups.module';
import { AlianzasModule } from './modules/alianzas/alianzas.module';
import { ServiciosModule } from './modules/servicios/servicios.module';
import { PublicModule } from './modules/public/public.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 3306),
        username: config.get('DB_USER', 'root'),
        password: config.get('DB_PASS', 'admin'),
        database: config.get('DB_NAME', 'fisiostudio'),
        entities: [Usuario, Staff, StaffCurso, Popup, Alianza, Servicio, Auditoria],
        synchronize: false,
        timezone: 'local',
      }),
      inject: [ConfigService],
    }),

    AuditoriaModule,
    AuthModule,
    UsuariosModule,
    StaffModule,
    StaffCursosModule,
    PopupsModule,
    AlianzasModule,
    ServiciosModule,
    PublicModule,
  ],
})
export class AppModule {}
