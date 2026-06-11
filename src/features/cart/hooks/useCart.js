"use client";

import { useDispatch, useSelector } from "react-redux";

import {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../redux/cartSlice";

export const useCart = () => {
  const dispatch = useDispatch();

  const items = useSelector((state) => state.cart.items);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items,
    total,
    count,
    addItem: (product) => dispatch(addToCart(product)),
    removeItem: (id) => dispatch(removeFromCart(id)),
    increase: (id) => dispatch(increaseQuantity(id)),
    decrease: (id) => dispatch(decreaseQuantity(id)),
    clear: () => dispatch(clearCart()),
  };
};