import { formatPrice } from "../helpers/formatPrice";
import DelPrice from "./DelPrice";

export type planType = {
  id: string;
  price: number;
  compareAtPrice: number;
  logo: string;
};

interface SelectedPlanProps {
  plan: planType;
}

export default function SelectedPlan({ plan }: SelectedPlanProps) {
  return (
    <div className="py-4 border border-y-light-border border-x-transparent">
      {/* section title */}
      <h4 className="text-gray-400 text-xs">PLAN</h4>
      <div className="flex items-center justify-between w-full pt-2">
        {/* Plan logo */}
        <img className="w-32" src={plan.logo} />

        {/* prices */}
        <div className="flex flex-col items-start">
          <DelPrice
            className="text-gary-700"
            content={`${formatPrice(plan.compareAtPrice)}`}
          />

          <p className="text-priamry text-sm">{formatPrice(plan.price)}</p>
        </div>
      </div>
    </div>
  );
}
