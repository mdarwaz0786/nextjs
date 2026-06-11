"use client";

import { Minus, Plus, Trash2 } from "lucide-react";

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-4 flex gap-4">
      <img
        src={item?.thumbnail}
        alt={item?.title}
        className="w-24 h-24 object-cover rounded-xl"
      />

      <div className="flex-1">
        <h3 className="font-semibold text-lg">
          {item?.title}
        </h3>

        <p className="text-gray-500">
          ${item?.price}
        </p>

        <div className="flex items-center gap-3 mt-4">
          <button
            onClick={() => onDecrease(item?.id)}
            className="w-8 h-8 border rounded-lg flex items-center justify-center"
          >
            <Minus size={16} />
          </button>

          <span className="font-medium">
            {item?.quantity}
          </span>

          <button
            onClick={() => onIncrease(item?.id)}
            className="w-8 h-8 border rounded-lg flex items-center justify-center"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between items-end">
        <p className="font-bold text-lg">
          ${(item?.price * item?.quantity).toFixed(2)}
        </p>

        <button
          onClick={() => onRemove(item?.id)}
          className="text-red-500 hover:text-red-600"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;