import { useCartStore } from "../../store/cartStore";

interface CounterProps {
  quantity: number;
  productId: number;
  variantId?: number | string;
}

export default function Counter({
  quantity,
  productId,
  variantId,
}: CounterProps) {
  const { increaseQuantity, decreaseQuantity } = useCartStore();

  return (
    <div className="flex items-center  gap-2">
      <button
        onClick={() => decreaseQuantity(productId, variantId)}
        disabled={quantity === 0}
        className="disabled:bg-gray-100  font-bold text-sm bg-gray-200 rounded-sm flex items-center justify-center size-5"
      >
        -
      </button>
      <span className="text-sm px-1">{quantity}</span>
      <button
        onClick={() => increaseQuantity(productId, variantId)}
        className="font-bold text-sm bg-gray-200 rounded-sm flex items-center justify-center size-5"
      >
        +
      </button>
    </div>
  );
}
