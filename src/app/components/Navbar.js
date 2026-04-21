"use client";

import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { getCart } from "@/lib/cart";

export default function Navbar() {
  const [count, setCount] = useState(0);

  const syncCart = useCallback(() => {
    setCount(getCart().length);
  }, []);

  useEffect(() => {
    syncCart();

    window.addEventListener("cartUpdated", syncCart);

    return () => {
      window.removeEventListener("cartUpdated", syncCart);
    };
  }, [syncCart]);

  return (
    <div className="p-4 flex justify-between border-b">
      <Link href="/">Shop</Link>
      <Link href="/cart">Cart ({count})</Link>
    </div>
  );
}