# Perspectiva — ¿Cómo funciona mi mente?

Una página web para descubrir, a partir de situaciones del día a día, qué formas de pensar aparecen
más en tu manera de interpretar lo que te pasa.

**Pruébala aquí: <https://jack-sparrowq.github.io/perspectiva/>**

> **No es un diagnóstico.** Perspectiva es una herramienta educativa. Si algo de lo que sientes te
> preocupa, habla con una persona profesional de la salud mental.

![Página de inicio de Perspectiva](docs/screenshots/inicio.png)

## Cómo funciona

1. **Lees una situación cotidiana**, como un mensaje que no te contestan, y eliges la respuesta que
   más se parece a lo que pensarías. Son 8 preguntas, en un orden distinto cada vez.

   ![Una pregunta del cuestionario](docs/screenshots/pregunta.png)

2. **Ves tus resultados:** el patrón de pensamiento que más apareció en tus respuestas, cómo se ve
   en el día a día y una pregunta para hacerte la próxima vez que te pase.

   ![Página de resultados](docs/screenshots/resultados.png)

3. **Exploras la biblioteca:** los 10 patrones explicados con ejemplos e ilustraciones.

   ![Biblioteca de patrones](docs/screenshots/biblioteca.png)

## Tus respuestas son tuyas

No hace falta registrarse. Tus respuestas no se envían ni se guardan en ningún lado: se quedan en tu
navegador y desaparecen al cerrar la página.

## También en el teléfono

<img src="docs/screenshots/telefono.png" alt="Perspectiva en un teléfono" width="300">

## Estado del proyecto

El contenido de las preguntas todavía está pendiente de revisión por una persona especialista en
psicología.

---

## Para quien trabaja en el proyecto

### Abrirla en tu computadora

Necesitas [Node.js](https://nodejs.org/) 24. Desde la carpeta del proyecto, en PowerShell:

```powershell
npm.cmd install
npm.cmd run dev:web
```

Después abre <http://localhost:5173>.

### Cambiar las preguntas

Las situaciones, preguntas y respuestas están en `apps/api/src/main/resources/data.sql`. Edita solo
ese archivo: la página toma de ahí el contenido cada vez que se abre o se publica. Si hay un error
(por ejemplo, una respuesta sin pregunta), avisa y no continúa.

### Publicar cambios

La página se publica sola cada vez que se suben cambios a la rama `master`. No hay servidor ni base
de datos que mantener.

### Comprobar que todo funciona

```powershell
npm.cmd test
```

### Servidor opcional

La carpeta `apps/api` tiene un servidor (Java y PostgreSQL) que ya no es necesario para la página.
Para usarlo, define la contraseña de la base y arráncalo:

```powershell
$env:DB_PASSWORD = "<tu contraseña>"
npm.cmd run dev:api
```

**`npm run test:api` escribe en la base de datos configurada**, por eso no forma parte de
`npm test`.

### Más información

- [Requisitos](docs/requirements.md)
- [Arquitectura](docs/architecture.md)
- [Decisión: un solo repositorio](docs/decisions/0001-monorepo.md)
- [Decisión: página sin servidor](docs/decisions/0002-static-site.md)
