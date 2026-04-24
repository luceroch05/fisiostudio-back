import * as bcrypt from 'bcrypt';
import * as mysql from 'mysql2/promise';
import * as dotenv from 'dotenv';

dotenv.config();

async function main() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'fisiostudio',
  });

  const password = 'Admin1234';
  const hash = await bcrypt.hash(password, 10);

  const [rows]: any = await conn.execute(
    'SELECT id FROM usuarios WHERE email = ?',
    ['admin@fisiostudio.com'],
  );

  if (rows.length > 0) {
    console.log('El usuario admin ya existe.');
  } else {
    await conn.execute(
      'INSERT INTO usuarios (nombre, email, contrasena, rol, activo) VALUES (?, ?, ?, ?, ?)',
      ['Administrador', 'admin@fisiostudio.com', hash, 'admin', 1],
    );
    console.log('✅ Usuario admin creado:');
    console.log('   Email:      admin@fisiostudio.com');
    console.log('   Contraseña: Admin1234');
  }

  await conn.end();
}

main().catch(console.error);
