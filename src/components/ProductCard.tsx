import { useEffect } from "react";
import { formatPrice } from "../helpers/formatPrice";
import { truncateContent } from "../helpers/truncateContent";
import { useCartStore } from "../store/CartSlice";
import Counter from "./Counter";
import DelPrice from "./DelPrice";
import type { product } from "../types/product.type";

interface ProductCardProps {
  product: product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const activeVariantId = useCartStore(
    (state) => state.activeVariants[product.id],
  );

  const setActiveVariant = useCartStore((state) => state.setActiveVariant);

  const activeVariant = product.variants?.find((v) => v.id === activeVariantId);

  useEffect(() => {
    if (product.variants?.length && activeVariantId === undefined) {
      setActiveVariant(product.id, product.variants[0].id);
    }
  }, [product, activeVariantId, setActiveVariant]);

  return (
    <div
      className={`bg-white relative h-full flex max-md:flex-col items-start gap-2 w-full justify-between p-2.75 rounded-step`}
    >
      {/* image side  */}
      <div className="flex flex-1 flex-col max-md:items-center max-md:w-3/4 max-md:mx-auto">
        {/* product badge */}
        {product.badge && (
          <span className="w-fit bg-priamry text-white rounded-full text-center px-3 py-1 text-sm max-md:mr-auto">
            {product.badge}
          </span>
        )}

        <img
          src={product.image}
          className="block flex-1 w-full h-full  object-contain"
        />
      </div>
      {/* content side  */}
      <div className="flex flex-col flex-1/2 items-start gap-2">
        {/* product Title */}
        <h3>{product.title}</h3>
        {/* product description */}
        <div className="flex flex-wrap items-center gap-1">
          <p>{truncateContent(product.description, 40)}</p>
          <span className="underline cursor-pointer text-priamry text-sm">
            Learn More
          </span>
        </div>
        {/* Product variants */}
        <div className="flex items-center gap-2">
          {product.variants &&
            Array.isArray(product.variants) &&
            product.variants.length > 0 &&
            product.variants.map((variant) => {
              return (
                <button
                  onClick={() => setActiveVariant(product.id, variant.id)}
                  key={`${variant.id}-${variant.hex}`}
                  className={`flex gap-1 items-center border border-gray-200 justify-center rounded-sm py-1 px-2
                    ${activeVariant?.id === variant.id ? "bg-priamry/10 border-priamry/60" : ""}
                    `}
                >
                  <img src={product.image} className="w-5  object-contain" />
                  <span className="text-black">{variant.title}</span>
                </button>
              );
            })}
        </div>

        <div className="flex items-center justify-between mt-auto w-full">
          {/* counter */}
          <Counter
            quantity={activeVariant?.quantity ?? product.quantity ?? 0}
            productId={product.id}
            variantId={activeVariant?.id}
          />

          {/* price + price before dicount  */}
          <div className="flex flex-col gap-">
            {product?.compareAtPrice && (
              <DelPrice
                content={formatPrice(product?.compareAtPrice)}
                className="text-red-300"
              />
            )}

            <p className="text-sm slef-end">${product.price}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
