import { formatPrice } from "../helpers/formatPrice";
import { useCartStore } from "../store/CartSlice";
import { defaultPlan } from "../constants/plans";
import DelPrice from "./DelPrice";
import SelectedPlan from "./SelectedPlan";
import SummaryFooter from "./SummaryFooter";
import SummaryGrid from "./SummaryGrid";

export default function OrderSummary() {
  const bundle = useCartStore((state) => state.bundle);

  const cameraItems = bundle.filter(
    (item) =>
      item.category === "camera" &&
      (item.quantity || item.variants?.some((variant) => variant.quantity > 0)),
  );

  const sensorsItems = bundle.filter(
    (item) =>
      item.category === "sensor" &&
      (item.quantity || item.variants?.some((variant) => variant.quantity > 0)),
  );

  const accessoryItems = bundle.filter(
    (item) =>
      item.category === "accessory" &&
      (item.quantity || item.variants?.some((variant) => variant.quantity > 0)),
  );

  const summaryItems = [cameraItems, sensorsItems, accessoryItems];
  const hasProducts = summaryItems.some((items) => items.length > 0);

  return (
    <aside className="flex-1 rounded-step bg-active-bg  h-fit p-2">
      {/* header small title */}
      <h4>Review</h4>

      {/* aside container */}
      <div className="p-2 pt-4 lg:flex xl:flex-col flex-row max-xl:gap-12 w-full justify-between">
        <div className="left">
          {hasProducts ? (
            <>
              <div className="pb-2">
                <h5>Your security system</h5>
                <p className="pt-2 font-light text-sm">
                  Review your personalized protection system designed to keep what
                  matters most safe.
                </p>
              </div>

              {/* display items */}
              {summaryItems.map((items) => (
                <SummaryGrid items={items} />
              ))}

              {/* display selected plan  */}
              <SelectedPlan plan={defaultPlan} />

              {/* shipping */}
              <div className="flex items-center justify-between w-full">
                {/* free shipping logo */}
                <div className="flex items-center gap-1">
                  <img
                    src={"/src/assets/icons/fast-shipping.svg"}
                    className="w-7"
                  />
                  <p>Fast Shipping</p>
                </div>

                {/* priceing */}
                <div className="flex flex-col">
                  <DelPrice content={formatPrice(5.99)} className="text-gray-700" />
                  <p className="text-xs text-priamry">FREE</p>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-gray-400 text-sm">No items selected yet</p>
              <p className="text-gray-500 text-xs pt-1">
                Choose your cameras, plan, sensors and accessories above.
              </p>
            </div>
          )}
        </div>

        {/* footer */}
        <SummaryFooter />
      </div>
    </aside>
  );
}
