import { Button } from "@/components/ui/button";
import { assetUrl } from "@/lib/assetUrl";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PatternCognitive } from "@/types/patternCognitive";

interface PatternCardProps {
  pattern: PatternCognitive;

  onOpen: () => void;
}

export function PatternCard({ pattern, onOpen }: PatternCardProps) {
  return (
    <Card className="h-full gap-4 rounded-none border-t border-border bg-transparent pt-6 has-[>img:first-child]:pt-6 *:[img:first-child]:rounded-none ring-0 [--card-spacing:0px]">
      {pattern.urlImg ? (
        <img
          src={assetUrl(pattern.urlImg)}
          alt=""
          className="h-auto w-full"
        />
      ) : (
        <div className="aspect-video w-full bg-muted" />
      )}
      <CardHeader>
        <CardTitle className="text-[25px] font-semibold text-foreground">
          {pattern.name}
        </CardTitle>
        <CardDescription className="text-base leading-relaxed">
          {pattern.definition}
        </CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto">
        <Button variant="outline" className="w-fit" onClick={onOpen}>
          Explorar
        </Button>
      </CardFooter>
    </Card>
  );
}
