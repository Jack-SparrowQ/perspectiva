# Arquitectura

```text
Navegador (React + Vite) ── GET /api/scenarios ──> API (Spring Boot) ──> PostgreSQL
  respuestas y cálculo                               solo lectura         contenido
```

- **Frontend (`apps/web/`)**: muestra las pantallas, guarda las respuestas en memoria y calcula los
  resultados. Las respuestas no se envían al servidor y se pierden al recargar.
- **API (`apps/api/`)**: entrega las situaciones activas con sus preguntas, respuestas y pesos.
- **PostgreSQL**: guarda el contenido. Hibernate crea o amplía las tablas (`ddl-auto: update`) y
  `data.sql` inserta o actualiza el contenido en cada arranque.

## Organización

El repositorio es un [monorepo](decisions/0001-monorepo.md). En `apps/web/src`:

- `features/`: una carpeta por funcionalidad (`home`, `questionnaire`, `results` y `library`).
- `components/ui/`: componentes de interfaz compartidos.
- `lib/`, `types/` y `data/`: cliente de la API, tipos compartidos y patrones.

En `apps/api`, el código Java está organizado por capas.

## API

| Método y ruta             | Respuesta                                       |
| ------------------------- | ----------------------------------------------- |
| `GET /api/health`         | Estado de la API                                |
| `GET /api/scenarios`      | Situaciones activas, en orden                   |
| `GET /api/scenarios/{id}` | Una situación; 404 si no existe, 400 si el id no es un número |

## Contenido

| Contenido                                  | Dónde está                                         |
| ------------------------------------------ | -------------------------------------------------- |
| Situaciones, preguntas, respuestas y pesos | `apps/api/src/main/resources/data.sql`        |
| Patrones                                   | `apps/web/src/data/patterns.ts`               |
| Imágenes                                   | `apps/web/public/scenary-images` y `library-images` |

- El `pattern_id` de cada peso debe coincidir con el `id` de un patrón. Nada lo comprueba
  automáticamente.
- Borrar una fila de `data.sql` **no** la borra de una base que ya existe.

## Cálculo

Está en `apps/web/src/features/questionnaire/evaluateAnswers.ts`, sin dependencias de React:

1. Puntuación = suma de los pesos de las respuestas elegidas.
2. Porcentaje = puntuación / máximo posible del patrón × 100.
3. Un patrón necesita pesos en **al menos 2 preguntas** para poder destacar o mostrar un porcentaje.
   Si no los tiene, aparece como «Sin preguntas suficientes».
