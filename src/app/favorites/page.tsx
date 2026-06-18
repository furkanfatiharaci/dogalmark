"use client";

import { useFavorites } from "@/context/favorites-context";
import { Navbar } from "@/components/navbar";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Heart, ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function FavoritesPage() {
  const { favorites, totalFavorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center p-4">
          <div className="bg-white p-12 rounded-[2.5rem] shadow-xl text-center max-w-md w-full border border-slate-50">
            <div className="bg-red-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="h-12 w-12 text-red-500" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tighter">Favorileriniz Boş</h2>
            <p className="text-slate-500 mb-8 font-medium">Henüz favorilerinize ürün eklemediniz. Beğendiğiniz doğal ürünleri buraya kaydedebilirsiniz.</p>
            <Link href="/">
              <Button size="lg" className="w-full bg-primary h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20">
                Ürünleri Keşfet
              </Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="container mx-auto px-4 py-12 flex-1">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-white shadow-sm">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Favori <span className="text-red-500">Ürünlerim</span></h1>
              <p className="text-slate-500 font-bold mt-1 uppercase text-[10px] tracking-widest">{totalFavorites} ürün kaydedildi</p>
            </div>
          </div>
          <Link href="/cart">
            <Button variant="outline" className="rounded-xl border-slate-200 gap-2 font-bold h-12 px-6">
              <ShoppingBag className="h-5 w-5" /> Sepetime Git
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {favorites.map((product) => (
            <div key={product.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </main>
      <footer className="border-t bg-white py-10 mt-20">
        <div className="container mx-auto px-4 text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          © 2026 Gümüşköyden Organik Market - Tüm hakları saklıdır.
        </div>
      </footer>
    </div>
  );
}
