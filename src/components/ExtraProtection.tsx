import { useCartStore } from "../store/CartSlice";
import ProductCard from "./ProductCard";

export default function ExtraProtection() {
  const bundle = useCartStore((s) => s.bundle);
  const accessory = bundle.filter((item) => item.category === "accessory");

  return (
    <div className="w-full p-2">
      <h4 className="text-xl font-semibold">Add Extra Protection</h4>
      <p className="text-sm text-gray-500 pt-1 pb-3">
        Optional accessories to enhance your security system.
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
