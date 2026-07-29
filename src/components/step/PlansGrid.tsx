import { defaultPlan } from "../../constants/plans";
import SelectedPlan from "../summary/SelectedPlan";

export default function PlansGrid() {
  return (
    <div className="w-full">
      <h5 className="pb-2 text-sm text-gray-500">YOUR PLAN</h5>
      <SelectedPlan plan={defaultPlan} />
    </div>
  );
}
