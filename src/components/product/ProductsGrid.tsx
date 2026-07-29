import { useCartStore } from "../../store/cartStore";
import ProductCard from "./ProductCard";

export default function ProductsGrid() {
  const cartItems = useCartStore((s) => s.bundle);
  const cameras = cartItems.filter((item) => item.category === "camera");

  return (
    <div className="min-h-[30vh] grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-3 p-2 w-full">
      {cameras.length > 0 &&
        cameras.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
    </div>
  );
}
