import type { product, variant } from "../types/product.type";
import SuammryItem from "./SummaryItem";

interface SummaryGridProps {
  items: product[];
}

interface SummaryItemType {
  product: product;
  variant?: variant;
}

export default function SummaryGrid({ items }: SummaryGridProps) {
  const summaryItems: SummaryItemType[] = items.flatMap((product) => {
    if (!product.variants?.length) {
      return product.quantity ? [{ product }] : [];
    }

    return product.variants
      .filter((variant) => variant.quantity > 0)
      .map((variant) => ({
        product,
        variant,
      }));
  });

  return (
    <div
      className={`py-4 ${items && items.length > 0 && items[0]?.category && "border border-y-light-border border-x-transparent"}`}
    >
      {/* section title */}
      {items && items.length > 0 && items[0]?.category && (
        <h4 className="text-gray-400 text-xs">
          {`${items[0]?.category.toUpperCase()}S`}
        </h4>
      )}

      {/* grid items */}
      <div className="flex flex-col gap-2 pt-2 items-start">
        {summaryItems &&
          summaryItems.length > 0 &&
          summaryItems.map((item) => {
            return (
              <SuammryItem
                key={`${item.product.id}-${item.variant?.id ?? "default"}`}
                product={item.product}
                variant={item.variant}
              />
            );
          })}
      </div>
    </div>
  );
}
