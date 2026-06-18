"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingCart, User, Menu, ArrowRight, Heart } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { CATEGORIES, PRODUCTS, Product } from "@/app/lib/mock-data";
import logoData from "@/app/lib/placeholder-images.json";
import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";
import { useFavorites } from "@/context/favorites-context";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const router = useRouter();
  const { user } = useAuth();
  const { totalItems } = useCart();
  const { totalFavorites } = useFavorites();
  const searchRef = useRef<HTMLDivElement>(null);
  const logo = logoData.placeholderImages.find(img => img.id === "site-logo");

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (productId: string) => {
    router.push(`/product/${productId}`);
    setSearchQuery("");
    setShowSuggestions(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-md">
      <div className="container mx-auto flex h-24 items-center justify-between px-4 md:h-32">
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6 text-slate-700" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px] bg-white">
              <nav className="flex flex-col gap-6 py-8">
                <div className="mb-8 flex justify-center">
                  {logo && (
                    <Image
                      src={logo.imageUrl}
                      alt="UYGUN.cu Organik Market Logo"
                      width={612}
                      height={408}
                      className="h-32 w-auto object-contain"
                      data-ai-hint={logo.imageHint}
                    />
                  )}
                </div>
                <h2 className="text-xl font-black uppercase tracking-widest border-b pb-4 text-slate-900">Kategoriler</h2>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/category/${cat.id}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="text-base font-bold text-slate-700 hover:text-primary transition-colors py-2 uppercase tracking-tight"
                  >
                    {cat.name}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          <Link href="/" className="flex shrink-0 items-center" aria-label="UYGUN.cu Organik Market anasayfa">
            {logo && (
              <Image
                src={logo.imageUrl}
                alt="UYGUN.cu Organik Market Logo"
                width={612}
                height={408}
                className="h-20 w-auto object-contain transition-transform hover:scale-105 sm:h-24 md:h-28 lg:h-32"
                data-ai-hint={logo.imageHint}
                priority
              />
            )}
          </Link>
        </div>

        <div className="hidden flex-1 items-center justify-center px-8 lg:flex">
          <div ref={searchRef} className="relative w-full max-w-lg">
            <form onSubmit={handleSearch} className="relative z-10">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <Input
                type="search"
                placeholder="Organik bal, zeytinyağı, granola ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.length > 1 && setShowSuggestions(true)}
                className="w-full pl-12 h-12 rounded-2xl bg-slate-50 border-slate-100 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
              />
            </form>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50">
                <div className="p-2">
                  <p className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">Önerilen Ürünler</p>
                  <div className="space-y-1">
                    {suggestions.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => handleSuggestionClick(product.id)}
                        className="w-full flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors text-left group"
                      >
                        <div className="relative h-12 w-12 rounded-lg overflow-hidden shrink-0 bg-slate-100">
                          <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-slate-900 truncate group-hover:text-primary transition-colors">{product.name}</p>
                          <p className="text-[10px] text-slate-500 uppercase font-medium">{product.category.replaceAll("-", " ")}</p>
                        </div>
                        <div className="text-sm font-black text-primary">
                          {product.price.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => handleSearch()}
                  className="w-full p-4 bg-slate-50 border-t flex items-center justify-center gap-2 text-xs font-black text-slate-600 hover:bg-primary/5 hover:text-primary transition-all uppercase tracking-tighter"
                >
                  Tüm Sonuçları Gör <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-slate-700"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <Search className="h-6 w-6" />
          </Button>

          <div className="flex items-center">
            {user ? (
              <Link href="/profile">
                <Button variant="ghost" className="hidden md:flex items-center gap-2 font-bold text-slate-700 hover:text-primary hover:bg-primary/5 rounded-xl px-4 h-11">
                  <User className="h-5 w-5" />
                  <span className="uppercase text-[10px] font-black tracking-widest">{user.displayName?.split(' ')[0] || "HESABIM"}</span>
                </Button>
                <Button variant="ghost" size="icon" className="md:hidden text-slate-700">
                  <User className="h-6 w-6" />
                </Button>
              </Link>
            ) : (
              <Link href="/login">
                <Button variant="ghost" className="hidden md:flex items-center gap-2 font-bold text-slate-700 hover:text-primary hover:bg-primary/5 rounded-xl px-4 h-11">
                  <User className="h-5 w-5" />
                  <span className="uppercase text-[10px] font-black tracking-widest">GİRİŞ YAP</span>
                </Button>
                <Button variant="ghost" size="icon" className="md:hidden text-slate-700">
                  <User className="h-6 w-6" />
                </Button>
              </Link>
            )}
          </div>

          <Link href="/cart">
            <Button className="relative bg-slate-900 hover:bg-slate-800 text-white font-bold gap-2 px-6 h-11 rounded-xl shadow-lg shadow-slate-900/10 border-none transition-transform active:scale-95">
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden sm:inline uppercase text-[10px] font-black tracking-widest">SEPETİM</span>
              {totalItems > 0 && (
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-black text-white border-2 border-white animate-in zoom-in">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>

          <Link href="/favorites">
            <Button variant="ghost" className="relative h-11 rounded-xl bg-slate-50 hover:bg-red-50 hover:text-red-500 text-slate-700 transition-colors gap-2 px-4 shadow-sm border border-slate-100">
              <Heart className={cn("h-5 w-5 transition-colors", totalFavorites > 0 && "fill-red-500 text-red-500")} />
              <span className="hidden sm:inline uppercase text-[10px] font-black tracking-widest">FAVORİLERİM</span>
              {totalFavorites > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-black text-white border-2 border-white animate-in zoom-in">
                  {totalFavorites}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>

      {isSearchOpen && (
        <div className="border-t p-4 lg:hidden bg-white relative">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <Input
              type="search"
              placeholder="Ürün ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 h-12 bg-slate-50 border-none rounded-xl"
              autoFocus
            />
          </form>
        </div>
      )}
    </header>
  );
}
