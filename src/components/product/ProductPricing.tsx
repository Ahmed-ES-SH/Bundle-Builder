import { formatPrice } from "../../helpers/formatPrice";
import Counter from "../ui/Counter";
import DelPrice from "../ui/DelPrice";

interface ProductPricingProps {
  price: number;
  compareAtPrice?: number | null;
  quantity: number;
  productId: number;
  variantId?: number | string;
}

export default function ProductPricing({
  price,
  compareAtPrice,
  quantity,
  productId,
  variantId,
}: ProductPricingProps) {
  return (
    <div className="flex items-center justify-between mt-auto w-full">
      <Counter
        quantity={quantity}
        productId={productId}
        variantId={variantId}
      />
      <div className="flex flex-col">
        {compareAtPrice && (
          <DelPrice
            content={formatPrice(compareAtPrice)}
            className="text-red-300"
          />
        )}
        <p className="text-sm self-end">{formatPrice(price)}</p>
      </div>
    </div>
  );
}
