import type { Metadata } from "next";
import "./globals.css";
import { SiteConfigProvider } from "@/context/SiteConfigContext";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import ProductDetailModal from "@/components/ProductDetailModal";

export const metadata: Metadata = {
  title: "Rehman Global Trading LLC | Amazon FBA Wholesale",
  description: "Rehman Global Trading LLC — Amazon FBA Wholesale business sourcing products from brands and distributors for retail on Amazon.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen m-0 p-0 overflow-x-hidden bg-[#dedad3] text-neutral-900 selection:bg-neutral-900 selection:text-white">
        <SiteConfigProvider>
          <CartProvider>
            {children}
            <CartDrawer />
            <ProductDetailModal />
          </CartProvider>
        </SiteConfigProvider>
      </body>
    </html>
  );
}
