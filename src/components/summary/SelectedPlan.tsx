import { formatPrice } from "../../helpers/formatPrice";
import { useTranslation } from "../../hooks/useTranslations";
import type { planType } from "../../types/plan.type";
import DelPrice from "../ui/DelPrice";

interface SelectedPlanProps {
  plan: planType;
}

export default function SelectedPlan({ plan }: SelectedPlanProps) {
  const { t } = useTranslation();
  return (
    <div className="py-4 border border-y-light-border border-x-transparent">
      <h4 className="text-gray-400 text-xs">{t("selectedPlan.planLabel")}</h4>
      <div className="flex items-center justify-between w-full pt-2">
        <img className="w-32" src={plan.logo} alt="Plan logo" />

        <div className="flex flex-col items-start">
          <DelPrice
            className="text-gary-700"
            content={`${formatPrice(plan.compareAtPrice)}`}
          />

          <p className="text-primary text-sm">{formatPrice(plan.price)}</p>
        </div>
      </div>
    </div>
  );
}
