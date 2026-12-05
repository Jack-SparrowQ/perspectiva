import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/BrandMark";
import { patterns } from "@/data/patterns";
import { assetUrl } from "@/lib/assetUrl";

const examplePattern = patterns.find((pattern) => pattern.id === "1");
const exampleRows = [
  { pattern: examplePattern, fill: "w-4/5 bg-primary" },
  {
    pattern: patterns.find((pattern) => pattern.id === "3"),
    fill: "w-1/2 bg-[var(--petrol-secondary)]",
  },
  {
    pattern: patterns.find((pattern) => pattern.id === "6"),
    fill: "w-1/4 bg-[var(--meter-neutral)]",
  },
];

// A sample of what the questionnaire does: one situation, several readings
const sampleReadings = [
  {
    thought: "Seguro está molesto conmigo.",
    pattern: "Lectura de mente",
    note: "suponer lo que el otro piensa sin tener pruebas.",
  },
  {
    thought: "Algo grave le debió pasar.",
    pattern: "Catastrofización",
    note: "saltar directo al peor desenlace posible.",
  },
  {
    thought: "Estará ocupado, ya me responderá.",
    pattern: null,
    note: "Una lectura flexible: deja abierta más de una explicación.",
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [picked, setPicked] = useState<number | null>(null);
  const reading = picked === null ? null : sampleReadings[picked];

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-page="home"
        className="min-h-svh w-full"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, var(--paper) 0%, var(--paper) 30%, var(--paper-sunk) 65%, var(--petrol-wash) 95%)",
        }}
      >
        <div className="mx-auto flex min-h-svh w-full max-w-6xl flex-col px-4 text-left md:px-6">
          <nav className="flex shrink-0 items-center justify-between py-5">
            <span className="font-heading inline-flex shrink-0 items-center gap-2 text-xl font-semibold whitespace-nowrap text-foreground">
              <BrandMark />
              Perspectiva
            </span>
            <div className="flex items-center gap-2">
              <a
                href="#como-funciona"
                className="hidden min-h-11 items-center rounded-xl px-3 text-sm font-medium whitespace-nowrap text-foreground outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring md:inline-flex"
              >
                Cómo funciona
              </a>
              <Button
                variant="ghost"
                className="px-1 md:px-3"
                onClick={() => navigate("/biblioteca")}
              >
                Biblioteca de patrones
              </Button>
            </div>
          </nav>

          <main className="pt-4 pb-16 md:pb-24">
            <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-16">
              <section>
                <h1 className="font-heading mt-0 mb-6 text-[39px] leading-[1.08] font-semibold tracking-tight text-foreground md:text-[49px]">
                  Explora cómo interpretas las situaciones de tu día a día.
                </h1>
                <p className="max-w-[52ch] text-base leading-relaxed text-muted-foreground">
                  Responde a escenas cotidianas y descubre qué patrones de
                  pensamiento aparecen más en tu forma de verlas.
                </p>
                <Button
                  size="lg"
                  className="mt-8 h-12 px-6 text-base"
                  onClick={() => navigate("/questionnaire")}
                >
                  Comenzar el cuestionario
                </Button>
                <a
                  href="#como-funciona"
                  className="mt-2 flex min-h-11 w-fit items-center rounded-xl text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring md:hidden"
                >
                  ¿Cómo funciona?
                </a>
              </section>

              <section
                aria-labelledby="sample"
                className="rounded-2xl border border-border bg-card p-6 md:p-8"
              >
                <h2
                  id="sample"
                  className="font-heading mb-1 text-xl leading-snug font-semibold text-foreground md:text-[25px]"
                >
                  Tu amigo no ha respondido tu mensaje en todo el día.
                </h2>
                <p className="mb-5 text-muted-foreground">
                  ¿Qué es lo primero que piensas?
                </p>

                <div className="flex flex-col gap-2">
                  {sampleReadings.map((r, i) => (
                    <button
                      key={r.thought}
                      type="button"
                      aria-pressed={picked === i}
                      onClick={() => setPicked(i)}
                      className={`thought-bubble min-h-13 border px-4 py-3 text-left transition-[color,background-color,border-color,transform] duration-150 motion-reduce:transition-none active:scale-[0.98] outline-none focus-visible:ring-[3px] focus-visible:ring-ring ${
                        picked === i
                          ? "border-primary bg-accent text-foreground"
                          : "border-border bg-card text-foreground hover:bg-muted"
                      }`}
                    >
                      {r.thought}
                    </button>
                  ))}
                </div>

                <div aria-live="polite" className="mt-5 min-h-32 md:min-h-24">
                  {!reading && (
                    <p className="leading-relaxed text-muted-foreground">
                      Elige una opción para ver qué patrón se parece.
                    </p>
                  )}
                  <AnimatePresence mode="wait">
                    {reading && (
                      <motion.p
                        key={picked}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="leading-relaxed text-muted-foreground"
                      >
                        {reading.pattern ? (
                          <>
                            Esto se parece a{" "}
                            <strong className="font-semibold text-primary">
                              {reading.pattern}
                            </strong>
                            : {reading.note}
                          </>
                        ) : (
                          reading.note
                        )}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <p className="mt-2 text-sm text-muted-foreground">
                  El cuestionario hace esto con varias situaciones y te muestra qué
                  patrones aparecen más.
                </p>
              </section>
            </div>

            <div className="mx-auto mt-16 max-w-4xl space-y-16 md:mt-24 md:space-y-24">
              <section
                id="como-funciona"
                aria-labelledby="how-heading"
                className="reveal-on-scroll scroll-mt-8"
              >
                <h2
                  id="how-heading"
                  className="font-heading mb-8 text-[25px] font-semibold text-foreground md:text-[31px]"
                >
                  Cómo funciona
                </h2>
                <ol className="grid list-decimal gap-8 pl-6 marker:font-heading marker:text-xl marker:font-semibold marker:text-primary md:grid-cols-3 md:gap-10">
                  <li className="pl-2">
                    <h3 className="font-heading mb-2 text-xl font-semibold text-foreground">
                      Lee una escena
                    </h3>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      Situaciones cotidianas de la escuela, las amistades y el
                      trabajo en equipo.
                    </p>
                  </li>
                  <li className="pl-2">
                    <h3 className="font-heading mb-2 text-xl font-semibold text-foreground">
                      Elige lo primero que pensarías
                    </h3>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      No hay respuestas correctas ni incorrectas: elige la que más
                      se parezca a ti.
                    </p>
                  </li>
                  <li className="pl-2">
                    <h3 className="font-heading mb-2 text-xl font-semibold text-foreground">
                      Descubre tus patrones
                    </h3>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      Al final ves qué patrones de pensamiento aparecen más en tus
                      respuestas y una pregunta para reflexionar sobre el principal.
                    </p>
                  </li>
                </ol>
                <p className="mt-8 text-base text-foreground">
                  Toma unos minutos y puedes salir cuando quieras.
                </p>
              </section>

              <section aria-labelledby="result-heading" className="reveal-on-scroll">
                <h2
                  id="result-heading"
                  className="font-heading mb-8 text-[25px] font-semibold text-foreground md:text-[31px]"
                >
                  Lo que verás al terminar
                </h2>
                <p className="mb-2 text-sm font-medium text-primary">Ejemplo</p>
                <h3 className="font-heading text-xl leading-snug font-semibold text-foreground md:text-[25px]">
                  {examplePattern?.name}
                </h3>
                <figure className="thought-bubble mt-8 border border-border bg-card p-6 md:p-8">
                  <figcaption className="mb-3 text-sm font-medium text-primary">
                    Una pregunta para la próxima vez que te pase
                  </figcaption>
                  <blockquote className="font-heading text-xl leading-snug text-foreground md:text-[25px]">
                    {examplePattern?.ReflectionQuestions}
                  </blockquote>
                </figure>
                <ul className="mt-8 space-y-5">
                  {exampleRows.map(({ pattern, fill }) => (
                    <li key={pattern?.id}>
                      <p className="mb-2 text-sm text-foreground md:text-base">
                        {pattern?.name}
                      </p>
                      <div aria-hidden="true" className="h-1.5 rounded-full bg-[var(--line)]">
                        <div className={`h-full rounded-full ${fill}`} />
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="privacy-heading" className="reveal-on-scroll">
                <h2
                  id="privacy-heading"
                  className="font-heading mb-6 text-[25px] font-semibold text-foreground md:text-[31px]"
                >
                  Tus respuestas son tuyas
                </h2>
                <ul className="list-disc space-y-3 pl-6 text-base leading-relaxed text-foreground marker:text-primary">
                  <li>No necesitas crear una cuenta.</li>
                  <li>
                    No te pedimos tu nombre, tu correo ni ningún otro dato personal.
                  </li>
                  <li>
                    Tus respuestas solo existen mientras usas la página: no se
                    guardan en ningún servidor.
                  </li>
                </ul>
              </section>

              <section
                aria-labelledby="before-heading"
                className="reveal-on-scroll border-t border-border pt-8"
              >
                <h2
                  id="before-heading"
                  className="font-heading mb-6 text-[25px] font-semibold text-foreground md:text-[31px]"
                >
                  Antes de empezar
                </h2>
                <p className="max-w-[65ch] text-base leading-relaxed text-foreground">
                  Esto no es un test psicológico ni un diagnóstico. Describe cómo
                  respondes a unas situaciones concretas y te invita a reflexionar
                  sobre tu forma de interpretarlas.
                </p>
              </section>

              <section aria-labelledby="library-heading" className="reveal-on-scroll">
                <h2
                  id="library-heading"
                  className="font-heading mb-6 text-[25px] font-semibold text-foreground md:text-[31px]"
                >
                  Biblioteca de patrones
                </h2>
                <p className="max-w-[65ch] text-base leading-relaxed text-muted-foreground">
                  Conoce los {patterns.length} patrones de pensamiento que aparecen
                  en el cuestionario, con ejemplos y preguntas para reflexionar.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-3 min-[360px]:grid-cols-3 md:gap-8">
                  {patterns.slice(0, 3).map((pattern) => (
                    <figure key={pattern.id}>
                      <img
                        src={pattern.urlImg ? assetUrl(pattern.urlImg) : undefined}
                        alt={pattern.name}
                        loading="lazy"
                        width={1408}
                        height={768}
                        className="h-auto w-full"
                      />
                      <figcaption className="font-heading mt-4 text-sm font-semibold text-foreground hyphens-auto [overflow-wrap:anywhere] md:text-xl">
                        {pattern.name}
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="mt-8"
                  onClick={() => navigate("/biblioteca")}
                >
                  Ver la biblioteca
                </Button>
              </section>

              <section
                aria-labelledby="start-heading"
                className="reveal-on-scroll border-t border-border pt-8"
              >
                <h2
                  id="start-heading"
                  className="font-heading mb-6 text-[25px] font-semibold text-foreground md:text-[31px]"
                >
                  ¿Quieres probarlo?
                </h2>
                <Button
                  size="lg"
                  className="h-12 px-6 text-base"
                  onClick={() => navigate("/questionnaire")}
                >
                  Comenzar el cuestionario
                </Button>
              </section>
            </div>
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
