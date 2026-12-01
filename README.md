# Perspectiva — ¿Cómo funciona mi mente?

Aplicación web educativa y anónima para explorar patrones de pensamiento a partir de situaciones
cotidianas. **No es una herramienta de diagnóstico.**

## Requisitos

Java 21 o posterior, Node.js 24 y PostgreSQL con una base llamada `how_my_mind_works`.

## Ejecutar en desarrollo (PowerShell)

La API se conecta con el usuario `postgres` y lee la contraseña de `DB_PASSWORD`.
Al arrancar, crea o amplía las tablas y actualiza el contenido desde `data.sql`.

```powershell
cd mindworks-api
$env:DB_PASSWORD = "<tu contraseña>"
.\mvnw.cmd spring-boot:run
```

En otra terminal:

```powershell
cd frontend
npm install
npm run dev
```

Abre <http://localhost:5173>. Vite envía las peticiones a `/api` al puerto 8080. En producción, el
servidor web debe hacer lo mismo y devolver `index.html` para las rutas de la aplicación.

## Comprobaciones

En `frontend/`: `npm test`, `npm run lint` y `npm run build`.

En `mindworks-api/`: `.\mvnw.cmd test`. **Esta prueba se conecta a la base configurada y ejecuta
`data.sql`**, así que también necesita `DB_PASSWORD`.

## Documentación

- [Requisitos y decisiones](docs/requirements.md)
- [Arquitectura](docs/architecture.md)
