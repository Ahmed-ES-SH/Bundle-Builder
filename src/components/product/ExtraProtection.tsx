import { useCartStore } from "../../store/cartStore";
import { useTranslation } from "../../hooks/useTranslations";
import ProductCard from "./ProductCard";

export default function ExtraProtection() {
  const bundle = useCartStore((s) => s.bundle);
  const accessory = bundle.filter((item) => item.category === "accessory");
  const { t } = useTranslation();

  return (
    <div className="w-full p-2">
      <h4 className="text-xl font-semibold">{t("extraProtection.title")}</h4>
      <p className="text-sm text-gray-500 pt-1 pb-3">
        {t("extraProtection.description")}
      </p>
      {accessory.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {accessory.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
