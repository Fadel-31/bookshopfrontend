"use client";
import { useEffect, useState } from "react";
import BookCard from "../../components/BookCard";
import { FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import { useCart } from "../../context/CartContext";
import { FaShoppingCart } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const { cartItems } = useCart();
  const router = useRouter();

  useEffect(() => {
    fetch("/api/books")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  const gradientText = {
    background: "linear-gradient(90deg, rgb(225,186,156), rgb(245,215,180))",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  return (
    <div
      className="min-h-screen flex flex-col items-start justify-start px-4 sm:px-6 py-6"
      style={{
        background: "linear-gradient(135deg, #000000 0%, #1a1d24 40%, #31343d 100%)",
      }}
    >
      {/* Title & Cart */}
      <div className="flex flex-wrap items-center justify-between w-full mb-6 gap-2">
        <div className="flex items-center gap-2">
          <Link href="/">
            <FiArrowLeft
              className="text-white text-xl sm:text-2xl hover:text-gray-300 transition cursor-pointer"
              style={gradientText}
            />
          </Link>
          <h1
            className="text-xl sm:text-3xl font-bold text-white max-[450px]:text-[17px] max-[450px]:truncate"
            style={gradientText}
          >
            Popular Books
          </h1>
        </div>

        {/* Cart */}
        <button
          onClick={() => router.push("/cart")}
          className="relative p-1 flex items-center transition hover:scale-110"
        >
          <FaShoppingCart className="text-xl max-[450px]:text-[17px] text-white" />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">
              {cartItems.length}
            </span>
          )}
        </button>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 w-full">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-white/5 rounded-2xl p-4 hover:bg-white/10 transition shadow-lg"
          >
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </div>
  );
}
