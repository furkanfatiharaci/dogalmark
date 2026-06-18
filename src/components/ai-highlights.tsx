"use client";

import { useEffect, useState } from "react";
import { productHighlights, type ProductHighlightItem } from "@/ai/flows/product-highlights-flow";
import { PRODUCTS } from "@/app/lib/mock-data";
import { ProductCard } from "./product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles, RefreshCcw, AlertCircle } from "lucide-react";

export function AiHighlights() {
  const [highlights, setHighlights] = useState<ProductHighlightItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadHighlights() {
      const cached = localStorage.getItem("uyguncu_ai_highlights");
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          if (isMounted) {
            setHighlights(parsed);
            setLoading(false);
          }
          return;
        } catch (e) {
          console.error("Cache parse error", e);
        }
      }

      try {
        const catalog = PRODUCTS.map(p => ({
          id: p.id,
          name: p.name,
          category: p.category,
          description: p.description
        }));

        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Zaman aşımı")), 3500)
        );

        const result = (await Promise.race([
          productHighlights({
            productCatalog: catalog,
            userInterests: ["organik kahvaltılık", "bakliyat", "zeytinyağı", "ekolojik temizlik"]
          }),
          timeoutPromise
        ])) as any;

        if (isMounted) {
          if (result && result.highlights && result.highlights.length > 0) {
            setHighlights(result.highlights);
            localStorage.setItem("uyguncu_ai_highlights", JSON.stringify(result.highlights));
            setIsFallback(false);
          } else {
            generateFallbackHighlights();
          }
        }
      } catch (error) {
        console.error("AI Highlights failed or timed out", error);
        if (isMounted) generateFallbackHighlights();
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    function generateFallbackHighlights() {
      const featured = PRODUCTS.filter(p => p.isFeatured || p.isBestSeller || p.isNew).slice(0, 4);
      const fallbackItems: ProductHighlightItem[] = featured.map(p => ({
        productId: p.id,
        productName: p.name,
        type: p.isBestSeller ? 'En Çok Satan' : p.isNew ? 'Yeni Ürün' : 'Öne Çıkan',
        description: "Temiz içerik, güvenilir tedarik ve günlük kullanıma uygun doğal seçeneklerden biri."
      }));
      setHighlights(fallbackItems);
      setIsFallback(true);
    }

    loadHighlights();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary animate-pulse" />
            <h2 className="text-3xl font-black tracking-tighter text-slate-900 uppercase">Size Özel Seçtiklerimiz</h2>
          </div>
          <Skeleton className="h-4 w-64 rounded-full mt-2" />
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="space-y-4">
              <div className="h-28 w-full rounded-[2rem] bg-slate-100 animate-pulse" />
              <div className="aspect-square w-full rounded-[2rem] bg-slate-50 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (highlights.length === 0) {
    return (
      <div className="py-10 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
        <AlertCircle className="h-10 w-10 text-slate-300 mx-auto mb-4" />
        <p className="text-slate-500 font-bold">Öneriler hazırlanıyor, lütfen sayfayı yenileyin.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary animate-pulse" />
            <h2 className="text-3xl font-black tracking-tighter text-slate-900 uppercase">Size Özel Seçtiklerimiz</h2>
          </div>
          {isFallback && (
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-full">
              <RefreshCcw className="h-3 w-3" /> Popüler Ürünler
            </span>
          )}
        </div>
        <p className="text-slate-500 font-medium italic">
          {isFallback
            ? "Şu an en çok tercih edilen doğal ürünleri listeliyoruz."
            : "Alışveriş alışkanlıklarınıza göre organik ve doğal seçenekleri öne çıkardık."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => {
          const product = PRODUCTS.find((p) => p.id === item.productId);
          if (!product) return null;
          return (
            <div key={item.productId} className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="rounded-[2rem] bg-white p-5 border border-slate-100 shadow-sm relative overflow-hidden group min-h-[120px] flex flex-col justify-center">
                <div className="absolute top-0 right-0 p-2 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Sparkles className="h-12 w-12 text-primary" />
                </div>
                <span className="inline-block w-fit px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-primary/10 text-primary mb-2">
                  {item.type}
                </span>
                <p className="text-xs font-bold text-slate-600 italic leading-relaxed line-clamp-3">
                  &ldquo;{item.description}&rdquo;
                </p>
              </div>
              <ProductCard product={product} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
