import type { Metadata } from "next";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/600.css";
import "@fontsource/hind-siliguri/700.css";
import "@fontsource/noto-serif-bengali/600.css";
import "@fontsource/noto-serif-bengali/800.css";
import "./globals.css";
import { CartProvider } from "@/context/cart";
import { Header, Footer, CartDrawer, MobileNav, Toast } from "@/components/chrome";

export const metadata: Metadata = {
  title: "নন্দ ফুড — আপনার পুষ্টির সঙ্গী | প্রিমিয়াম বাদাম, কম্বো প্যাক ও হেলথ ফুড",
  description: "কুমিল্লা থেকে সারা বাংলাদেশে হোম ডেলিভারি — প্রিমিয়াম বাদাম, বীজ, শুকনো ফল, খেজুর, মধু ও বিখ্যাত কম্বো প্যাক। ক্যাশ অন ডেলিভারি।",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body className="font-sans antialiased pb-16 lg:pb-0">
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <MobileNav />
          <Toast />
        </CartProvider>
      </body>
    </html>
  );
}
