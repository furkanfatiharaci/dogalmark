"use client";

import { useParams, useRouter } from "next/navigation";
import { PRODUCTS, Product } from "@/app/lib/mock-data";
import { Navbar } from "@/components/navbar";
import { CategoryBar } from "@/components/category-bar";
import { useCart } from "@/context/cart-context";
import { useFavorites } from "@/context/favorites-context";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ShoppingCart,
  ArrowLeft,
  Truck,
  ShieldCheck,
  RefreshCcw,
  Heart,
  Star,
  Info
} from "lucide-react";
import Image from "next/image";
import { ProductCard } from "@/components/product-card";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { toast } = useToast();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const foundProduct = PRODUCTS.find((p) => p.id === params.id);
    if (foundProduct) {
      setProduct(foundProduct);
    }
  }, [params.id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="text-center">
            <h2 className="text-2xl font-black mb-4 uppercase">Ürün Bulunamadı</h2>
            <Button onClick={() => router.push("/")}>Anasayfaya Dön</Button>
          </div>
        </main>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const favorite = isFavorite(product.id);

  const handleAddToCart = () => {
    addItem(product);
    toast({
      title: "Sepete Eklendi",
      description: `${product.name} başarıyla sepetinize eklendi.`,
    });
  };

  const handleToggleFavorite = () => {
    toggleFavorite(product);
    toast({
      title: favorite ? "Favorilerden Çıkarıldı" : "Favorilere Eklendi",
      description: `${product.name} ${favorite ? "favorilerinizden silindi." : "favorilerinize eklendi."}`,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <CategoryBar />

      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <button
          onClick={() => router.back()}
          className="mb-8 flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-bold uppercase text-xs tracking-widest"
        >
          <ArrowLeft className="h-4 w-4" /> Geri Dön
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-white shadow-2xl shadow-slate-200/50 border border-slate-100">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                {product.isNew && <Badge className="bg-primary text-white font-black px-4 py-1 uppercase tracking-tighter">Yeni Ürün</Badge>}
                {product.isBestSeller && <Badge className="bg-slate-900 text-white font-black px-4 py-1 uppercase tracking-tighter">Çok Satan</Badge>}
              </div>
            </div>
          </div>

          <div className="flex flex-col h-full">
            <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-sm border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 pointer-events-none" />

              <div className="mb-6">
                <p className="text-primary font-black uppercase tracking-[0.2em] text-xs mb-2">{product.category.replaceAll('-', ' ')}</p>
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-4 leading-tight">
                  {product.name}
                </h1>
                <div className="flex items-center gap-4 text-sm font-bold text-slate-400">
                  <div className="flex items-center text-yellow-400">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="h-4 w-4 fill-current" />)}
                  </div>
                  <span>(12 Değerlendirme)</span>
                </div>
              </div>

              <div className="mb-10">
                <p className="text-4xl font-black text-primary tracking-tighter">
                  {product.price.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
                </p>
                <p className="text-slate-500 font-medium mt-1">KDV dahil. Özenli paketleme ile gönderilir.</p>
              </div>

              <div className="space-y-6 mb-10">
                <p className="text-slate-600 leading-relaxed text-lg font-medium italic">
                  "{product.description}"
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  className="h-16 rounded-2xl bg-primary hover:bg-primary/90 text-white text-lg font-black shadow-xl shadow-primary/20 gap-3"
                >
                  <ShoppingCart className="h-6 w-6" /> SEPETE EKLE
                </Button>
                <Button
                  onClick={handleToggleFavorite}
                  variant="outline"
                  size="lg"
                  className={cn(
                    "h-16 w-full rounded-2xl border-slate-200 transition-all font-bold group",
                    favorite ? "bg-red-50 text-red-500 border-red-100" : "hover:bg-slate-50"
                  )}
                >
                  <Heart className={cn("h-5 w-5 mr-2 transition-transform group-active:scale-125", favorite && "fill-current")} />
                  {favorite ? "FAVORİDEN ÇIKAR" : "FAVORİYE EKLE"}
                </Button>
              </div>

              <Separator className="my-8" />

              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="bg-primary/5 p-3 rounded-xl"><Truck className="h-5 w-5 text-primary" /></div>
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-tighter">Hızlı Gönderim</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="bg-primary/5 p-3 rounded-xl"><ShieldCheck className="h-5 w-5 text-primary" /></div>
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-tighter">Temiz İçerik</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="bg-primary/5 p-3 rounded-xl"><RefreshCcw className="h-5 w-5 text-primary" /></div>
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-tighter">Kolay İade</span>
                </div>
              </div>
            </div>

            <Card className="mt-8 border-none shadow-sm rounded-[2.5rem] overflow-hidden bg-white">
              <CardContent className="p-8">
                <h3 className="text-xl font-black mb-6 uppercase tracking-tighter flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" /> Ürün Detayları
                </h3>
                <div className="space-y-4 text-sm text-slate-600 font-medium">
                  <div className="flex justify-between border-b pb-2">
                    <span>İçerik</span>
                    <span className="font-bold text-slate-900">Seçilmiş doğal ürün</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span>Saklama</span>
                    <span className="font-bold text-slate-900">Serin ve kuru yerde saklayın</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span>Teslimat</span>
                    <span className="font-bold text-primary">Özenli paketleme</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-24">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">İlginizi <span className="text-primary">Çekebilir</span></h2>
              <div className="h-1.5 w-24 bg-primary mx-auto mt-4 rounded-full" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t bg-white py-12 mt-24">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            © 2024 UYGUN.cu Organik Market - Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </div>
  );
}
