"use client";

import { useSearchParams } from "next/navigation";
import { PRODUCTS } from "@/app/lib/mock-data";
import { ProductCard } from "@/components/product-card";
import { Navbar } from "@/components/navbar";
import { CategoryBar } from "@/components/category-bar";
import { Search, FilterX } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Suspense } from "react";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const filteredProducts = PRODUCTS.filter((product) => {
    const searchTerms = query.toLowerCase().split(" ").filter(Boolean);
    const productName = product.name.toLowerCase();
    const productDesc = product.description.toLowerCase();
    const productCat = product.category.toLowerCase();

    return searchTerms.every(term =>
      productName.includes(term) ||
      productDesc.includes(term) ||
      productCat.includes(term)
    );
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">
            Arama <span className="text-primary">Sonuçları</span>
          </h1>
          <p className="text-slate-500 font-medium mt-2">
            "{query}" araması için <span className="font-black text-slate-900">{filteredProducts.length}</span> sonuç bulundu.
          </p>
        </div>
        {filteredProducts.length > 0 && (
          <Link href="/">
            <Button variant="outline" className="rounded-xl border-slate-200">
              <FilterX className="h-4 w-4 mr-2" /> Aramayı Temizle
            </Button>
          </Link>
        )}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-[2.5rem] p-16 text-center shadow-xl border border-slate-50 max-w-2xl mx-auto">
          <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="h-12 w-12 text-slate-300" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Sonuç Bulunamadı</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Aradığınız kritere uygun ürün bulamadık. Farklı bir kelime deneyebilir veya popüler organik kategorilere göz atabilirsiniz.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/category/kahvaltilik">
              <Button variant="outline" className="rounded-xl font-bold">Kahvaltılık</Button>
            </Link>
            <Link href="/category/bakliyat-tahil">
              <Button variant="outline" className="rounded-xl font-bold">Bakliyat & Tahıl</Button>
            </Link>
            <Link href="/category/ekolojik-temizlik">
              <Button variant="outline" className="rounded-xl font-bold">Ekolojik Temizlik</Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <CategoryBar />
      <main className="flex-1">
        <Suspense fallback={<div className="container mx-auto px-4 py-20 text-center font-bold">Arama sonuçları yükleniyor...</div>}>
          <SearchResults />
        </Suspense>
      </main>
      <footer className="border-t bg-white py-10 mt-20">
        <div className="container mx-auto px-4 text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          © 2024 UYGUN.cu Organik Market - Tüm hakları saklıdır.
        </div>
      </footer>
    </div>
  );
}
