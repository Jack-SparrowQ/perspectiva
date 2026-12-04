import { MotionConfig, motion } from "motion/react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import type { EvaluationOutput } from "@/types/evaluationOutput";

export function ResultsPage() {
  const navigate = useNavigate();
  const evaluation = (
    useLocation().state as { evaluation?: EvaluationOutput } | null
  )?.evaluation;

  // Results only exist right after finishing the questionnaire
  if (!evaluation) {
    return <Navigate to="/questionnaire" replace />;
  }

  const { predominant, secondaries, results } = evaluation;
  const secondaryIds = new Set(secondaries.map((s) => s.id));

  return (
    <MotionConfig reducedMotion="user">
      <main className="mx-auto w-full max-w-3xl px-4 py-12 md:px-6 text-left md:py-20">
        {predominant ? (
          <section aria-labelledby="predominant">
            <p className="text-muted-foreground">
              El patrón que más apareció en tus respuestas
            </p>
            <h1
              id="predominant"
              className="font-heading mt-2 mb-6 text-[39px] leading-[1.1] [overflow-wrap:anywhere] font-semibold tracking-tight text-foreground md:text-[49px]"
            >
              {predominant.name}
            </h1>
            <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground">
              {predominant.definition}
            </p>

            {predominant.ReflectionQuestions && (
              <figure className="mt-10 thought-bubble border border-border bg-card p-6 md:p-8">
                <figcaption className="mb-3 text-sm font-medium text-primary">
                  Una pregunta para la próxima vez que te pase
                </figcaption>
                <blockquote className="font-heading text-[25px] leading-snug text-foreground md:text-[31px]">
                  {predominant.ReflectionQuestions}
                </blockquote>
              </figure>
            )}

            <dl className="mt-10 grid gap-8 md:grid-cols-2">
              {predominant.example && (
                <div>
                  <dt className="font-heading mb-2 font-semibold text-foreground">
                    Cómo se ve en el día a día
                  </dt>
                  <dd className="leading-relaxed text-muted-foreground">
                    {predominant.example}
                  </dd>
                </div>
              )}
              {predominant.MethodOfRecognition && (
                <div>
                  <dt className="font-heading mb-2 font-semibold text-foreground">
                    Cómo reconocerlo
                  </dt>
                  <dd className="leading-relaxed text-muted-foreground">
                    {predominant.MethodOfRecognition}
                  </dd>
                </div>
              )}
            </dl>
          </section>
        ) : (
          <section>
            <h1 className="font-heading mt-0 mb-4 text-[39px] leading-[1.1] font-semibold tracking-tight text-foreground md:text-[49px]">
              Ningún patrón destacó en tus respuestas
            </h1>
            <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground">
              Esto solo tiene en cuenta los patrones con preguntas suficientes en este cuestionario.
              Puedes conocerlos todos en la biblioteca.
            </p>
          </section>
        )}

        <section aria-labelledby="all-patterns" className="mt-20">
          <h2
            id="all-patterns"
            className="font-heading mb-2 text-[25px] font-semibold text-foreground"
          >
            Todos tus patrones
          </h2>
          <p className="mb-8 text-muted-foreground">
            Para los patrones con suficientes preguntas, el porcentaje indica
            cuánto aparecieron respecto al máximo posible en este cuestionario.
            Los demás se muestran sin porcentaje ni medidor.
          </p>

          <ul className="space-y-5">
            {results.map((item) => {
              const isTop = item.id === predominant?.id;
              const isSecondary = secondaryIds.has(item.id);
              return (
                <li key={item.id}>
                  <div className="mb-2 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 text-sm md:text-base">
                    <span
                      className={
                        isTop || isSecondary
                          ? "min-w-0 font-medium text-foreground"
                          : "min-w-0 text-muted-foreground"
                      }
                    >
                      {item.name}
                      {isSecondary && (
                        <span className="ml-2 text-sm text-primary">
                          también presente
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-right text-sm text-muted-foreground tabular-nums">
                      {item.hasEnoughQuestions
                        ? `${Math.round(item.normalized)}%`
                        : "Sin preguntas suficientes"}
                    </span>
                  </div>
                  {item.hasEnoughQuestions && (
                    <div
                      role="meter"
                      aria-label={item.name}
                      aria-valuenow={item.normalized}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="h-1.5 overflow-hidden rounded-full bg-muted"
                    >
                      <motion.div
                        className={`h-full rounded-full ${
                          isTop
                            ? "bg-primary"
                            : isSecondary
                              ? "bg-[var(--petrol-secondary)]"
                              : "bg-[var(--meter-neutral)]"
                        }`}
                        style={{ width: `${item.normalized}%`, transformOrigin: "left" }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: 0.24,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <p className="mt-16 mb-12 max-w-[60ch] text-base leading-relaxed text-foreground">
          Este resultado describe tus respuestas a unas situaciones concretas.
          No es un diagnóstico; si algo de esto te preocupa, hablarlo con un
          profesional puede ayudarte.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button size="lg" onClick={() => navigate("/biblioteca")}>
            Explorar la biblioteca
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate("/questionnaire")}
          >
            Repetir el cuestionario
          </Button>
        </div>
      </main>
    </MotionConfig>
  );
}

export default ResultsPage;
