-- =============================================
-- SEED: Usuario administrador inicial
-- Contraseña: Admin1234
-- =============================================
INSERT INTO usuarios (nombre, email, contrasena, rol, activo)
VALUES (
  'Administrador',
  'admin@fisiostudio.com',
  '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'admin',
  1
);

-- =============================================
-- NOTA: Agregar columna solo_una_vez a popups
-- Ejecutar si quieres el control "mostrar una sola vez"
-- (el frontend lo maneja con localStorage)
-- =============================================
-- ALTER TABLE popups ADD COLUMN solo_una_vez TINYINT(1) DEFAULT 0 AFTER activo;
