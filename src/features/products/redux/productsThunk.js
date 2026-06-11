import { createAsyncThunk } from "@reduxjs/toolkit";

import { getProductsApi, searchProductsApi } from "../api/products.api";

export const fetchProducts =
  createAsyncThunk(
    "products/fetchProducts",
    async (skip = 0) => {
      const response = await getProductsApi(skip);
      return response.products;
    }
  );

export const searchProducts =
  createAsyncThunk(
    "products/searchProducts",
    async (query) => {
      const response = await searchProductsApi(query);
      return response.products;
    }
  );