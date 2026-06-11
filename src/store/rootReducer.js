import { combineReducers } from "@reduxjs/toolkit";

import productsReducer from "@/features/products/redux/productsSlice";
import cartReducer from "@/features/cart/redux/cartSlice";

const rootReducer = combineReducers({
  products: productsReducer,
  cart: cartReducer,
});

export default rootReducer;