"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { CategoryBar } from "@/components/category-bar";
import { Navbar } from "@/components/navbar";
import { ProductCard } from "@/components/product-card";
import { AiHighlights } from "@/components/ai-highlights";
import { PRODUCTS, CAMPAIGNS } from "@/app/lib/mock-data";
import logoData from "@/app/lib/placeholder-images.json";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Truck, ShieldCheck, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {
  const [heroSearch, setHeroSearch] = useState("");
  const router = useRouter();
  const logo = logoData.placeholderImages.find(img => img.id === "site-logo");

  const newProducts = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      router.push(`/search?q=${encodeURIComponent(heroSearch.trim())}`);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <CategoryBar />

      <main className="flex-1">
        <section className="relative h-[650px] w-full overflow-hidden bg-slate-100">
          <Image
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1920&q=80"
            alt="Organik ürünler ve taze sebze sepeti"
            fill
            className="object-cover"
            priority
            data-ai-hint="organic produce"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/40 to-transparent" />
          <div className="container relative mx-auto flex h-full flex-col justify-center px-4">
            <Badge className="w-fit mb-4 bg-primary px-4 py-1 text-sm font-bold border-none">
              Doğal ve Güvenilir Seçim
            </Badge>
            <h1 className="max-w-xl text-5xl font-black md:text-7xl tracking-tighter text-slate-900 leading-[1.1]">
              Sofranız İçin <br /><span className="text-primary italic">En Doğalı</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-slate-700 font-medium">
              Organik gıda, doğal bakım ve ekolojik temizlik ürünlerinde temiz içerikli seçenekler kapınızda.
            </p>

            <form onSubmit={handleHeroSearch} className="mt-10 flex w-full max-w-md items-center gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-primary/10 border border-slate-100">
              <Input
                placeholder="Bal, zeytinyağı, granola ara..."
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                className="border-none bg-transparent focus-visible:ring-0 text-base h-12"
              />
              <Button type="submit" size="icon" className="h-12 w-12 rounded-xl bg-primary shrink-0 border-none">
                <Search className="h-5 w-5" />
              </Button>
            </form>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/category/kahvaltilik">
                <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white font-bold h-14 px-10 rounded-2xl border-none">
                  Ürünleri Keşfet
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white border-y border-slate-100">
          <div className="container mx-auto py-10 px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="flex items-center gap-5">
                <div className="bg-primary/10 p-4 rounded-2xl"><Truck className="text-primary h-7 w-7" /></div>
                <div>
                  <h4 className="font-bold text-lg">Taze Teslimat</h4>
                  <p className="text-sm text-muted-foreground">Özenli paketleme ve hızlı gönderim</p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="bg-primary/10 p-4 rounded-2xl"><ShieldCheck className="text-primary h-7 w-7" /></div>
                <div>
                  <h4 className="font-bold text-lg">Temiz İçerik</h4>
                  <p className="text-sm text-muted-foreground">Katkısız ve seçilmiş ürünler</p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="bg-primary/10 p-4 rounded-2xl"><ShoppingBag className="text-primary h-7 w-7" /></div>
                <div>
                  <h4 className="font-bold text-lg">Bilinçli Alışveriş</h4>
                  <p className="text-sm text-muted-foreground">Gıda, bakım ve ev için doğal seçenekler</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto py-16 px-4">
          <AiHighlights />
        </section>

        <section className="container mx-auto py-16 px-4">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 uppercase">Yeni Gelenler</h2>
              <div className="h-1.5 w-20 bg-primary mt-2 rounded-full" />
            </div>
            <Link href="/category/meyve-sebze" className="group flex items-center text-sm font-bold text-primary">
              Tümünü Gör <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:gap-8">
            {newProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <section className="bg-slate-50 py-24">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">
                Doğal <span className="text-primary">Kampanyalar</span>
              </h2>
              <p className="text-slate-500 font-medium mt-2 italic">
                Organik mutfak, doğal bakım ve ekolojik ev ürünlerinde seçili fırsatlar.
              </p>
            </div>

            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full relative px-12"
            >
              <CarouselContent className="-ml-4 md:-ml-8">
                {CAMPAIGNS.map((camp, index) => (
                  <CarouselItem key={index} className="pl-4 md:pl-8 md:basis-1/2">
                    <div className="group relative h-[450px] overflow-hidden rounded-[3rem] shadow-2xl border border-white">
                      <Image
                        src={camp.imageUrl}
                        alt={camp.title}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-110"
                        data-ai-hint={camp.imageHint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-12 left-12 right-12 text-white">
                        <Badge className="bg-primary mb-4 border-none uppercase font-black px-4 py-1">{camp.badge}</Badge>
                        <h3 className="text-4xl font-black tracking-tighter mb-2">{camp.title}</h3>
                        <p className="text-lg font-medium opacity-90 leading-relaxed mb-8">{camp.description}</p>
                        <Link href={camp.link}>
                          <Button className="bg-white text-slate-900 hover:bg-primary hover:text-white font-black px-12 h-14 rounded-2xl border-none transition-all shadow-xl">
                            {camp.buttonText}
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="h-14 w-14 rounded-2xl bg-white/90 backdrop-blur-sm border-none shadow-2xl text-primary hover:bg-primary hover:text-white left-0 transition-all" />
              <CarouselNext className="h-14 w-14 rounded-2xl bg-white/90 backdrop-blur-sm border-none shadow-2xl text-primary hover:bg-primary hover:text-white right-0 transition-all" />
            </Carousel>
          </div>
        </section>
      </main>

      <footer className="border-t bg-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-8 flex justify-center">
            {logo && (
              <Image
                src={logo.imageUrl}
                alt="Organik market logosu"
                width={438}
                height={163}
                className="h-[140px] w-auto object-contain"
                data-ai-hint={logo.imageHint}
              />
            )}
          </div>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
            © 2026 Gümüşköyden Organik Market - Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </div>
  );
}
