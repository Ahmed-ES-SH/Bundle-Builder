import { formatPrice } from "../../helpers/formatPrice";
import { truncateContent } from "../../helpers/truncateContent";
import { useTranslation } from "../../hooks/useTranslations";
import type { product, variant } from "../../types/product.type";
import Counter from "../ui/Counter";
import DelPrice from "../ui/DelPrice";

interface SummaryItemProps {
  product: product;
  variant?: variant;
}

export default function SummaryItem({ product, variant }: SummaryItemProps) {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-between max-sm:flex-col max-sm:items-start  w-full">
      <div className="flex items-center gap-2 flex-1">
        <div className="size-10 rounded-xs flex items-center justify-center bg-white">
          <img src={product.image} alt={product.title} className="w-8" />
        </div>

        <div>
          <h6 className="text-xs">{truncateContent(product.title, 20)}</h6>

          {variant && (
            <p className="text-[10px] text-gray-500">{variant.title}</p>
          )}
        </div>
      </div>

      <div className="flex items-center max-md:self-end max-md:w-full max-md:pt-2 justify-between gap-2 w-fit ml-auto">
        <Counter
          quantity={variant?.quantity ?? product.quantity ?? 0}
          productId={product.id}
          variantId={variant?.id}
        />
        <div className="flex flex-col text-xs items-center">
          {product.compareAtPrice && (
            <DelPrice
              className="text-gray-700"
              content={formatPrice(product.compareAtPrice)}
            />
          )}
          <p className="text-primary">
            {product.price === 0 ? t("common.free") : formatPrice(product.price)}
          </p>
        </div>
      </div>
    </div>
  );
}
