"use client";
import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import PopularBooks from "../components/PopularBooks";
import Footer from "../components/Footer";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-300 font-sans">
      {/* Navbar */}
      <nav className="bg-stone-300 px-4 sm:px-8 py-4 flex items-center justify-between relative shadow-md">
        <div className="text-2xl font-bold text-stone-800">BookShop</div>

        <div className="space-x-6 hidden sm:flex">
          <Link href="#" className="text-stone-700 hover:text-stone-900">Home</Link>
          <Link href="/books" className="text-stone-700 hover:text-stone-900">Books</Link>
          <Link href="#" className="text-stone-700 hover:text-stone-900">About</Link>
          <Link href="#" className="text-stone-700 hover:text-stone-900">Contact</Link>
        </div>

        <div className="hidden sm:block">
          <button className="px-4 py-2 bg-stone-700 text-white rounded-lg hover:bg-stone-800 transition">Sign In</button>
        </div>

        {/* Hamburger */}
        <div className="sm:hidden relative">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-stone-800 text-2xl focus:outline-none">
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>

          {menuOpen && (
            <div className="absolute top-full right-0 mt-2 w-48 bg-stone-200 shadow-lg rounded-lg z-50">
              <Link href="#" className="block px-4 py-2 text-stone-700 hover:bg-stone-300" onClick={() => setMenuOpen(false)}>Home</Link>
              <Link href="/books" className="block px-4 py-2 text-stone-700 hover:bg-stone-300" onClick={() => setMenuOpen(false)}>Books</Link>
              <Link href="#" className="block px-4 py-2 text-stone-700 hover:bg-stone-300" onClick={() => setMenuOpen(false)}>About</Link>
              <Link href="#contact" className="block px-4 py-2 text-stone-700 hover:bg-stone-300" onClick={() => setMenuOpen(false)}>Contact</Link>
              <button className="w-full text-left px-4 py-2 bg-stone-700 text-white rounded-b-lg hover:bg-stone-800 transition" onClick={() => setMenuOpen(false)}>Sign In</button>
            </div>
          )}
        </div>
      </nav>

      {/* Intro Section */}
      <section className="px-8 md:px-16 lg:px-24 py-20 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-stone-800 mb-4">Welcome to BookShop.</h1>
          <p className="text-lg text-stone-600 leading-relaxed">
            Discover a world of stories, knowledge, and adventure. From timeless classics to the latest releases.
          </p>
          <Link href="/books">
            <button className="mt-6 px-6 py-3 border border-stone-800 text-stone-800 rounded-lg hover:bg-stone-800 hover:text-white transition">
              Explore Books
            </button>
          </Link>
        </div>

        <div className="flex-1 flex justify-center">
          <img
  src="/images/book1.png"
  alt="BookShop"
  className="w-full max-w-sm rounded-2xl shadow-lg  max-[450px]:w-[260px]"
/>

        </div>
      </section>
      {/* Popular Books Section */}
      <PopularBooks />
      <Footer />
    </div>
  );
}
