"use client";

import { useEffect, useState, useCallback } from "react";
import { getCart, removeFromCart, clearCart } from "../../lib/cart";

export default function CartPage() {
  const [cart, setCart] = useState([]);

  // 🔄 sync cart from localStorage
  const syncCart = useCallback(() => {
    setCart(getCart());
  }, []);

  useEffect(() => {
    syncCart();

    // listen for cart updates from anywhere
    window.addEventListener("cartUpdated", syncCart);

    return () => {
      window.removeEventListener("cartUpdated", syncCart);
    };
  }, [syncCart]);

  // ❌ remove item
  const handleRemove = (id) => {
    removeFromCart(id);
    syncCart();
  };

  // 💰 total price
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">🛒 Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {/* 🧾 cart items */}
          {cart.map((item) => (
            <div
              key={item.id}
              className="border p-3 flex justify-between mb-2"
            >
              <div>
                <h2 className="font-semibold">{item.name}</h2>
                <p>
                  ${item.price} × {item.qty}
                </p>
              </div>

              <button
                onClick={() => handleRemove(item.id)}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))}

          {/* 💰 total */}
          <h2 className="mt-4 text-xl font-bold">
            Total: ${total}
          </h2>

          {/* 🧹 clear cart */}
          <button
            onClick={() => {
              clearCart();
              syncCart();
            }}
            className="mt-3 bg-black text-white px-4 py-2"
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}