"use client";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function BookCard({ book }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(book);      
    setAdded(true);       
    setTimeout(() => setAdded(false), 3000); 
  };

  return (
    <div className="bg-white/5 rounded-2xl shadow-lg hover:bg-white/10 hover:shadow-2xl transition p-5 max-[450px]:p-3 flex flex-col justify-between h-full">
      {/* Book Image */}
      <img
        src={book.image}
        alt={book.title}
        className="w-full h-60 sm:h-72 object-cover rounded-xl shadow-md"
      />

      {/* Title and Author */}
      <div className="mt-4 max-[450px]:mt-2 text-center">
        <h3 className="text-xl sm:text-2xl font-bold text-white">{book.title}</h3>
        <p className="text-gray-300 text-sm sm:text-base">{book.author}</p>
      </div>

      {/* Price */}
      <div className="mt-4 mb-2 max-[450px]:mt-2 text-center">
        <span className="text-yellow-400 font-semibold text-sm sm:text-base">${book.price}</span>
      </div>

      {/* Buttons */}
      <div className="mt-3 flex gap-2 justify-center flex-wrap">
        <button
          onClick={handleAddToCart}
          className="flex-1 min-w-[120px] px-4 py-2 text-white border border-gray-500 rounded-lg hover:bg-gray-700 transition max-[450px]:px-2 max-[450px]:py-1 flex items-center justify-center"
        >
          {added ? (
            <div className="flex space-x-1">
              <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0s" }}></span>
              <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.15s" }}></span>
              <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.3s" }}></span>
            </div>
          ) : (
            "Add to Cart"
          )}
        </button>

        <Link href={`/books/${book.id}`} className="flex-1 min-w-[120px]">
          <button className="w-full px-4 py-2 text-white border border-gray-500 rounded-lg hover:bg-gray-700 transition max-[450px]:px-2 max-[450px]:py-1">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
}
