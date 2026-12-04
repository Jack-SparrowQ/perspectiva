# ¿Cómo funciona mi mente? — Requisitos del proyecto

> **Punto de entrada del proyecto.** Este archivo resume el SRS v1.0 y sirve para iniciar o retomar el trabajo. Léelo completo antes de diseñar o implementar; actualiza las secciones de **Estado**, **Decisiones pendientes** y **Registro de decisiones** cada vez que avances.

| Campo           | Valor                                     |
| --------------- | ----------------------------------------- |
| Tipo de sistema | Aplicación web interactiva educativa      |
| Versión del SRS | 1.0                                       |
| Estado          | Requisitos iniciales definidos — borrador |
| Etapa actual    | MVP implementado; faltan decisiones y validar el contenido (RP-05) |
| Fuente          | `¿Cómo funciona mi mente? - SRS.docx`     |

---

## 1. Resumen en 30 segundos

Una web donde un usuario **anónimo** lee situaciones cotidianas (p. ej., _"Un amigo no responde tu mensaje durante varias horas"_), elige cómo las interpretaría, qué sentiría y cómo reaccionaría. Cada respuesta suma **pesos** a uno o más **patrones de pensamiento** (p. ej., _Lectura de mente_, _Catastrofización_). Al final se muestran los patrones más presentes de forma visual, con explicaciones educativas y una biblioteca de patrones.

**No es** una herramienta de diagnóstico ni sustituye a un profesional. Esto debe ser explícito en la interfaz.

### Objetivo general

Desarrollar una aplicación web interactiva que permita explorar los propios patrones de interpretación ante situaciones cotidianas mediante escenarios y preguntas, generando resultados educativos sobre los patrones de pensamiento asociados.

### Objetivos específicos

- Diseñar situaciones de distintos contextos de la vida diaria.
- Permitir seleccionar interpretaciones, emociones y reacciones.
- Asociar respuestas con patrones de pensamiento mediante un mecanismo de ponderación.
- Generar resultados visuales al finalizar.
- Ofrecer información educativa y exploración individual de cada patrón.
- Mantener la experiencia sencilla, intuitiva y anónima (sin datos personales innecesarios).

---

## 2. Alcance

### Dentro del alcance (v1 / MVP)

1. Acceso sin registro.
2. Introducción a cómo funciona la experiencia.
3. Iniciar una evaluación.
4. Presentar situaciones cotidianas.
5. Presentar preguntas por situación.
6. Seleccionar respuestas.
7. Registrar respuestas temporalmente durante la evaluación.
8. Calcular los patrones asociados.
9. Mostrar resultados.
10. Explicar los patrones identificados.
11. Biblioteca educativa de patrones.
12. Reiniciar la evaluación.

### Fuera del alcance (v1)

Diagnóstico o tratamiento psicológico · chat con profesionales · chatbot psicológico · IA para diagnóstico · registro, inicio de sesión o perfiles · red social o mensajería · suscripciones · app móvil nativa · almacenamiento permanente del historial del usuario.

> Estas funciones podrían evaluarse en versiones futuras. **No implementarlas en v1.**

---

## 3. Usuarios

**Usuario anónimo** (único actor). Usa todas las funciones sin cuenta: acceder, iniciar evaluación, responder, avanzar, finalizar, ver resultados, consultar información educativa y reiniciar.

---

## 4. Suposiciones y restricciones

### Suposiciones

- Navegador web moderno y conexión a Internet.
- Dispositivo: computadora, tablet o teléfono.
- El usuario comprende instrucciones básicas de lectura y selección.
- El contenido psicológico se define y revisa **antes** de incorporarse al sistema.

### Restricciones (obligatorias)

- No se requiere cuenta para usar la evaluación.
- No se solicita información personal para generar resultados.
- Los resultados se presentan como información educativa y de autoexploración, **nunca** como diagnóstico médico o psicológico.
- La arquitectura debe permitir modificar y ampliar el contenido **sin tocar la lógica principal de evaluación**.

---

## 5. Requisitos funcionales

| ID    | Requisito                   | Detalle / criterio de aceptación                                                                                                    |
| ----- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| RF-01 | Acceso anónimo              | Se puede iniciar una evaluación sin dar nombre, correo, contraseña ni otro dato personal.                                           |
| RF-02 | Página de inicio            | Explica brevemente el propósito e incluye la opción para iniciar. El usuario identifica claramente qué hace la app y cómo comenzar. |
| RF-03 | Inicio de evaluación        | Al iniciar, se inicializa el estado para almacenar temporalmente las respuestas.                                                    |
| RF-04 | Presentación de situaciones | Situaciones hipotéticas de contextos cotidianos, cada una con una descripción comprensible.                                         |
| RF-05 | Presentación de preguntas   | Una o más preguntas por situación, de tipo **interpretación**, **emoción** o **reacción/conducta**.                                 |
| RF-06 | Selección de respuestas     | Se elige una respuesta entre las opciones. No se puede avanzar si falta una respuesta obligatoria.                                  |
| RF-07 | Navegación                  | Avanzar entre preguntas/situaciones mostrando el progreso (p. ej., _"Situación 4 de 10"_).                                          |
| RF-08 | Registro temporal           | Las respuestas permanecen disponibles mientras la evaluación esté activa.                                                           |
| RF-09 | Finalización                | Se detecta cuando todas las preguntas requeridas están respondidas; entonces se procesan y se generan resultados.                   |
| RF-10 | Asociación respuesta–patrón | Cada respuesta puede asociarse a uno o más patrones, cada asociación con un peso distinto (ver ejemplo abajo).                      |
| RF-11 | Cálculo de resultados       | **Puntuación del patrón = suma de los pesos asociados a las respuestas seleccionadas.**                                             |
| RF-12 | Normalización               | Las puntuaciones se transforman en algo comprensible (p. ej., _"Lectura de mente — 78%"_). Fórmula exacta: pendiente (RP-04).       |
| RF-13 | Presentación de resultados  | Se muestran los patrones con mayor presencia, de forma visual (barras, porcentajes, tarjetas, gráficos, indicadores).               |
| RF-14 | Explicación de patrones     | Para cada patrón mostrado, como mínimo: **nombre, definición, ejemplo, cómo reconocerlo y preguntas para reflexionar**.             |
| RF-15 | Biblioteca de patrones      | Sección para consultar todos los patrones disponibles.                                                                              |
| RF-16 | Reiniciar evaluación        | Permite comenzar de nuevo; las respuestas anteriores dejan de usarse para calcular resultados.                                      |
| RF-17 | Advertencia educativa       | Antes de los resultados o junto con ellos, se indica que es una herramienta educativa y no un diagnóstico psicológico.              |

### Ejemplo de ponderación (RF-10)

Respuesta: _"Seguro está molesto conmigo"_

| Patrón                  | Peso |
| ----------------------- | ---- |
| Lectura de mente        | 3    |
| Interpretación negativa | 2    |
| Catastrofización        | 1    |

---

## 6. Requisitos no funcionales

| ID     | Atributo       | Requisito                                                                                                                                                                                    |
| ------ | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RNF-01 | Usabilidad     | Comprensible para personas sin conocimientos de psicología o informática.                                                                                                                    |
| RNF-02 | Responsividad  | Se adapta como mínimo a teléfonos, tablets y escritorio.                                                                                                                                     |
| RNF-03 | Rendimiento    | Navegación y evaluación sin retrasos perceptibles en condiciones normales de conexión.                                                                                                       |
| RNF-04 | Disponibilidad | La evaluación está disponible sin crear cuenta.                                                                                                                                              |
| RNF-05 | Privacidad     | No se solicita información personal; v1 no almacena permanentemente el historial individual.                                                                                                 |
| RNF-06 | Seguridad      | No exponer información sensible derivada de las respuestas. Si en el futuro se guardan resultados, añadir protección de datos adicional.                                                     |
| RNF-07 | Mantenibilidad | El contenido psicológico está **separado** de la lógica de cálculo: se pueden agregar o modificar situaciones, preguntas, respuestas y patrones sin cambiar significativamente el algoritmo. |
| RNF-08 | Escalabilidad  | Se pueden agregar situaciones, preguntas y patrones sin reestructurar el sistema.                                                                                                            |
| RNF-09 | Accesibilidad  | Elementos interactivos con etiquetas comprensibles y utilizables con teclado cuando sea técnicamente posible.                                                                                |

---

## 7. Reglas de negocio

| ID    | Regla                                                                           |
| ----- | ------------------------------------------------------------------------------- |
| RN-01 | Una evaluación no requiere autenticación.                                       |
| RN-02 | Una evaluación contiene al menos una situación.                                 |
| RN-03 | Cada situación contiene al menos una pregunta.                                  |
| RN-04 | Cada pregunta tiene al menos dos respuestas.                                    |
| RN-05 | Las preguntas obligatorias deben responderse antes de avanzar.                  |
| RN-06 | Una respuesta puede asociarse con uno o varios patrones.                        |
| RN-07 | Cada asociación respuesta–patrón puede tener un peso diferente.                 |
| RN-08 | Los resultados se calculan **solo** con las respuestas de la evaluación actual. |
| RN-09 | Los resultados no se presentan como diagnóstico psicológico.                    |
| RN-10 | El usuario puede reiniciar la evaluación.                                       |
| RN-11 | Una nueva evaluación no usa respuestas de una evaluación anterior.              |

> RN-02 a RN-04 son buenas candidatas para validarse automáticamente al cargar el contenido.

---

## 8. Casos de uso

| ID    | Caso de uso           | Actor   |
| ----- | --------------------- | ------- |
| CU-01 | Iniciar evaluación    | Usuario |
| CU-02 | Visualizar situación  | Usuario |
| CU-03 | Responder pregunta    | Usuario |
| CU-04 | Avanzar en evaluación | Usuario |
| CU-05 | Finalizar evaluación  | Usuario |
| CU-06 | Consultar resultados  | Usuario |
| CU-07 | Explorar patrón       | Usuario |
| CU-08 | Consultar biblioteca  | Usuario |
| CU-09 | Reiniciar evaluación  | Usuario |

---

## 9. Flujo principal

Transcrito del diagrama del SRS (sección 10):

```mermaid
flowchart TD
    U([Usuario]) --> A[Página inicial del sitio]
    A --> B[Comenzar test]
    B --> C[Presentar situación]
    C --> D[Presentar pregunta]
    D --> E[Seleccionar respuesta]
    E --> F{¿Existen más preguntas?}
    F -- Sí --> G[Siguiente pregunta]
    G --> E
    F -- No --> H[Calcular resultados]
    H --> I[Mostrar patrones]
    I --> J[Mostrar explicaciones]
    J --> K[Explorar biblioteca]
    K --> L[Reiniciar / Salir]
```

---

## 10. Modelo conceptual y dominio

```text
Scenario
└── Question
    └── Answer
        └── CognitivePattern   (vía AnswerPatternWeight)

Evaluation
├── EvaluationAnswer
│   ├── Question
│   └── Answer
└── EvaluationResult
    └── CognitivePattern
```

| Concepto              | Descripción                                                                  |
| --------------------- | ---------------------------------------------------------------------------- |
| `Scenario`            | Situación hipotética presentada al usuario.                                  |
| `Question`            | Pregunta relacionada con una situación (interpretación, emoción o reacción). |
| `Answer`              | Respuesta disponible para una pregunta.                                      |
| `CognitivePattern`    | Patrón de pensamiento asociado con determinadas respuestas.                  |
| `AnswerPatternWeight` | Cuánto contribuye una respuesta a un patrón determinado.                     |
| `Evaluation`          | Una ejecución completa de la experiencia por parte del usuario.              |
| `EvaluationAnswer`    | Respuesta seleccionada por el usuario durante una evaluación.                |
| `EvaluationResult`    | Resultado calculado a partir de las respuestas de una evaluación.            |

Los nombres de las entidades están en inglés en el SRS; conviene mantenerlos así en el código.

---

## 11. Criterios de aceptación del MVP

El MVP se considera funcional cuando:

- [x] Un usuario entra al sitio sin registrarse.
- [x] El usuario puede iniciar una evaluación.
- [x] El sistema presenta situaciones.
- [x] El usuario puede responder las preguntas.
- [x] El sistema registra las respuestas durante la sesión.
- [x] El sistema calcula los patrones asociados.
- [x] El sistema genera resultados.
- [x] Los resultados se visualizan con claridad.
- [x] El usuario puede consultar la explicación de los patrones.
- [x] El usuario puede reiniciar la evaluación.
- [ ] La app funciona correctamente en computadora y en dispositivos móviles. _(Probada el 2026-12-01 en Chrome a 1280 px y 375 px; faltan dispositivos reales y otros navegadores.)_
- [x] El sistema deja claro que los resultados no constituyen un diagnóstico psicológico.

---

## 12. Decisiones pendientes (bloquean el diseño detallado)

Resolverlas antes de implementar. Al cerrar una, marca la casilla y anota la decisión en la sección 14.

| ID    | Tema                    | Pregunta abierta                                                                            | Estado       |
| ----- | ----------------------- | ------------------------------------------------------------------------------------------- | ------------ |
| RP-01 | Número de situaciones   | ¿Cuántas situaciones tendrá una evaluación?                                                 | ⬜ Pendiente |
| RP-02 | Número de patrones      | ¿Qué patrones se incluyen en v1?                                                            | ⬜ Pendiente |
| RP-03 | Estructura de preguntas | ¿Qué preguntas exactas aparecen después de cada situación?                                  | ⬜ Pendiente |
| RP-04 | Algoritmo de puntuación | ¿Qué fórmula convierte los pesos en porcentajes?                                            | ✅ Resuelta |
| RP-05 | Contenido psicológico   | Definir y validar el contenido de cada patrón, situación y respuesta.                       | ⬜ Pendiente |
| RP-06 | Diseño visual           | Definir identidad visual y estructura de navegación.                                        | ⬜ Pendiente |
| RP-07 | Persistencia            | ¿Solo almacenamiento temporal en el cliente, o base de datos para administrar el contenido? | ✅ Resuelta |

---

## 13. Hoja de ruta

Según el SRS, tras aprobarse el documento y resolverse las decisiones pendientes:

- [ ] Resolver RP-01 a RP-07 y aprobar el modelo conceptual
- [ ] 1. Modelo de dominio
- [ ] 2. Diagrama de casos de uso
- [ ] 3. Diagrama de clases
- [ ] 4. Modelo entidad-relación
- [ ] 5. Arquitectura del sistema
- [ ] 6. Diseño de API
- [ ] 7. Diseño de interfaz
- [ ] 8. Diseño del algoritmo de evaluación
- [ ] 9. Plan de pruebas
- [ ] 10. Implementación

---

## 14. Registro de decisiones

Anota aquí cada decisión tomada (fecha, ID relacionado, decisión, motivo). Así cualquiera que retome el proyecto sabe qué se resolvió y por qué.

| Fecha | Ref. | Decisión                               | Motivo |
| ----- | ---- | -------------------------------------- | ------ |
| 2026-12-01 | RP-04 | Porcentaje = suma de los pesos elegidos / máximo posible del patrón × 100. Para destacar o mostrar un porcentaje, un patrón necesita pesos en al menos 2 preguntas. | Con una sola pregunta, una respuesta podía dar 100% (patrones 7 y 10). No cambia el contenido pendiente de validar en RP-05. |
| 2026-12-01 | RP-07 | Las respuestas se guardan solo en la memoria del navegador. PostgreSQL guarda el contenido. | RNF-05: no conservar el historial individual. |

---

## 15. Guía rápida para quien retoma el proyecto

1. Revisa la tabla de **Estado** al inicio y la **Hoja de ruta** (sección 13) para ver en qué etapa va el proyecto.
2. Consulta las **Decisiones pendientes** (sección 12): si alguna sigue abierta y bloquea tu tarea, resuélvela primero o documenta el supuesto que tomes.
3. Respeta siempre estas cuatro reglas no negociables:
   - sin cuentas ni datos personales;
   - sin presentar nada como diagnóstico;
   - el contenido psicológico vive separado de la lógica de cálculo;
   - los resultados solo usan las respuestas de la evaluación actual.
4. Al terminar una tarea, actualiza las casillas, el estado y el registro de decisiones de este archivo.
