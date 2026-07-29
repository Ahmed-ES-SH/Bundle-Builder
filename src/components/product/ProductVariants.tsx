import type { variant } from "../../types/product.type";

interface ProductVariantsProps {
  variants: variant[];
  activeVariantId?: number | string;
  productId: number;
  productImage: string;
  onSelect: (productId: number, variantId: number | string) => void;
}

export default function ProductVariants({
  variants,
  activeVariantId,
  productId,
  productImage,
  onSelect,
}: ProductVariantsProps) {
  if (!variants || !Array.isArray(variants) || variants.length === 0)
    return null;

  return (
    <div className="flex items-center gap-2">
      {variants.map((variant) => (
        <button
          key={`${variant.id}-${variant.hex}`}
          onClick={() => onSelect(productId, variant.id)}
          className={`flex gap-1 items-center border border-gray-200 justify-center rounded-sm py-1 px-2
            ${activeVariantId === variant.id ? "bg-primary/10 border-primary/60" : ""}
          `}
        >
          <img src={productImage} alt={variant.title} className="w-5 object-contain" />
          <span className="text-black">{variant.title}</span>
        </button>
      ))}
    </div>
  );
}
