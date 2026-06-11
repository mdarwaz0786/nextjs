"use client";

import { Star } from "lucide-react";
import toast from "react-hot-toast";
import { useCart } from "@/features/cart/hooks/useCart";
import { useProductDetail } from "../hooks/useProductDetail";

function ProductDetailPage({ productId }) {
  const { product, loading } = useProductDetail(productId);

  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product);
    toast.success("Product added to cart");
  };

  if (loading) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  };

  if (!product) {
    return (
      <div className="p-10">
        Product not found
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-10">
        {/* Image */}
        <div className="bg-white rounded-3xl p-8 border">
          <img
            src={product?.thumbnail}
            alt={product?.title}
            className="w-full h-auto object-cover rounded-2xl"
          />
        </div>

        {/* Details */}
        <div>
          <span
            className="
              inline-block
              px-3
              py-1
              rounded-full
              bg-blue-100
              text-blue-700
              text-sm
              mb-4
            "
          >
            {product?.category}
          </span>

          <h1 className="text-4xl font-bold mb-4">
            {product?.title}
          </h1>

          <div className="flex items-center gap-2 mb-4">
            <Star size={18} fill="gold" />
            <span>{product?.rating}</span>
          </div>

          <p className="text-gray-600 mb-6">
            {product?.description}
          </p>

          <p className="text-5xl font-bold text-blue-600 mb-6">
            ${product?.price}
          </p>

          <button
            onClick={handleAddToCart}
            className="
              bg-black
              text-white
              px-8
              py-4
              rounded-xl
              font-medium
              hover:bg-gray-800
            "
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;