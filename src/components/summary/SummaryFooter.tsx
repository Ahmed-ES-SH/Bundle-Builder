import { formatPrice } from "../../helpers/formatPrice";
import { useCartStore } from "../../store/cartStore";
import {
  getTotal,
  getSubtotal,
  getSavings,
  getHasItems,
} from "../../store/selectors";
import { useTranslation } from "../../hooks/useTranslations";
import DelPrice from "../ui/DelPrice";
import ItemBadge from "../ui/ItemBadge";
import { warrantyBadge } from "../../constants/images";

export default function SummaryFooter() {
  const total = useCartStore(getTotal);
  const subtotal = useCartStore(getSubtotal);
  const savings = useCartStore(getSavings);
  const hasItems = useCartStore(getHasItems);
  const { t } = useTranslation();

  return (
    <div className="pt-2 flex-1">
      <div className="group">
        <div className="flex items-center justify-between pt-6">
          <img
            src={warrantyBadge}
            alt="Warranty badge"
            className="w-32 object-contain"
          />

          <div className="flex flex-col gap-2 pt-6">
            <ItemBadge
              content={t("summaryFooter.asLowAs").replace("{price}", formatPrice(total / 12))}
              className="self-end"
            />

            <div className="flex items-center gap-2">
              <DelPrice
                className="text-xl text-gray-400 font-semibold"
                content={formatPrice(subtotal)}
              />

              <p className="text-2xl text-primary font-bold">
                {formatPrice(total)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1 items-center text-center pt-4">
          <p className="text-xs text-[#0AA288]">
            {t("summaryFooter.congratsSaving").replace("{savings}", formatPrice(savings))}
          </p>
          <button
            disabled={!hasItems}
            className={`w-full p-3 text-center rounded-sm text-white transition-opacity ${
              hasItems
                ? "bg-primary cursor-pointer"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            {t("summaryFooter.checkout")}
          </button>
          <button
            onClick={() => {}}
            className="underline hover:underline hover:text-blue-700 text-xs text-[#484848] cursor-pointer bg-transparent border-none"
          >
            {t("summaryFooter.saveForLater")}
          </button>
        </div>
      </div>
    </div>
  );
}
