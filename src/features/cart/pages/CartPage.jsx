"use client";

import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import { useCart } from "../hooks/useCart";

function CartPage() {
  const {
    items,
    total,
    count,
    increase,
    decrease,
    removeItem,
  } = useCart();

  if (!items.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-3xl font-bold mb-3">
          Your Cart is Empty
        </h2>

        <p className="text-gray-500">
          Add some products to get started.
        </p>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto p-5">
      <h1 className="text-4xl font-bold mb-8">
        Shopping Cart
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items?.map((item) => (
            <CartItem
              key={item?.id}
              item={item}
              onIncrease={increase}
              onDecrease={decrease}
              onRemove={removeItem}
            />
          ))}
        </div>

        <CartSummary
          total={total}
          totalItems={count}
        />
      </div>
    </div>
  );
};

export default CartPage;