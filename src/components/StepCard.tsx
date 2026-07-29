import type { steps } from "../types/step.type";
import { useCartStore } from "../store/CartSlice";
import { plans } from "../constants/plans";
import { stepComponents } from "./step-content";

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

  return (
    <div
      className={`${isActive ? `active-step` : ""} overflow-hidden p-2  transition-all  border-border duration-300`}
    >
      <div onClick={() => onClick(id)} className="cursor-pointer">
        {/* badge */}
        <h3 className="block border-y py-0.5 border-border border-x-transparent">
          STEP {order} OF 4
        </h3>
        <div className="flex w-full justify-between  py-4 px-2">
          <div className="flex items-center gap-2">
            <img src={icon} className="w-5 object-contain" />
            <h4 className="text-xl font-semibold">{title}</h4>
          </div>

          {/* arrow */}
          <div className="flex items-center gap-1">
            <p className="text-priamry text-xs">{count} Selected</p>
            <img
              src="/src/assets/icons/arrow-down.svg"
              className={`${isActive ? "rotate-180" : "rotate-0"} duration-300 transition-all w-3`}
            />
          </div>
        </div>
      </div>

      {/* content of step */}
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
