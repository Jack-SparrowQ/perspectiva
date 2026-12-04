import type { Option } from "@/types/question";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface QuestionOptionsProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}

export function QuestionOptions({
  options,
  value,
  onChange,
}: QuestionOptionsProps) {
  return (
    <RadioGroup value={value} onValueChange={onChange} className="gap-2">
      {options.map((option) => (
        <label
          key={option.id}
          htmlFor={option.id}
          className="m-0 flex cursor-pointer items-start gap-3 thought-bubble min-h-13 border border-border bg-card px-4 py-3.5 leading-snug text-foreground transition-[color,background-color,border-color] not-has-data-checked:hover:bg-muted has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring has-data-checked:border-primary has-data-checked:bg-accent has-data-checked:text-foreground">
          <RadioGroupItem value={option.id} id={option.id} className="mt-0.5 focus-visible:ring-0 focus-visible:border-input data-checked:focus-visible:border-primary" />
          <span>{option.label}</span>
        </label>
      ))}
    </RadioGroup>
  );
}
