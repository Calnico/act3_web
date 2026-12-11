# Nexus — librería y coworking universitario

Aplicación académica construida desde cero para cubrir las actividades 2 y 3. Next.js App Router, React, TypeScript, PostgreSQL, Auth0 con Google y cinco idiomas.

## Arranque

Requiere Node.js 24 (probado con 24.14.1) y npm.

```sh
npm ci
```

Crea `.env.local` usando `.env.example` y configura los servicios siguientes. Sin credenciales puedes ejecutar `npm run dev` y visitar `http://localhost:3000/es`: la portada funciona, el login explica la configuración pendiente y las rutas privadas redirigen al login. No se simula una sesión ni se sustituyen los datos de PostgreSQL por datos en memoria.

## 1. PostgreSQL en Neon

1. Crea un proyecto en https://neon.tech y copia la cadena de conexión de PostgreSQL en `DATABASE_URL` de `.env.local`.
2. Ejecuta `npm run db:setup`. Se ejecutan `database/schema.sql` y `database/seed.sql` en una transacción. Alternativamente, ejecútalos en ese orden en el editor SQL de Neon.
3. El esquema usa `btree_gist` para impedir reservas simultáneas del mismo espacio incluso ante peticiones concurrentes.

El seed contiene 10 libros, 2 revistas, 4 categorías, 4 espacios y un pedido ficticio para demostrar el ranking. Es contenido de prueba, no ventas reales. El ranking considera una ventana móvil de 28 días. La reejecución del seed no repone existencias ni altera compras existentes.

## 2. Auth0 con Google

1. Crea una aplicación **Regular Web Application** en https://auth0.com.
2. Habilita la conexión social Google (`google-oauth2`) para esa aplicación. Para un despliegue real configura tus propias credenciales de Google en Auth0.
3. Configura en Auth0:
   - Allowed Callback URLs: `http://localhost:3000/auth/callback`
   - Allowed Logout URLs: `http://localhost:3000`
   - Allowed Web Origins: `http://localhost:3000`
4. Copia dominio (sin `https://`), client ID y client secret en `.env.local`.
5. Genera `AUTH0_SECRET` con `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
6. Define `APP_BASE_URL=http://localhost:3000` y reinicia el servidor.

El SDK gestiona OAuth/OIDC, callback, cookies de sesión e inicio/cierre de sesión. PostgreSQL almacena el `sub` de Auth0, nombre visible y correo, no contraseñas. La API obtiene el usuario de la sesión y nunca acepta un identificador de usuario enviado por el cliente. Las mutaciones exigen origen coincidente.

## 3. Ejecución y verificaciones

```sh
npm run dev
npm run typecheck
npm test
npm run build
npm run test:smoke
npm start
```

Para comprobar ISR usa producción (`build` y `start`), no el servidor de desarrollo. Configura Neon **antes del build** para generar el ranking con datos reales. Si compilaste sin `DATABASE_URL`, vuelve a compilar al configurarla.

## 4. Vercel

1. Sube este repositorio a tu cuenta de GitHub e impórtalo en Vercel como proyecto Next.js.
2. Añade las seis variables de `.env.example` a Production (y a Preview si lo necesitas).
3. Define `APP_BASE_URL` con el origen HTTPS definitivo de Vercel.
4. Añade en Auth0 ese origen a Allowed Logout URLs y Allowed Web Origins, y `https://TU-DOMINIO/auth/callback` a Allowed Callback URLs.
5. Despliega y verifica inicio/cierre de sesión, compras y reservas desde la URL pública.

No incluyas `.env.local` ni credenciales en Git o en el ZIP. No se ha realizado un despliegue desde este entorno: requiere las cuentas del autor.

## Arquitectura y entrega

- `src/app/[locale]`: rutas en es, en, fr, it y de.
- `src/app/[locale]/(protected)`: vistas privadas SSR.
- `src/app/api`: Route Handlers con autenticación y persistencia real.
- `src/lib/data.ts`: acceso SQL directo desde componentes servidor; nunca se llama por HTTP a la propia API.
- `src/components/activity.tsx`: historial CSR obtenido mediante la API.
- `database/`: DDL y datos de prueba.
- `docs/`: modelo, API, estrategia de caché, uso de IA y guía de entrega.

La librería usa filtros persistidos en la URL, categorías desplegables, catálogo de libros/revistas, detalles, compra atómica con control de stock e historial. Coworking muestra espacios de una planta, capacidad, estado actual y agenda con ocupantes, detalles, reservas y cancelación de reservas futuras propias. Las horas se guardan en UTC y se muestran en la zona local del navegador; los precios usan `Intl.NumberFormat`.

El selector de idioma mantiene la ruta actual al cambiar el idioma. Los títulos de obras y nombres propios del catálogo se conservan en su idioma original. La interfaz, las categorías y las descripciones del catálogo de prueba se traducen con diccionarios tipados generados por IA.

Consulta `docs/ENTREGA.md` para los pasos pendientes que debe realizar el autor antes de entregar.
