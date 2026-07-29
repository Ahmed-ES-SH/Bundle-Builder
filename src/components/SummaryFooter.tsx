import { formatPrice } from "../helpers/formatPrice";
import { useCartStore } from "../store/CartSlice";
import DelPrice from "./DelPrice";
import ItemBadge from "./ItemBadge";

export default function SummaryFooter() {
  const bundle = useCartStore((s) => s.bundle);

  const totals = bundle.reduce(
    (acc, product) => {
      if (product.variants?.length) {
        const totalQty = product.variants.reduce(
          (sum, v) => sum + Math.max(0, v.quantity),
          0,
        );
        acc.price += product.price * totalQty;
        acc.compareAtPrice += (product.compareAtPrice ?? product.price) * totalQty;
      } else {
        const qty = Math.max(0, product.quantity ?? 0);
        acc.price += product.price * qty;
        acc.compareAtPrice += (product.compareAtPrice ?? product.price) * qty;
      }
      return acc;
    },
    { price: 0, compareAtPrice: 0 },
  );

  const savings = totals.compareAtPrice - totals.price;
  const hasItems = bundle.some(
    (p) =>
      (p.quantity ?? 0) > 0 ||
      p.variants?.some((v) => v.quantity > 0),
  );

  return (
    <div className="pt-2 flex-1">
      {/* warranty + checkout*/}
      <div className="group">
        {/* warranty section */}
        <div className="flex items-center justify-between pt-6">
          {/* warranty logo */}
          <img
            src={"/src/assets/images/warinty-ptach.png"}
            className="w-32 object-contain"
          />

          {/* warranty contetn side */}
          <div className="flex flex-col gap-2 pt-6">
            <ItemBadge
              content={`as low as ${formatPrice(totals.price / 12)}/mo`}
              className="self-end"
            />

            <div className="flex items-center gap-2">
              <DelPrice
                className="text-xl text-gray-400 font-semibold"
                content={formatPrice(totals.compareAtPrice)}
              />

              <p className="text-2xl text-priamry font-bold">
                {formatPrice(totals.price)}
              </p>
            </div>
          </div>
        </div>

        {/* checkout  */}
        <div className="flex flex-col gap-1 items-center text-center pt-4">
          <p className="text-xs text-[#0AA288]">
            Congrats! You're saving {formatPrice(savings)} on your security bundle!
          </p>
          {/* checkout button */}
          <button
            disabled={!hasItems}
            className={`w-full p-3 text-center rounded-sm text-white transition-opacity ${
              hasItems
                ? "bg-priamry cursor-pointer"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Checkout
          </button>
          <a
            href="#"
            className="underline hover:underline hover:text-blue-700 text-xs text-[#484848]"
          >
            Save my system for later
          </a>
        </div>
      </div>
    </div>
  );
}
