import { formatPrice } from "../../helpers/formatPrice";
import { useTranslation } from "../../hooks/useTranslations";
import DelPrice from "../ui/DelPrice";

export default function ShippingInfo() {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex items-center gap-1">
        <img
          src={"/src/assets/icons/fast-shipping.svg"}
          alt="Fast shipping"
          className="w-7"
        />
        <p>{t("orderSummary.fastShipping")}</p>
      </div>

      <div className="flex flex-col">
        <DelPrice content={formatPrice(5.99)} className="text-gray-700" />
        <p className="text-xs text-primary">{t("orderSummary.free")}</p>
      </div>
    </div>
  );
}
