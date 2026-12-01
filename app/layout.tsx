import type { Metadata } from "next";
import "./globals.css";
import { SiteConfigProvider } from "@/context/SiteConfigContext";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import ProductDetailModal from "@/components/ProductDetailModal";

export const metadata: Metadata = {
  title: "Rehman Global Trading LLC | Wholesale Trade, E-Commerce & Product Sourcing",
  description: "Rehman Global Trading LLC engages in wholesale trade, product sourcing, e-commerce, retail sales, private label branding, distribution, import, export, and general trading of consumer goods and other lawful products.",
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
