import "./globals.css";
import { CartProvider } from "../context/CartContext";
import Navbar from "../components/Navbar"
export const metadata = {
  title: "Book Shop",
  description: "Buy your favorite books",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
