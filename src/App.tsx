import { useCallback, useState } from "react";
import { STEPS } from "./constants/steps";
import StepCard from "./components/step/StepCard";
import OrderSummary from "./components/summary/OrderSummary";

import type { steps } from "./types/step.type";

export default function App() {
  const [activeStep, setActiveStep] = useState<steps | "">("step_1");

  const handleActiveStep = useCallback(
    (id: steps) => {
      if (id === activeStep) {
        setActiveStep("");
        return;
      }

      setActiveStep(id);
    },
    [activeStep],
  );

  return (
    <div className="h-screen flex flex-col items-center xl:flex-row xl:items-start gap-3 xl:p-8 md:p-4 p-2 pb-12">
      {/* content side  */}
      <div className="flex flex-col flex-1/2 gap-3">
        {STEPS.map((step, index) => {
          return (
            <StepCard
              key={step.id}
              id={step.id}
              icon={step.icon}
              isActive={step.id == activeStep}
              order={index + 1}
              title={step.title}
              onClick={handleActiveStep}
            />
          );
        })}
      </div>

      {/* summary order */}
      <OrderSummary />
    </div>
  );
}
