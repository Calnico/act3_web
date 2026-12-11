# Registro honesto del uso de IA

## Interacciones realizadas

El usuario proporcionó los documentos `mudidein07_act3.docx` y `mudidein07_act2.docx`, indicó que no existía el proyecto anterior y solicitó construir todo desde cero. Aportó Nexus como nombre, público universitario y la misma prioridad para librería y coworking, sin preferencia de color.

El asistente analizó ambos documentos, propuso la arquitectura y generó código de la aplicación, DDL, seed, traducciones, documentación y reglas de validación. El historial de esta conversación es la evidencia original. No se deben presentar los ejemplos siguientes como prompts independientes realmente ejecutados.

## Prompts para reproducir tareas específicas

- «Diseña un modelo PostgreSQL para usuarios de Auth0, publicaciones categorizadas, pedidos con precios históricos y espacios con reservas sin solapamiento. Genera DDL con claves, restricciones e índices». Resultado correspondiente: `database/schema.sql`.
- «Genera INSERT idempotentes con diez libros, dos revistas, cuatro categorías y cuatro espacios ficticios para probar Nexus». Resultado: `database/seed.sql`.
- «Traduce la interfaz universitaria de Nexus al inglés, francés, italiano y alemán, conservando las claves tipadas y traduciendo también estados, formularios y errores». Resultado: `src/lib/messages.ts`; categorías y descripciones del catálogo de prueba en `src/lib/content.ts`.
- «Analiza qué páginas pueden usar SSG e ISR sin cachear información personal y cuáles deben ser SSR o CSR». Resultado: `docs/RENDERIZADO.md`.

## Medición pendiente del autor

No se han medido porcentajes de acierto ni ahorro de tiempo; no sería correcto inventarlos. Tras revisar las respuestas y completar las pruebas, registrar:

| Medida | Cómo obtenerla |
|---|---|
| Correctas/parcialmente correctas | Clasificar cada respuesta revisada y dividir por el total evaluado |
| Incorrectas | Respuestas con errores sustanciales / total evaluado |
| Líneas generadas | Contar líneas de código de los archivos nuevos; distinguir código, SQL y documentación |
| Tiempo ahorrado | Comparar tiempo real invertido con una estimación razonada del trabajo manual |

Declaración: prácticamente todo el código inicial fue generado por IA. Las verificaciones automáticas no sustituyen la revisión del autor, la prueba del OAuth real, la persistencia ni el despliegue. Anotar aquí las correcciones humanas posteriores.
