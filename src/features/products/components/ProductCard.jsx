"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";

function ProductCard({ product, onAddToCart }) {
  return (
    <div
      className="
        bg-white
        rounded-2xl
        overflow-hidden
        border
        border-gray-100
        shadow-sm
        hover:shadow-xl
        transition-all
        duration-300
        group
        cursor-pointer
      "
    >
      <div className="overflow-hidden bg-gray-100">
        <Link href={`/products/${product?.id}`}>
          <img
            src={product?.thumbnail}
            alt={product?.title}
            className="
            w-full
            h-56
            object-cover
            group-hover:scale-105
            transition-transform
            duration-300
          "
          />
        </Link>
      </div>

      <div className="p-4">
        <h2
          className="
            text-lg
            font-semibold
            text-gray-800
            line-clamp-2
            min-h-[56px]
          "
        >
          {product?.title}
        </h2>

        <p
          className="
            text-2xl
            font-bold
            text-blue-600
            mt-2
          "
        >
          ${product?.price}
        </p>

        <button
          onClick={() => onAddToCart(product)}
          className="
            mt-4
            w-full
            flex
            items-center
            justify-center
            gap-2
            bg-black
            text-white
            py-3
            rounded-xl
            font-medium
            hover:bg-gray-800
            transition-colors
            cursor-pointer
          "
        >
          <ShoppingCart size={18} />
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;