"use client";

import { useState, useMemo } from "react";
import { Product } from "@/app/lib/mock-data";
import { ProductCard } from "./product-card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Search, FilterX, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

interface CategoryClientPageProps {
  category: { id: string; name: string };
  initialProducts: Product[];
}

export function CategoryClientPage({ category, initialProducts }: CategoryClientPageProps) {
  const maxProductPrice = Math.max(100, ...initialProducts.map((p) => p.price));
  const sliderMax = Math.ceil(maxProductPrice / 100) * 100;
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, sliderMax]);

  const featuredProducts = useMemo(() => {
    return initialProducts.filter(p => p.isFeatured || p.isNew).slice(0, 3);
  }, [initialProducts]);

  const filteredProducts = useMemo(() => {
    return initialProducts
      .filter((p) => {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query);
        const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
        return matchesSearch && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "best-seller") {
          if (a.isBestSeller && !b.isBestSeller) return -1;
          if (!a.isBestSeller && b.isBestSeller) return 1;
          return 0;
        }
        if (sortBy === "newest") {
          if (a.isNew && !b.isNew) return -1;
          if (!a.isNew && b.isNew) return 1;
          return 0;
        }
        return 0;
      });
  }, [initialProducts, searchQuery, sortBy, priceRange]);

  const resetFilters = () => {
    setSearchQuery("");
    setSortBy("featured");
    setPriceRange([0, sliderMax]);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{category.name}</h1>
        <p className="mt-2 text-slate-500">
          Seçilmiş {category.name.toLowerCase()} ürünleri, temiz içerik ve güvenilir tedarik anlayışıyla burada.
        </p>
      </div>

      {featuredProducts.length > 0 && (
        <section className="mb-16">
          <div className="mb-6 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">Öne Çıkan {category.name} Ürünleri</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <div className="sticky top-24 z-30 mb-8 rounded-2xl border bg-white/80 p-6 shadow-sm backdrop-blur-md">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-5 items-end">
          <div className="md:col-span-2">
            <Label className="mb-2 block font-bold">Ürün Ara</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Marka, içerik veya ürün adı ara..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div>
            <Label className="mb-2 block font-bold">Sıralama</Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sıralama seç" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Önerilen</SelectItem>
                <SelectItem value="price-asc">Fiyat: Düşükten Yükseğe</SelectItem>
                <SelectItem value="price-desc">Fiyat: Yüksekten Düşüğe</SelectItem>
                <SelectItem value="best-seller">En Çok Satanlar</SelectItem>
                <SelectItem value="newest">En Yeniler</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4 px-2">
            <div className="flex justify-between">
              <Label className="font-bold">Fiyat Aralığı</Label>
              <span className="text-xs font-medium text-primary">{priceRange[1]} TL</span>
            </div>
            <Slider
              value={[priceRange[1]]}
              max={sliderMax}
              step={25}
              onValueChange={(val) => setPriceRange([0, val[0]])}
            />
          </div>

          <Button variant="outline" className="gap-2" onClick={resetFilters}>
            <FilterX className="h-4 w-4" /> Temizle
          </Button>
        </div>
      </div>

      <div>
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            <span className="font-bold text-slate-900">{filteredProducts.length}</span> ürün listeleniyor
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 rounded-full bg-slate-100 p-6">
              <Search className="h-10 w-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold">Sonuç Bulunamadı</h3>
            <p className="mt-2 text-slate-500">Arama kriterlerinizi değiştirerek tekrar deneyebilirsiniz.</p>
            <Button variant="link" onClick={resetFilters} className="mt-4 text-primary">Filtreleri Sıfırla</Button>
          </div>
        )}
      </div>
    </div>
  );
}
