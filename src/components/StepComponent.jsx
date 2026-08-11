import { cn } from "@/lib/utils.js";
import { FieldSeparator } from "@/components/ui/field";

export default function StepComponent({ steps, step }) {
  return (
    <div className="flex overflow-x-auto pb-2 items-center w-full">
      {steps.map((item) => (
        <>
          <div className="flex items-center gap-1 shrink-0">
            <div
              className={cn(
                "size-8 text-sm shrink-0 rounded-full  flex items-center justify-center",
                step === item.id ? "bg-cyan-400" : "border border-cyan-400",
              )}
            >
              {item.id + 1}
            </div>
            <p
              className={cn(
                "font-medium text-sm",
                step === item.id && "text-cyan-400",
              )}
            >
              {item.title}
            </p>
          </div>
          {item.id !== steps.length - 1 && (
            <FieldSeparator className="size-8 mx-1.5" />
          )}
        </>
      ))}
    </div>
  );
}
