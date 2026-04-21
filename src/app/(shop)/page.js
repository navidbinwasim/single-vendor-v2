"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { addToCart } from "../lib/cart";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api("/products")
      .then((res) => setProducts(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="p-6 grid grid-cols-4 gap-4">
      {products.map((p) => (
        <div key={p.id} className="border p-4 rounded">
          <h2 className="font-bold">{p.name}</h2>
          <p>${p.price}</p>

          <button
            onClick={() => addToCart(p)}
            className="mt-2 bg-blue-500 text-white px-3 py-1"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}