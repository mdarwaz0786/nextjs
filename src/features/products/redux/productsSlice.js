import { createSlice } from "@reduxjs/toolkit";
import { fetchProducts, searchProducts } from "./productsThunk";

const initialState = {
  products: [],
  loading: false,
  error: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(
        fetchProducts.pending,
        (state) => {
          state.loading = true;
        }
      )
      .addCase(
        fetchProducts.fulfilled,
        (state, action) => {
          state.loading = false;
          state.products = action.payload;
        }
      )
      .addCase(
        fetchProducts.rejected,
        (state) => {
          state.loading = false;
        }
      )
      .addCase(
        searchProducts.fulfilled,
        (state, action) => {
          state.products = action.payload;
        }
      );
  },
});

export default productsSlice.reducer;