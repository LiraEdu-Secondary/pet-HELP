type StepperProps = {
  steps: readonly string[];
  currentStep: number;
};

export default function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <ol className="mt-4 flex flex-wrap items-center gap-4">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isCurrent = stepNumber === currentStep;

        return (
          <li
            key={label}
            aria-current={isCurrent ? "step" : undefined}
            className="flex items-center gap-4"
          >
            {index > 0 && (
              <span
                aria-hidden="true"
                className="hidden h-0.5 w-14 bg-[#e5c9b3] sm:block"
              />
            )}

            <span className="flex items-center gap-2.5">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                  isCurrent
                    ? "bg-orange-500 text-white"
                    : "border-[1.5px] border-[#e5c9b3] bg-white text-[#6b7280]"
                }`}
              >
                {stepNumber}
              </span>

              <span
                className={`text-[15px] ${
                  isCurrent
                    ? "font-semibold text-[#1f2937]"
                    : "font-medium text-[#6b7280]"
                }`}
              >
                {label}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
