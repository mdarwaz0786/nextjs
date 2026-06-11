"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import SearchBar from "../components/SearchBar";
import ProductGrid from "../components/ProductGrid";
import { useProducts } from "../hooks/useProducts";
import { addToCart } from "@/features/cart/redux/cartSlice";

function ProductListPage() {
  const dispatch = useDispatch();

  const {
    products,
    loading,
    loadProducts,
    search,
  } = useProducts();

  useEffect(() => {
    loadProducts(0);
  }, []);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`item added to cart`);
  };

  return (
    <div className="container mx-auto p-5">
      <h1 className="text-3xl font-bold mb-5">
        Products
      </h1>

      <SearchBar onSearch={search} />

      {loading && (
        <p>Loading...</p>
      )}

      <ProductGrid
        products={products}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
};

export default ProductListPage;

