// "use client";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import BookCard from "../components/BookCard";
// import { FiMenu, FiX } from "react-icons/fi";
// import { motion, AnimatePresence } from "framer-motion"; // <-- import

// export default function Home() {
//   const [books, setBooks] = useState([]);
//   const [menuOpen, setMenuOpen] = useState(false);

//   useEffect(() => {
//     fetch("/api/books")
//       .then((res) => res.json())
//       .then((data) => setBooks(data));
//   }, []);

//   return (
//     <div className="min-h-screen bg-stone-300 font-sans">
//       {/* Navbar */}
//       <nav className="bg-stone-300 px-4 sm:px-8 py-4 flex items-center justify-between relative">
//         <div className="text-2xl font-bold text-stone-800">BookShop</div>

//         <div className="space-x-6 hidden sm:flex">
//           <Link href="#" className="text-stone-700 hover:text-stone-900">Home</Link>
//           <Link href="#" className="text-stone-700 hover:text-stone-900">Books</Link>
//           <Link href="#" className="text-stone-700 hover:text-stone-900">About</Link>
//           <Link href="#" className="text-stone-700 hover:text-stone-900">Contact</Link>
//         </div>

//         <div className="hidden sm:block">
//           <button className="px-4 py-2 bg-stone-700 text-white rounded-lg hover:bg-stone-800 transition">
//             Sign In
//           </button>
//         </div>

//         {/* Hamburger Menu for screens <450px */}
//         <div className="max-[450px]:block hidden relative">
//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="text-stone-800 text-2xl focus:outline-none"
//           >
//             <motion.div
//               animate={{ rotate: menuOpen ? 90 : 0 }} // rotate when open
//               transition={{ duration: 0.3 }}
//             >
//               {menuOpen ? <FiX /> : <FiMenu />}
//             </motion.div>
//           </button>

//           {/* Dropdown Menu */}
//           <AnimatePresence>
//             {menuOpen && (
//               <motion.div
//                 initial={{ opacity: 0, y: -20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -20 }}
//                 transition={{ duration: 0.3 }}
//                 className="absolute top-full right-0 mt-2 w-48 bg-stone-200 shadow-lg rounded-lg z-50"
//               >
//                 <Link href="#" className="block px-4 py-2 text-stone-700 hover:bg-stone-300" onClick={() => setMenuOpen(false)}>Home</Link>
//                 <Link href="#" className="block px-4 py-2 text-stone-700 hover:bg-stone-300" onClick={() => setMenuOpen(false)}>Books</Link>
//                 <Link href="#" className="block px-4 py-2 text-stone-700 hover:bg-stone-300" onClick={() => setMenuOpen(false)}>About</Link>
//                 <Link href="#" className="block px-4 py-2 text-stone-700 hover:bg-stone-300" onClick={() => setMenuOpen(false)}>Contact</Link>
//                 <button
//                   className="w-full text-left px-4 py-2 bg-stone-700 text-white rounded-b-lg hover:bg-stone-800 transition"
//                   onClick={() => setMenuOpen(false)}
//                 >
//                   Sign In
//                 </button>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </nav>

      // {/* Intro Section */}
      // <section className="px-8 md:px-16 lg:px-24 py-10 flex flex-col md:flex-row items-center gap-10">
      //   <div className="flex-1">
      //     <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">Welcome to BookShop.</h1>
      //     <p className="text-lg text-stone-600 leading-relaxed">
      //       Discover a world of stories, knowledge, and adventure. From timeless
      //       classics to the latest releases, BookShop brings you an amazing
      //       collection of books to inspire and entertain. Dive in and start your
      //       next reading journey today!
      //     </p>
      //     <button className="mt-6 px-6 py-3 bg-stone-700 text-white rounded-3xl hover:bg-stone-800 transition">
      //       Explore Books
      //     </button>
      //   </div>

      //   <div className="flex-1 flex justify-center">
      //     <img
      //       src="/images/flower1.webp"
      //       alt="BookShop"
      //       className="w-full max-w-sm rounded-2xl shadow-lg"
      //     />
      //   </div>
      // </section>
//     </div>
//   );
// }
