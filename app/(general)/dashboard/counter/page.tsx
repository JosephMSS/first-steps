import { CartCounter } from "../../shopping-cart/components/cart-counter";
import type { Metadata } from "next";
export  const metadata: Metadata = {
  title: "Counter",
  description: "Counter page",
};

export default function CounterPage() {
  return (
    <main className="flex flex-col items-center justify-center w-full h-screen">
      <h1 className="text-2xl font-bold">Productos del carrito</h1>
      <CartCounter value={10} />
    </main>
  );
}
