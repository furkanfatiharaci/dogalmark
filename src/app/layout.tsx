import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/context/auth-context";
import { CartProvider } from "@/context/cart-context";
import { AddressProvider } from "@/context/address-context";
import { FavoritesProvider } from "@/context/favorites-context";

export const metadata: Metadata = {
  title: 'UYGUN.cu Organik Market | Doğal & Ekolojik Ürünler',
  description: 'Organik gıda, doğal kişisel bakım ve ekolojik temizlik ürünlerinde temiz içerikli alışveriş.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary/20">
        <AuthProvider>
          <CartProvider>
            <AddressProvider>
              <FavoritesProvider>
                {children}
                <Toaster />
              </FavoritesProvider>
            </AddressProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
