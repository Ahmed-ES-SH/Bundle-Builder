import { useCartStore } from "../store/CartSlice";
import ProductCard from "./ProductCard";

export default function ProductsGrid() {
  const cartItems = useCartStore((s) => s.bundle);
  return (
    <>
      <div className="min-h-[50vh] grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3  gap-3 p-2  w-full">
        {cartItems &&
          Array.isArray(cartItems) &&
          cartItems.length > 0 &&
          cartItems.slice(0, 5).map((product) => {
            return <ProductCard key={product.id} product={product} />;
          })}
      </div>

      {/* Next plan  button */}
      <button className="block max-w-3xl bg-transparent border border-priamry"></button>
    </>
  );
}
