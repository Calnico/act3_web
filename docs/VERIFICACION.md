# Verificación

## Comprobaciones realizadas durante la construcción

- Instalación de dependencias: correcta; auditoría inicial npm sin vulnerabilidades.
- `npm run build`: compilación de producción y TypeScript correctos.
- `npm test`: tres pruebas superadas. Reglas de compra y reserva (cantidades enteras, límites, duración y fechas futuras) y ejecución real del DDL/seed en PostgreSQL embebido con PGlite. Se verificaron seed repetible, rechazo de solapamientos, aceptación de reservas contiguas, liberación por cancelación y restricciones de stock. PGlite solo se usa en pruebas; la aplicación usa PostgreSQL mediante `postgres`.
- `npm run test:smoke`: cinco portadas traducidas responden 200; 25 rutas privadas redirigen con 307 sin sesión; siete endpoints devuelven 401; idioma inexistente devuelve 404. Se comprueba el manifiesto de producción: portada SSG y discover con revalidación de 300 segundos.
- Tabla de rutas: portada SSG y páginas privadas dinámicas. ISR configurado a 300 segundos en discover.
- Capturas de Chrome a 375, 1280, 1440 y 1920 píxeles: portada revisada en móvil y escritorio. La revisión visual no cubre las vistas autenticadas todavía.
- Revisión de diseño: el analizador señala el nombre obligatorio «Nexus» como nombre genérico y no reconoce el CSS heredado de la vista de error. Son hallazgos del analizador documentados, no cambios de requisitos. Las líneas laterales en las cubiertas representan el lomo y la del aviso identifica la configuración pendiente.

## Pendientes de integración externa

- Conexión remota a Neon verificada: `npm run db:setup` ejecutó DDL y seed correctamente. El build con `DATABASE_URL` también terminó correctamente y `/es/discover` respondió 200 mostrando el catálogo procedente de Neon. Quedan por probar los flujos autenticados y la concurrencia en Neon.
- Auth0 configurado localmente. Build correcto y `/auth/login?returnTo=/es/books` devuelve 307 al endpoint `/authorize` del tenant configurado, con conexión `google-oauth2` y callback `http://localhost:3000/auth/callback`. Pendiente completar el acceso interactivo con Google y comprobar el callback y la sesión real.
- Verificar compras/reservas de extremo a extremo, concurrencia con dos cuentas y persistencia después de reiniciar.
- Confirmar URL pública y variables de producción en Vercel.

Estos puntos requieren configuración externa y no se presentan como pruebas superadas.
