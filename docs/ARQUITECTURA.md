# Modelo relacional y API

```mermaid
erDiagram
  USERS ||--o{ ORDERS : compra
  ORDERS ||--|{ ORDER_ITEMS : contiene
  BOOKS ||--o{ ORDER_ITEMS : aparece
  CATEGORIES ||--o{ BOOKS : clasifica
  USERS ||--o{ RESERVATIONS : reserva
  SPACES ||--o{ RESERVATIONS : ocupa
```

Libros y revistas comparten `books` y se distinguen por `kind`. Cada publicación tiene una categoría. Un pedido tiene líneas con cantidad y precio histórico: un cambio de precio no modifica el historial. Un usuario se identifica por `auth0_sub` único. Una reserva asigna un espacio completo a un usuario durante un intervalo semiabierto [inicio, fin), por lo que dos reservas consecutivas son válidas. `cancelled_at` conserva el historial y libera el intervalo. La restricción de exclusión protege contra carreras entre procesos.

La compra resta stock mediante `UPDATE ... WHERE stock >= cantidad RETURNING`, y crea pedido y línea en la misma transacción. Si no hay existencias, se revierte todo y se devuelve 409.

## API REST

Todas las rutas requieren una cookie de sesión Auth0. Respuestas: `{ "data": ... }` o `{ "error": "codigo" }`. Sin sesión: 401. JSON incorrecto o validación fallida: 400; origen incorrecto: 403; recurso inexistente: 404; conflicto de inventario/horario: 409; fallo del servicio: 500. Las respuestas privadas llevan `Cache-Control: private, no-store` (errores: `no-store`).

| Método | Ruta | Uso |
|---|---|---|
| GET | `/api/books?q=&category=&year=&kind=` | Catálogo y filtros; `kind=book` o `magazine` |
| GET | `/api/books/:id` | Publicación individual |
| GET | `/api/categories` | Categorías |
| GET | `/api/spaces` | Espacios y reservas futuras/en curso |
| GET | `/api/spaces/:id` | Espacio individual |
| GET | `/api/orders` | Compras del usuario autenticado |
| POST | `/api/orders` | Compra, JSON `{"bookId":1,"quantity":1}` |
| GET | `/api/reservations` | Reservas propias |
| POST | `/api/reservations` | JSON `{"spaceId":1,"startsAt":"2030-01-01T10:00:00.000Z","endsAt":"2030-01-01T11:00:00.000Z"}`; ajustar a fecha futura |
| DELETE | `/api/reservations/:id` | Cancelar una reserva futura propia |

No hay endpoints de login simulado. El login real es `/auth/login`, callback `/auth/callback`, salida `/auth/logout`.

## Prueba manual integrada

1. Sin iniciar sesión, abrir `/api/books`: debe devolver 401. Abrir `/es/books`: debe redirigir a login.
2. Iniciar sesión y abrir `/api/books?kind=magazine`: debe devolver solo revistas.
3. Comprar desde el detalle de un libro. Revisar la reducción de stock y la aparición en Mi actividad. Intentar comprar más stock del disponible: 409.
4. Reservar un espacio futuro de una hora. Intentar reservar el mismo intervalo desde otra sesión: 409. Un intervalo contiguo debe aceptarse.
5. Verificar agenda y nombre del ocupante. Cancelar desde Mi actividad y comprobar que el intervalo vuelve a estar disponible.
6. Intentar cancelar una reserva de otra cuenta: 404. Cerrar sesión y comprobar 401 y redirecciones nuevamente.

En Postman se puede importar una petición del navegador mediante Copy as cURL (incluye cookie de sesión; no compartir ni guardar en el repositorio). Para mutaciones incluir `Origin` igual a `APP_BASE_URL` y `Content-Type: application/json`.
