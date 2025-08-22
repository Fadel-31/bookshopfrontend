"use client";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="mt-10"
      id="contact"
      style={{
        background: "linear-gradient(135deg, #000000 0%, #1a1d24 40%, #31343d 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-6">
        {/* Logo / Brand */}
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold text-white mb-2">BookShop</h2>
          <p className="text-gray-300 max-w-sm">
            Discover a world of stories, knowledge, and adventure. Timeless classics to latest releases.
          </p>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xl font-semibold text-white mb-2">Contact</h3>
          <div className="flex items-center gap-2 text-gray-300">
            <FaPhoneAlt className="text-gray-300" />
            <span>+961 70 123 456</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <FaEnvelope className="text-gray-300" />
            <span>info@bookshop.com</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <FaMapMarkerAlt className="text-gray-300" />
            <span>Beirut, Lebanon</span>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center text-gray-400 text-sm border-t border-gray-700 mt-6 pt-4">
        &copy; {new Date().getFullYear()} BookShop. All rights reserved.
      </div>
    </footer>
  );
}
