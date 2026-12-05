import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

import type { PatternCognitive } from "@/types/patternCognitive";
import { assetUrl } from "@/lib/assetUrl";

interface PatternDrawerProps {
  pattern: PatternCognitive;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PatternDrawer({
  pattern,
  open,
  onOpenChange,
}: PatternDrawerProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-0 overflow-hidden p-0 pt-20 text-left text-base sm:max-w-2xl">
        <div className="max-h-[calc(100svh-7rem)] overflow-y-auto p-6 pt-0 md:p-8 md:pt-0">
          {pattern.urlImg && (
            <img
              src={assetUrl(pattern.urlImg)}
              alt=""
              className="mb-6 max-h-80 w-full object-contain"
            />
          )}
          <DialogTitle className="font-heading mb-3 text-[31px] leading-tight font-semibold text-foreground">
            {pattern.name}
          </DialogTitle>
          <p className="leading-relaxed text-muted-foreground">
            {pattern.definition}
          </p>

          <dl className="mt-8 grid gap-6 md:grid-cols-2">
            {pattern.example && (
              <div>
                <dt className="font-heading mb-1.5 font-semibold text-foreground">
                  Cómo se ve en el día a día
                </dt>
                <dd className="leading-relaxed text-muted-foreground">
                  {pattern.example}
                </dd>
              </div>
            )}
            {pattern.MethodOfRecognition && (
              <div>
                <dt className="font-heading mb-1.5 font-semibold text-foreground">
                  Cómo reconocerlo
                </dt>
                <dd className="leading-relaxed text-muted-foreground">
                  {pattern.MethodOfRecognition}
                </dd>
              </div>
            )}
          </dl>

          {pattern.ReflectionQuestions && (
            <figure className="mt-8 thought-bubble border border-border bg-card p-5 md:p-6">
              <figcaption className="mb-2 text-sm font-medium text-primary">
                Preguntas para hacerte
              </figcaption>
              <blockquote className="font-heading text-xl leading-snug text-foreground">
                {pattern.ReflectionQuestions}
              </blockquote>
            </figure>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
