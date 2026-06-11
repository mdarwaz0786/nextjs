"use client";

import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, searchProducts } from "../redux/productsThunk";

export const useProducts = () => {
  const dispatch = useDispatch();

  const { products, loading } = useSelector((state) => state.products);

  const loadProducts = (skip = 0) => {
    dispatch(fetchProducts(skip));
  };

  const search = (query) => {
    dispatch(searchProducts(query));
  };

  return {
    products,
    loading,
    loadProducts,
    search,
  };
};