"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaArrowLeft, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../../../context/CartContext";
import Link from "next/link";
import { motion } from "framer-motion";

export default function BookDetails() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart, cartItems } = useCart();

  const [book, setBook] = useState(null);
  const [relatedBooks, setRelatedBooks] = useState([]);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(book);
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  useEffect(() => {
    if (!id) return;

    fetch(`/api/books/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBook(data);

        fetch(`/api/books`)
          .then((res) => res.json())
          .then((allBooks) => {
            const related = allBooks.filter((b) => b.id !== parseInt(id));
            setRelatedBooks(related.slice(0, 4));
          })
          .catch((err) => console.error(err));
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!book) return <p className="p-10 text-white">Loading...</p>;

  const gradientText = {
    background: "linear-gradient(90deg, rgb(225,186,156), rgb(245,215,180))",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  // Motion variants for smoother animation
  const pageVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" } }),
  };

  return (
    <motion.div
      key={id}
      initial="hidden"
      animate="visible"
      variants={pageVariants}
      className="min-h-screen flex flex-col items-start justify-center px-4 sm:px-6 py-6"
      style={{ background: "linear-gradient(135deg, #000000 0%, #1a1d24 40%, #31343d 100%)" }}
    >
      {/* Back & Cart */}
      <div className="flex items-center justify-between w-full mb-4 flex-wrap max-[450px]:gap-2">
        <button
          onClick={() => router.back()}
          className="flex items-center text-gray-300 hover:text-white transition text-sm sm:text-base"
          style={gradientText}
        >
          <FaArrowLeft className="mr-1 sm:mr-2" /> Back
        </button>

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

      {/* Book Info Section */}
      <div className="relative flex flex-col md:flex-row-reverse items-center md:items-start max-w-4xl w-full gap-6 sm:gap-10 p-4 sm:p-8 rounded-2xl shadow-lg" style={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}>
        {/* Book Image */}
        <motion.div
          custom={0}
          variants={itemVariants}
          className="relative w-40 sm:w-60 h-60 sm:h-80 perspective flex-shrink-0"
        >
          <div className="absolute top-0 left-0 w-full h-full rounded overflow-hidden transform rotate-y-2" style={{ boxShadow: "10px 5px 30px rgba(0,0,0,0.5)" }}>
            <div className="absolute top-0 left-0 h-full" style={{
              width: "10px",
              background: "linear-gradient(to bottom, #8B5E3C, #5C3A21)",
              boxShadow: "inset 3px 0 5px rgba(0,0,0,0.7)",
              borderTopLeftRadius: "3px",
              borderBottomLeftRadius: "3px",
            }}></div>
            <img src={book.image} alt={book.title} className="absolute top-0 left-0 w-full h-full object-cover" style={{ transform: "translateX(5px)", boxShadow: "-6px 0 15px rgba(0,0,0,0.5)" }} />
          </div>
        </motion.div>

        {/* Book Details */}
        <motion.div custom={1} variants={itemVariants} className="flex flex-col w-full">
          <h1 className="text-2xl sm:text-4xl font-bold" style={gradientText}>{book.title}</h1>
          <p className="mt-2 text-sm sm:text-lg text-gray-400 break-words">by: <span className="text-gray-200">{book.author}</span></p>
          <p className="mt-2 sm:mt-3 font-semibold text-yellow-400 text-sm sm:text-base">⭐ {book.rating || "4.5"}/5</p>
          <p className="mt-2 sm:mt-4 leading-relaxed max-w-full sm:max-w-md text-gray-400 text-xs sm:text-sm break-words">{book.description || "No description available for this book."}</p>

          <button
            onClick={handleAddToCart}
            className="mt-4 sm:mt-6 px-4 sm:px-6 py-2 sm:py-3 transition-all duration-300 rounded-lg shadow-md w-fit text-white text-sm sm:text-base"
            style={{ background: "linear-gradient(135deg, #E1BA9C 0%, #8B5E3C 100%)" }}
          >
            {added ? (
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0s" }}></span>
                <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.15s" }}></span>
                <span className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.3s" }}></span>
              </div>
            ) : "Add to Cart"}
          </button>

          {/* Related Books */}
          <div className="mt-8 sm:mt-16 relative w-full">
            <h2 className="text-lg sm:text-2xl font-bold mb-2 sm:mb-4 text-gray-400">More Related Books</h2>
            {relatedBooks.length > 0 ? (
              <div className="flex gap-3 sm:gap-4 overflow-x-auto touch-pan-x" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
                {relatedBooks.map((relatedBook, index) => (
                  <Link key={relatedBook.id} href={`/books/${relatedBook.id}`}>
                    <motion.div
                      className="flex-shrink-0 w-24 sm:w-32 cursor-pointer relative"
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      custom={index}
                      variants={itemVariants}
                    >
                      <img src={relatedBook.image} alt={relatedBook.title} className="w-full h-32 sm:h-44 object-cover shadow-md -mb-6 sm:-mb-8 rounded-lg" />
                      <p className="text-xs sm:text-sm text-center mt-6 sm:mt-10 text-gray-300 break-words">{relatedBook.title}</p>
                    </motion.div>
                  </Link>
                ))}
              </div>
            ) : <p className="text-gray-400 text-sm">No related books available.</p>}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
