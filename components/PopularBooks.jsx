"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function PopularBooks() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("/api/books")
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="py-10 bg-stone-200">
      <div className="bg-stone-200 p-3">
        <h2 className="text-3xl font-bold text-stone-800 mb-6 px-4">
          Popular Books
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 ">
          {books.map((book) => (
            <Link key={book.id} href={`/books/${book.id}`} className="group">
              <div className="flex flex-col justify-between bg-stone-300 rounded-xl p-2 h-full min-h-[300px] cursor-pointer hover:shadow-lg hover:scale-105 transition-transform duration-300">
                <div>
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <h3 className="mt-2 text-lg font-semibold text-stone-800 text-center group-hover:text-amber-700 transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-stone-600 text-sm text-center">
                    {book.author}
                  </p>
                </div>

                <div className="mt-2 flex items-center justify-between">
                  <span className="text-amber-700 font-bold text-sm">
                    ${book.price}
                  </span>

                  <button className="px-2 py-1 border border-stone-800 text-stone-800 text-sm rounded-lg hover:bg-stone-800 hover:text-white transition">
                    Add
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
