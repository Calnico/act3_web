# Guía de entrega y videomemoria

## Pendientes del autor

- Crear/configurar Neon y Auth0, ejecutar `npm run db:setup` y comprobar compras y reservas reales.
- Desplegar en Vercel y registrar aquí la URL pública: **pendiente**.
- Ejecutar la matriz manual de `ARQUITECTURA.md` con dos cuentas para comprobar conflictos y propiedad de reservas.
- Revisar traducciones, comprender el código y completar las métricas de `IA.md` con evidencia.
- Grabar la videomemoria. Si hay equipo, distribuir tiempos similares y registrar el grupo en el aula virtual.
- Añadir `Autores.txt` con nombres completos solo si se entrega en grupo.

## Guion orientativo de 15 minutos

| Tiempo | Contenido |
|---|---|
| 0:00–1:00 | Objetivo de Nexus y arquitectura |
| 1:00–3:00 | Build, rutas SSG/SSR, ISR de 300 segundos y justificación |
| 3:00–4:00 | Acceso sin sesión y protección de páginas/API |
| 4:00–7:00 | Login real Google, librería, categorías, filtros, detalle, compra e historial |
| 7:00–10:00 | Coworking: capacidad, ocupantes, agenda, reserva, conflicto y cancelación |
| 10:00–12:00 | Cinco idiomas, rutas, moneda y fechas; mostrar Neon y URL pública |
| 12:00–14:00 | Prompts/resultados IA, métricas reales, revisión de SSG/ISR y traducciones |
| 14:00–15:00 | Cerrar sesión, demostrar protección nuevamente y conclusiones |

Si también se presenta la actividad 2 de forma independiente, su vídeo debe centrarse en modelo relacional, implementación REST y pruebas con Postman.

## Contenido del ZIP

Incluir el proyecto sin `node_modules`, `.next`, `.git`, `.vercel` ni archivos `.env.local`; conservar `.env.example`, `package-lock.json`, `database/schema.sql` y `database/seed.sql`. Añadir MP4 o un archivo con enlace público de OneDrive de UNIR; comprobar el enlace en incógnito. El proyecto va dentro del ZIP sin otro ZIP anidado.

No dar por completada la entrega hasta comprobar la autenticación, PostgreSQL y despliegue real y adjuntar la videomemoria obligatoria.
