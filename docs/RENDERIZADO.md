# Análisis SSG, ISR, SSR y CSR propuesto por IA

## Candidatos y decisiones

| Ruta | Estrategia | Justificación |
|---|---|---|
| `/es`, `/en`, `/fr`, `/it`, `/de` | SSG | Presentación pública, sin usuario ni datos cambiantes. `generateStaticParams` genera los idiomas. |
| `/{locale}/discover` | ISR, 300 segundos | Ranking público no personal; SQL agregado de compras de los últimos 28 días. |
| `/{locale}/books` | SSR + datos del ranking cacheados | Página privada, sesión comprobada en servidor; comparte únicamente datos no personales del ranking. |
| `/{locale}/books/:id` | SSR | Inventario actualizado y acceso autenticado. |
| `/{locale}/spaces` y detalle | SSR | Ocupación actual y agenda; nunca se cachea información de usuario globalmente. |
| `/{locale}/account` | SSR de sesión y CSR del historial | El Client Component llama a `/api/orders` y `/api/reservations`. |

La landing privada de librería no se entrega como HTML estático compartido: eso podría exponer contenido o interferir con la sesión. El ranking tiene una vista pública separada para demostrar ISR y se reutiliza dentro de la vista autenticada. Esto concilia el requisito de proteger las vistas de librería con la generación estática del contenido no personal.

## Políticas

`unstable_cache` en `src/lib/data.ts`: clave `bestsellers-28-days`, etiqueta `bestsellers`, revalidación a 300 segundos. La página pública también exporta `revalidate=300`. Tras una compra, `revalidateTag('bestsellers','max')` marca la información para actualización con stale-while-revalidate. Una petición puede ver el valor anterior mientras se actualiza; no es consistencia inmediata. Stock, pedidos y reservas no utilizan esa caché.

## Demostración

1. Configurar Neon, ejecutar el SQL y compilar con `npm run build`.
2. Mostrar la tabla final: portada `●` (SSG), páginas privadas `ƒ` (dinámicas) y la ruta discover prerenderizada. La leyenda puede variar entre versiones de Next.js.
3. Ejecutar `npm start`, abrir `/es/discover` y revisar la respuesta. En `.next/prerender-manifest.json`, comprobar `initialRevalidateSeconds: 300` para discover.
4. Comprar autenticado, volver al ranking y observar la revalidación (puede requerir una petición posterior). También se puede esperar más de 300 segundos y volver a solicitar la página.
5. Mostrar que los Server Components importan funciones SQL y que el historial cliente usa Route Handlers.

El enunciado recomienda implementar SSG/ISR sin IA, pero no lo prohíbe. En este proyecto la implementación también fue generada con IA; debe declararse explícitamente en la videomemoria y el autor debe entender y validar estas decisiones.
