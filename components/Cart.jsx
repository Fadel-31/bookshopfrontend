"use client";
import { useCart } from "../context/CartContext";
import Link from "next/link";

export default function CartPage() {
  const { cartItems, removeFromCart } = useCart();

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-700">Your cart is empty.</p>
      ) : (
        <ul className="space-y-4">
          {cartItems.map((book) => (
            <li key={book.id} className="flex justify-between items-center bg-white p-4 rounded shadow">
              <div className="flex items-center gap-4">
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-16 h-20 object-cover rounded"
                />
                <div>
                  <p className="font-semibold">{book.title}</p>
                  <p className="text-gray-500">${book.price}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => removeFromCart(book.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Remove
                </button>
                <Link href={`/books/${book.id}`}>
                  <button className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
                    View
                  </button>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
