import type { ScenarioContext as ScenarioContextType } from "@/types/scenarioContext";
import { assetUrl } from "@/lib/assetUrl";

interface ScenarioContextProps {
  content: ScenarioContextType;
}

export function ScenarioContext({ content }: ScenarioContextProps) {
  return (
    <section
      aria-labelledby="scenario-title"
      className="min-w-0">
      {content.imgUrl && (
        <img
          src={assetUrl(content.imgUrl)}
          alt=""
          className="mb-6 max-h-48 w-full object-contain md:max-h-80"
        />
      )}
      <h2
        id="scenario-title"
        className="font-heading mb-3 text-base md:text-xl leading-snug font-semibold text-foreground">
        {content.title}
      </h2>
      <p className="leading-relaxed text-muted-foreground">
        {content.description}
      </p>
    </section>
  );
}
