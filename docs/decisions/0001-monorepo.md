# 0001 — Monorepo con npm workspaces y Maven

- **Fecha:** 2026-12-01
- **Estado:** implementada; pendiente de revisión

## Contexto

La web (React) y la API (Spring Boot) ya compartían repositorio, pero no tenían una estructura común
ni comandos desde la raíz. Los cambios de contenido suelen afectar a las dos: los pesos están en la
API y los patrones, en la web.

## Decisión

- Las aplicaciones están en `apps/web` y `apps/api`.
- npm workspaces administra la web, con un solo `package-lock.json` en la raíz.
- Maven sigue administrando la API. `scripts/mvnw.mjs` permite usarlo desde la raíz en Windows, macOS
  y Linux.
- El código de la web se organiza por funcionalidad en `src/features`.
- La API mantiene sus capas (`controller`, `service`, `repository`, `model`, `dto`): solo tiene una
  funcionalidad.

## Alternativas descartadas

- **Turborepo o Nx:** con una sola app de JavaScript, la caché y la coordinación de tareas no
  compensan otra dependencia. Conviene reconsiderarlo si hay varias y los builds son lentos.
- **Carpeta `packages/`:** todavía no hay código compartido entre apps de JavaScript. La web (TypeScript)
  y la API (Java) no pueden compartir sus tipos directamente; para eso haría falta, por ejemplo, OpenAPI.
- **Repositorios separados:** obligarían a coordinar en dos lugares los cambios de contenido.

## Consecuencias

- `npm install` se ejecuta en la raíz, no en `apps/web`.
- Cambian las rutas de trabajo de las ramas anteriores; al integrarlas puede haber conflictos.
- El artefacto de Maven y el paquete Java no cambian de nombre.
