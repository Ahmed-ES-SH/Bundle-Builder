import type { steps } from "../../types/step.type";
import { useCartStore } from "../../store/cartStore";
import { plans } from "../../constants/plans";
import { stepComponents } from "./StepContent";
import { useTranslation } from "../../hooks/useTranslations";
import ArrowDown from "/src/assets/icons/arrow-down.svg";

interface StepCardType {
  id: steps;
  order: number;
  title: string;
  icon: string;
  isActive: boolean;
  onClick: (id: steps) => void;
}

export default function StepCard({
  order,
  title,
  icon,
  id,
  isActive,
  onClick,
}: StepCardType) {
  const bundle = useCartStore((s) => s.bundle);
  const Content = stepComponents[id];

  const stepCountMap: Record<steps, number> = {
    step_1: bundle.filter((p) => p.category === "camera").length,
    step_2: plans.length,
    step_3: bundle.filter((p) => p.category === "sensor").length,
    step_4: bundle.filter((p) => p.category === "accessory").length,
  };

  const count = stepCountMap[id];
  const { t } = useTranslation();

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick(id);
    }
  }

  return (
    <div
      className={`${isActive ? `active-step` : ""} overflow-hidden p-2 transition-all border-border duration-300`}
    >
      <div
        onClick={() => onClick(id)}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        className="cursor-pointer"
      >
        <h3 className="block border-y py-0.5 border-border border-x-transparent">
          {t("step.stepLabel").replace("{order}", String(order))}
        </h3>
        <div className="flex w-full justify-between  py-4 px-2">
          <div className="flex items-center gap-2">
            <img src={icon} alt={title} className="w-5 object-contain" />
            <h4 className="text-xl font-semibold">{title}</h4>
          </div>

          <div className="flex items-center gap-1">
            <p className="text-primary text-xs">
              {t("step.countSelected").replace("{count}", String(count))}
            </p>
            <img
              src={ArrowDown}
              alt="Toggle step"
              className={`${isActive ? "rotate-180" : "rotate-0"} duration-300 transition-all w-3`}
            />
          </div>
        </div>
      </div>

      <div
        className={`
      overflow-hidden
      transition-all
      duration-500
      ease-in-out
      ${isActive ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}
    `}
      >
        <div className="p-2 pt-0">
          <Content />
        </div>
      </div>
    </div>
  );
}
