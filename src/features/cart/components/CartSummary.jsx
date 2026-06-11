function CartSummary({ total, totalItems }) {
  return (
    <div className="bg-white rounded-2xl border shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-4">
        Order Summary
      </h2>

      <div className="flex justify-between mb-2">
        <span>Items</span>
        <span>{totalItems}</span>
      </div>

      <div className="flex justify-between mb-4">
        <span>Total</span>

        <span className="font-bold">
          ${total.toFixed(2)}
        </span>
      </div>

      <button
        className="
          w-full
          bg-black
          text-white
          py-3
          rounded-xl
          font-medium
          hover:bg-gray-800
        "
      >
        Checkout
      </button>
    </div>
  );
};

export default CartSummary;