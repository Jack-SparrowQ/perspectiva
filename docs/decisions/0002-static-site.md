# 0002 — Web estática en GitHub Pages

- **Fecha:** 2026-12-04
- **Estado:** implementada localmente; pendiente de revisión y publicación

## Contexto

La API solo sirve contenido fijo de lectura mediante GET /api/scenarios. Las respuestas del usuario
permanecen en el estado de React y no se envían a un servidor (RP-07). Al arrancar, la API actualiza
la base desde `apps/api/src/main/resources/data.sql`, que es la fuente del contenido. GitHub Pages
solo aloja archivos estáticos.

## Decisión

- Publicar la web en GitHub Pages bajo `/perspectiva/`, sin depender de la API ni de PostgreSQL.
- Generar `apps/web/public/data/scenarios.json` desde `data.sql` con un script de Node sin
  dependencias. La generación reproduce los DTO, el filtro de escenarios activos y el orden de
  escenarios, preguntas y respuestas de la API. Valida las referencias y el mínimo de respuestas.
- Ejecutar el generador antes de iniciar Vite y antes de compilar la web. El JSON es un archivo
  generado e ignorado por Git; no se mantiene una segunda copia manual del contenido.
- Usar la base de Vite en el router, la carga del JSON y las imágenes. El desarrollo local usa `/`.
- Preparar un workflow de GitHub Actions que prueba y compila con Node 24, añade un `404.html`
  idéntico a `index.html` para las rutas internas y publica el artefacto de la web.
- Mantener la API en el repositorio para quien quiera ejecutarla localmente; la web, tanto en
  desarrollo como publicada, ya no necesita conectarse a ella.

## Consecuencias

- Los cambios de contenido requieren editar `data.sql`, hacer un commit y desplegar otra vez.
- La web publicada no necesita servidor de aplicación, base de datos, contraseña ni secretos.
- Las instrucciones de Java, Maven y PostgreSQL siguen disponibles para el uso local de la API.
- La fuente de Pages debe configurarse manualmente como GitHub Actions. La revisión psicológica
  RP-05 debe validarse antes de habilitar Pages; el contenido nuevo todavía es un borrador.
- Los enlaces profundos usan el documento 404 de Pages para cargar el router; la respuesta HTTP
  inicial de una ruta sin archivo sigue siendo 404 aunque se muestre la aplicación.
- Las rutas de resultados siguen dependiendo de las respuestas de la sesión; esta decisión no
  añade persistencia de respuestas ni modifica la evaluación.
