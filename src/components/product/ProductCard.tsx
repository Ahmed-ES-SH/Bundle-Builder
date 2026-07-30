import { useState } from "react";
import { useCartStore } from "../../store/cartStore";
import { useTranslation } from "../../hooks/useTranslations";
import { truncateContent } from "../../helpers/truncateContent";
import ProductBadge from "./ProductBadge";
import ProductVariants from "./ProductVariants";
import ProductPricing from "./ProductPricing";
import type { product } from "../../types/product.type";

interface ProductCardProps {
  product: product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [showFullDescription, setShowFullDescription] = useState(false);
  const activeVariantId = useCartStore(
    (state) => state.activeVariants[product.id],
  );
  const setActiveVariant = useCartStore((state) => state.setActiveVariant);
  const activeVariant = product.variants?.find((v) => v.id === activeVariantId);
  const { t } = useTranslation();

  return (
    <div className="bg-white relative h-full lg:max-h-44 overflow-hidden flex max-md:flex-col items-start gap-2 w-full justify-between p-2.75 rounded-step overflow-y-auto">
      <div className="flex flex-1 flex-col max-md:items-center max-md:w-3/4 max-md:mx-auto">
        <ProductBadge badge={product.badge} />
        <img
          src={product.image}
          alt={product.title}
          className="block flex-1 w-full h-full object-contain"
        />
      </div>
      <div className="flex flex-col  items-start justify-between h-full flex-1/2 gap-2">
        <div className="flex flex-col gap-1 items-start  h-full">
          <h3>{product.title}</h3>
          <div className="flex flex-wrap items-center gap-1">
            <p>
              {showFullDescription
                ? product.description
                : truncateContent(product.description, 20)}
            </p>
            <span
              className="underline cursor-pointer text-primary text-sm"
              onClick={() => setShowFullDescription(!showFullDescription)}
            >
              {t(
                showFullDescription
                  ? "productCard.showLess"
                  : "productCard.learnMore",
              )}
            </span>
          </div>
          <ProductVariants
            variants={product.variants ?? []}
            activeVariantId={activeVariantId}
            productId={product.id}
            productImage={product.image}
            onSelect={setActiveVariant}
          />
        </div>
        <ProductPricing
          price={product.price}
          compareAtPrice={product.compareAtPrice}
          quantity={activeVariant?.quantity ?? product.quantity ?? 0}
          productId={product.id}
          variantId={activeVariant?.id}
        />
      </div>
    </div>
  );
}
