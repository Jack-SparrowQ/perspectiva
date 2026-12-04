import { useEffect, useState } from "react";

import { Questionnaire } from "./components/Questionnaire";
import { questionService } from "./question.service";
import { Questionnaire as QuestionnaireType } from "@/components/ui/questionnaire";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/BrandMark";
import type { Question } from "@/types/question";

import Modal from "./components/Modal";
import { useModal } from "./hooks/useModal";

export function QuestionPage() {
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [loadError, setLoadError] = useState("");

  const { isOpen, openModal, closeModal } = useModal();

  useEffect(() => {
    let ignore = false;

    questionService.getQuestions()
      .then((loadedQuestions) => {
        if (ignore) return;
        setQuestions(loadedQuestions);
      })
      .catch((error: Error) => {
        if (!ignore) setLoadError(error.message);
      });

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-6xl flex-col px-4 text-left md:px-6">
      <nav className="flex shrink-0 items-center justify-between py-5">
        <span className="font-heading inline-flex shrink-0 items-center gap-2 text-xl font-semibold whitespace-nowrap text-foreground">
          <BrandMark />
          Perspectiva
        </span>
        <Button variant="ghost" onClick={openModal}>
          Salir
        </Button>
        <Modal
          title="¿Quieres salir del cuestionario?"
          description="Tus respuestas no se guardarán y tendrás que empezar de nuevo."
          open={isOpen}
          onOpenChange={closeModal}
        />
      </nav>

      <main className="flex flex-1 flex-col pt-2 pb-16">
        {loadError ? (
          <div className="m-auto max-w-md text-center">
            <p className="font-heading mb-2 text-xl font-semibold text-foreground">
              No se pudieron cargar las preguntas
            </p>
            <p className="mb-6 text-muted-foreground">{loadError}</p>
            <Button onClick={() => window.location.reload()}>
              Intentar de nuevo
            </Button>
          </div>
        ) : !questions ? (
          <p className="m-auto text-muted-foreground">Cargando preguntas…</p>
        ) : (
          <QuestionnaireType>
            <Questionnaire questions={questions} />
          </QuestionnaireType>
        )}
      </main>
    </div>
  );
}

export default QuestionPage;
