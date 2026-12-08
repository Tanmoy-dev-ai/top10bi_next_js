import "@/app/globals.css";
import { CartProvider } from "@/app/(website)/Context/CardContext";
import { WishlistProvider } from "@/app/(website)/Context/WishlistContext";
import Navbar from "@/app/(website)/components/Navbar";
import Footer from "./components/Footer";

// The shared client providers restore cart and wishlist state from localStorage.
// Opt this route group out of Cache Components' instant-navigation validation
// until that state is moved behind a Suspense boundary.
export const instant = false;

export const metadata = {
  title: "Exclusive",
  description: "Online Shopping Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <WishlistProvider>
            <Navbar />
            {children}
            <Footer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
