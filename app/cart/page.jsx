"use client";
import { useCart } from "../../context/CartContext";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function CartPage() {
  const { cartItems, removeFromCart, addToCart, decreaseQuantity } = useCart();

  return (
    <div
      className="min-h-screen p-10 font-sans max-[450px]:p-2"
      style={{
        background: "linear-gradient(135deg, #000000 0%, #1a1d24 40%, #31343d 100%)",
      }}
    >
      {/* Back Arrow */}
      <div className="flex items-center mb-6">
        <Link href="/books">
          <FiArrowLeft className="text-gray-300 text-2xl mr-4 hover:text-white transition cursor-pointer" />
        </Link>
        <h1 className="text-3xl font-bold text-white">My Cart</h1>
      </div>

      {cartItems.length === 0 ? (
        <p className="text-gray-300 text-lg">Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cartItems.map((book) => (
            <div
              key={book.id}
              className="bg-gray-800 rounded-xl shadow-lg p-5 flex flex-col justify-between"
            >
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-60 object-cover rounded-lg"
              />
              <div className="mt-4 flex flex-col gap-1">
                <h3 className="text-xl font-semibold text-white">{book.title}</h3>
                <p className="text-gray-300">{book.author}</p>
                <p className="text-gray-500 font-bold mt-2">
                  ${book.price} x {book.quantity} = ${book.price * book.quantity}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQuantity(book.id)}
                    className="px-2 py-1 bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition"
                  >
                    -
                  </button>
                  <span className="text-gray-300">{book.quantity}</span>
                  <button
                    onClick={() => addToCart(book)}
                    className="px-2 py-1 bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(book.id)}
                  className="px-4 py-2  text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
