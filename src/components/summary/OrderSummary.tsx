import { useCartStore } from "../../store/cartStore";
import { useShallow } from "zustand/react/shallow";
import {
  getCameraItems,
  getSensorItems,
  getAccessoryItems,
} from "../../store/selectors";
import { defaultPlan } from "../../constants/plans";
import { useTranslation } from "../../hooks/useTranslations";
import EmptySummary from "./EmptySummary";
import SelectedPlan from "./SelectedPlan";
import ShippingInfo from "./ShippingInfo";
import SummaryFooter from "./SummaryFooter";
import SummaryGrid from "./SummaryGrid";

export default function OrderSummary() {
  const cameraItems = useCartStore(useShallow(getCameraItems));
  const sensorsItems = useCartStore(useShallow(getSensorItems));
  const accessoryItems = useCartStore(useShallow(getAccessoryItems));

  const summaryItems = [cameraItems, sensorsItems, accessoryItems];
  const hasProducts = summaryItems.some((items) => items.length > 0);
  const { t } = useTranslation();

  return (
    <aside className="flex-1 w-full rounded-step bg-active-bg h-fit p-2">
      <h4>{t("orderSummary.review")}</h4>

      <div className="p-2 pt-4 lg:flex xl:flex-col flex-row max-xl:gap-12 w-full justify-between">
        <div className="left">
          {hasProducts ? (
            <>
              <div className="pb-2">
                <h5>{t("orderSummary.yourSecuritySystem")}</h5>
                <p className="pt-2 font-light text-sm">
                  {t("orderSummary.securitySystemDesc")}
                </p>
              </div>

              {summaryItems.map((items, index) => (
                <SummaryGrid key={index} items={items} />
              ))}

              <SelectedPlan plan={defaultPlan} />

              <ShippingInfo />
            </>
          ) : (
            <EmptySummary />
          )}
        </div>

        <SummaryFooter />
      </div>
    </aside>
  );
}
