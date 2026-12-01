# Arquitectura

```text
Navegador (React + Vite) ── GET /api/scenarios ──> API (Spring Boot) ──> PostgreSQL
  respuestas y cálculo                               solo lectura         contenido
```

- **Frontend (`frontend/`)**: muestra las pantallas, guarda las respuestas en memoria y calcula los
  resultados. Las respuestas no se envían al servidor y se pierden al recargar.
- **API (`mindworks-api/`)**: entrega las situaciones activas con sus preguntas, respuestas y pesos.
- **PostgreSQL**: guarda el contenido. Hibernate crea o amplía las tablas (`ddl-auto: update`) y
  `data.sql` inserta o actualiza el contenido en cada arranque.

## API

| Método y ruta             | Respuesta                                       |
| ------------------------- | ----------------------------------------------- |
| `GET /api/health`         | Estado de la API                                |
| `GET /api/scenarios`      | Situaciones activas, en orden                   |
| `GET /api/scenarios/{id}` | Una situación; 404 si no existe, 400 si el id no es un número |

## Contenido

| Contenido                                  | Dónde está                                         |
| ------------------------------------------ | -------------------------------------------------- |
| Situaciones, preguntas, respuestas y pesos | `mindworks-api/src/main/resources/data.sql`        |
| Patrones                                   | `frontend/src/data/patterns.mock.ts`               |
| Imágenes                                   | `frontend/public/scenary-images` y `library-images` |

- El `pattern_id` de cada peso debe coincidir con el `id` de un patrón. Nada lo comprueba
  automáticamente.
- Borrar una fila de `data.sql` **no** la borra de una base que ya existe.

## Cálculo

Está en `frontend/src/hooks/questionnaire/evaluateAnswers.ts`, sin dependencias de React:

1. Puntuación = suma de los pesos de las respuestas elegidas.
2. Porcentaje = puntuación / máximo posible del patrón × 100.
3. Un patrón necesita pesos en **al menos 2 preguntas** para poder destacar o mostrar un porcentaje.
   Si no los tiene, aparece como «Sin preguntas suficientes».
