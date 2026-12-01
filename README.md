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

Java 21 o posterior, Node.js 24 y PostgreSQL con una base llamada `how_my_mind_works`.

## Ejecutar en desarrollo (PowerShell)

Ejecuta todos los comandos desde la raíz del repositorio. La primera vez, instala las dependencias:

```powershell
npm install
```

La API se conecta con el usuario `postgres` y lee la contraseña de `DB_PASSWORD`.
Al arrancar, crea o amplía las tablas y actualiza el contenido desde `data.sql`.

```powershell
$env:DB_PASSWORD = "<tu contraseña>"
npm run dev:api
```

En otra terminal:

```powershell
npm run dev:web
```

Abre <http://localhost:5173>. Vite envía las peticiones a `/api` al puerto 8080. En producción, el
servidor web debe hacer lo mismo y devolver `index.html` para las rutas de la aplicación.

## Comprobaciones

| Comando             | Qué hace                                                        |
| ------------------- | --------------------------------------------------------------- |
| `npm test`          | Pruebas del cálculo de resultados                               |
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
