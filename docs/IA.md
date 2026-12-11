# Uso de inteligencia artificial

## Aplicación en el proyecto

Se utilizó un asistente de IA para las traducciones de la aplicación, el análisis de las páginas candidatas a SSG e ISR y el apoyo a la implementación y documentación técnica.

### Internacionalización

- Idiomas: español, inglés, francés, italiano y alemán.
- Resultados: diccionarios de interfaz en `src/lib/messages.ts` y traducciones de categorías y descripciones en `src/lib/content.ts`.
- Revisión: comprobar navegación, formularios, estados de carga, errores y formatos de moneda y fecha en cada idioma.

### Análisis de SSG e ISR

- Resultado: estrategia documentada en `docs/RENDERIZADO.md`.
- Candidatos: portada pública con SSG y ranking de libros con ISR a 300 segundos.
- Validación: build de producción, manifiesto de prerenderizado y protección de los datos personales en las vistas dinámicas.

## Prompts y resultados

Los siguientes prompts recogen las instrucciones de trabajo para las traducciones y el análisis de renderizado de Nexus.

### Prompt 1. Traducciones de la aplicación

```text
Actúa como especialista en internacionalización de aplicaciones Next.js.

Nexus es una aplicación universitaria con una librería y espacios de coworking.
Su idioma de origen es el español y debe admitir también inglés, francés,
italiano y alemán.

Genera las traducciones de los textos de navegación, inicio y cierre de sesión,
catálogo, categorías, filtros, compra, historial, disponibilidad de espacios,
reservas, cancelaciones, formularios y mensajes de carga, éxito y error.
Incluye las descripciones del catálogo de prueba y de los espacios.

Conserva las mismas claves de los diccionarios en todos los idiomas y su
compatibilidad con TypeScript. Mantén Nexus, los nombres de los autores y los
títulos originales de las publicaciones. Usa un tono claro y coherente para
estudiantes y personal universitario.

Separa la traducción de textos del formato de fechas y moneda: indica cómo
usar Intl.DateTimeFormat e Intl.NumberFormat para cada idioma.
```

**Resultado disponible en el proyecto:**

- `src/lib/messages.ts`: diccionarios tipados de interfaz para los cinco idiomas.
- `src/lib/content.ts`: traducciones de categorías y descripciones.
- `src/lib/locales.ts`: idiomas admitidos y formato de precios.
- `src/components/local-time.tsx`: formato de fechas según idioma y zona horaria del navegador.

Ejemplos de las traducciones utilizadas:

| Texto | Español | Inglés | Francés | Italiano | Alemán |
|---|---|---|---|---|---|
| Acceso | Iniciar sesión | Sign in | Se connecter | Accedi | Anmelden |
| Compra | Comprar | Buy | Acheter | Acquista | Kaufen |
| Reservas propias | Mis reservas | My bookings | Mes réservations | Le mie prenotazioni | Meine Buchungen |

**Comprobación:** cambiar entre `/es`, `/en`, `/fr`, `/it` y `/de` y revisar menús, formularios, mensajes, precios y fechas.

### Prompt 2. Análisis de candidatos a SSG e ISR

```text
Analiza la estrategia de renderizado de Nexus, una aplicación con Next.js
App Router, PostgreSQL y autenticación mediante Auth0.

La aplicación tiene una portada pública en cinco idiomas, un ranking de los
diez libros más vendidos en los últimos 28 días, un catálogo con filtros,
detalle de publicaciones e inventario, compras e historial personal y espacios
de coworking con ocupación, agenda y reservas.

Propón qué páginas y datos pueden beneficiarse de SSG e ISR y cuáles deben
permanecer dinámicos mediante SSR o consultarse desde el cliente con CSR.
Justifica cada decisión según frecuencia de actualización, personalización
y necesidad de autenticación.

Propón una política de revalidación para el ranking y explica cómo actualizar
su caché tras una compra. No incluyas sesiones, pedidos personales ni reservas
en una caché pública compartida. Explica cómo comprobar las estrategias con
un build de producción y el manifiesto de prerenderizado.

Entrega el análisis y las recomendaciones, sin modificar el código.
```

**Resultado aplicado y documentado en `docs/RENDERIZADO.md`:**

| Página o dato | Estrategia | Motivo |
|---|---|---|
| Portadas de los cinco idiomas | SSG | Contenido público estable e independiente de la sesión |
| Ranking público en `/{locale}/discover` | ISR, 300 segundos | Datos agregados que admiten actualización periódica |
| Ranking reutilizado en librería | Caché de datos con revalidación | Reutilizar el agregado sin cachear la página privada |
| Catálogo, detalles y espacios privados | SSR | Comprobar sesión y consultar información actual |
| Historial en Mi actividad | CSR sobre API autenticada | Obtener únicamente los datos del usuario conectado |

**Política utilizada:** `revalidate = 300` en la página del ranking y `unstable_cache` con la etiqueta `bestsellers`. Tras una compra se llama a `revalidateTag('bestsellers', 'max')`. La actualización admite servir temporalmente el valor anterior mientras se regenera; no implica actualizar automáticamente una pestaña abierta.

**Comprobación:** ejecutar `npm run build`, revisar la tabla de rutas y buscar `initialRevalidateSeconds: 300` para `/es/discover` en `.next/prerender-manifest.json`.

## Métricas solicitadas

Completar las siguientes estimaciones a partir de la revisión del trabajo:

| Métrica | Valor | Criterio |
|---|---|---|
| Respuestas correctas o parcialmente correctas | Pendiente de evaluación | Respuestas aceptadas o corregidas parcialmente / total revisado |
| Respuestas incorrectas | Pendiente de evaluación | Respuestas descartadas por errores / total revisado |
| Líneas de código generadas con IA | Pendiente de recuento | Recuento aproximado del código generado utilizado |
| Tiempo ahorrado | Pendiente de estimación | Comparación razonada con el tiempo de implementación manual |
