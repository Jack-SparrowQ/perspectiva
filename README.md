# Perspectiva — ¿Cómo funciona mi mente?

Aplicación web educativa y anónima para explorar patrones de pensamiento a partir de situaciones
cotidianas. **No es una herramienta de diagnóstico.**

## Estructura

```text
apps/
  web/      React + Vite (npm workspace)
  api/      Spring Boot + PostgreSQL (Maven)
docs/       requisitos, arquitectura y decisiones
scripts/    utilidades para los comandos de la raíz
```

## Requisitos

Para la web: Node.js 24. No necesita API ni base de datos, tampoco en desarrollo.

Para ejecutar la API opcional: Java 21 o posterior y PostgreSQL con una base llamada
`how_my_mind_works`.

## Ejecutar en desarrollo (PowerShell)

Ejecuta todos los comandos desde la raíz del repositorio. La primera vez, instala las dependencias:

```powershell
npm.cmd install
```

Inicia la web:

```powershell
npm.cmd run dev:web
```

Abre <http://localhost:5173>. Antes de iniciar Vite, `predev` genera automáticamente
`apps/web/public/data/scenarios.json` desde `apps/api/src/main/resources/data.sql`. La web carga ese
JSON estático; no hace peticiones a la API. `prebuild` también lo regenera antes de compilar.

Para actualizar el contenido, edita `data.sql`; no edites el JSON generado (está ignorado por Git).
Puedes generarlo sin iniciar ningún servidor:

```powershell
node scripts/export-scenarios.mjs
```

El exportador valida tablas, referencias y un mínimo de dos respuestas por pregunta, y muestra
los recuentos. Solo exporta escenarios activos y conserva el orden de preguntas y respuestas.

### API local opcional

La API se conecta con el usuario `postgres` y lee la contraseña de `DB_PASSWORD`.
Al arrancar, crea o amplía las tablas y actualiza el contenido desde `data.sql`.

```powershell
$env:DB_PASSWORD = "<tu contraseña>"
npm.cmd run dev:api
```

La API sigue disponible en el puerto 8080 para uso local. La web ya no depende de ella.

## Publicar en GitHub Pages

Antes de habilitar Pages, valida la revisión psicológica RP-05 del contenido. Después de revisar e
integrar estos cambios, configura **Settings → Pages → Build and deployment → Source → GitHub
Actions** en el repositorio y publica los cambios en `master`.

El workflow `.github/workflows/pages.yml` se ejecuta con cada push a `master` o manualmente mediante
`workflow_dispatch`: instala con `npm ci`, ejecuta las pruebas y compila la web con
`VITE_BASE=/perspectiva/`. Genera el JSON, copia `index.html` a `404.html` para enlaces profundos
como `/perspectiva/biblioteca` y despliega `apps/web/dist`. No requiere Java, base de datos,
contraseñas ni secretos de producción. Los cambios de contenido necesitan un commit y otro despliegue.

El desarrollo y la compilación local usan `/` por defecto. Para compilar bajo la ruta de Pages:

```powershell
$env:VITE_BASE = "/perspectiva/"
npm.cmd run build:web
Remove-Item Env:VITE_BASE
```

## Comprobaciones

| Comando             | Qué hace                                                        |
| ------------------- | --------------------------------------------------------------- |
| `npm test`          | Pruebas del cálculo, del orden aleatorio y del exportador a JSON |
| `npm run lint`      | Lint de la web                                                  |
| `npm run build`     | Compila la web y la API, sin ejecutar las pruebas de la API     |
| `npm run build:web` | Compila solo la web                                             |
| `npm run build:api` | Compila solo la API, sin ejecutar sus pruebas                   |
| `npm run test:api`  | Comprueba que la API arranca                                    |

**`npm run test:api` se conecta a la base configurada y ejecuta `data.sql`**, así que también
necesita `DB_PASSWORD`. Por eso no forma parte de `npm test`.

## Documentación

- [Requisitos y decisiones](docs/requirements.md)
- [Arquitectura](docs/architecture.md)
- [Decisión: monorepo](docs/decisions/0001-monorepo.md)
- [Decisión: web estática](docs/decisions/0002-static-site.md)
