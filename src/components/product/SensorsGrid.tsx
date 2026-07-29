import { useCartStore } from "../../store/cartStore";
import ProductCard from "./ProductCard";

export default function SensorsGrid() {
  const cartItems = useCartStore((s) => s.bundle);
  const sensors = cartItems.filter((item) => item.category === "sensor");

  return (
    <div className="min-h-[30vh] grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-3 p-2 w-full">
      {sensors.length > 0 &&
        sensors.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
    </div>
  );
}
