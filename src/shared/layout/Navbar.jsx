"use client";

import Link from "next/link";
import { useSelector } from "react-redux";

function Navbar() {
  const cartCount = useSelector((state) => state.cart.items.reduce((total, item) => total + item.quantity, 0));

  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link
          href="/products"
          className="text-xl font-bold"
        >
          MyStore
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="/products"
            className="hover:text-blue-600"
          >
            Products
          </Link>

          <Link
            href="/cart"
            className="relative hover:text-blue-600"
          >
            Cart

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;