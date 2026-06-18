"use client";

import { useAuth } from "@/context/auth-context";
import { useFavorites } from "@/context/favorites-context";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { User, Package, Heart, Settings, LogOut, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";

export default function ProfilePage() {
  const { user, loading, logout } = useAuth();
  const { favorites } = useFavorites();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) return <div className="flex h-screen items-center justify-center font-black uppercase tracking-widest animate-pulse">Yükleniyor...</div>;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="container mx-auto px-4 py-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-4">
            <Card className="border-none shadow-sm overflow-hidden rounded-[2rem] bg-white">
              <CardHeader className="bg-primary/5 pb-6 pt-8">
                <div className="flex flex-col items-center">
                  <div className="h-24 w-24 rounded-full bg-white shadow-lg flex items-center justify-center mb-4 border-4 border-primary/10">
                    <User className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-black uppercase tracking-tighter">{user.displayName || "Müşterimiz"}</CardTitle>
                  <p className="text-xs text-slate-400 font-medium">{user.email}</p>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <nav className="flex flex-col">
                  <Button variant="ghost" className="justify-start gap-3 h-14 rounded-none px-8 hover:bg-slate-50 font-bold border-b border-slate-50">
                    <Package className="h-5 w-5 text-slate-400" /> Siparişlerim
                  </Button>
                  <Link href="/favorites">
                    <Button variant="ghost" className="w-full justify-start gap-3 h-14 rounded-none px-8 hover:bg-slate-50 font-bold border-b border-slate-50">
                      <Heart className="h-5 w-5 text-red-400" /> Favorilerim
                    </Button>
                  </Link>
                  <Button variant="ghost" className="justify-start gap-3 h-14 rounded-none px-8 hover:bg-slate-50 font-bold border-b border-slate-50">
                    <Settings className="h-5 w-5 text-slate-400" /> Hesap Ayarları
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start gap-3 h-14 rounded-none px-8 hover:bg-red-50 text-red-600 hover:text-red-700 font-bold"
                    onClick={async () => {
                      await logout();
                      router.push("/");
                    }}
                  >
                    <LogOut className="h-5 w-5" /> Çıkış Yap
                  </Button>
                </nav>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3 space-y-8">
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Hesap <span className="text-primary">Özeti</span></h2>

            <div className="grid grid-cols-1 gap-8">
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-500" /> Favori Ürünlerim
                  </h3>
                  {favorites.length > 0 && (
                    <Link href="/favorites" className="text-xs font-black text-primary flex items-center gap-1 hover:underline uppercase">
                      Tümünü Gör <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>

                {favorites.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorites.slice(0, 3).map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <Card className="border-none shadow-sm rounded-[2rem] bg-white p-12 text-center border-2 border-dashed border-slate-100">
                    <Heart className="h-10 w-10 text-slate-200 mx-auto mb-4" />
                    <p className="text-slate-500 font-bold italic">Henüz favori listeniz boş.</p>
                  </Card>
                )}
              </section>

              <section>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                    <Package className="h-5 w-5 text-primary" /> Son Siparişler
                  </h3>
                </div>
                <Card className="border-none shadow-sm rounded-[2rem] bg-white p-12 text-center">
                  <Package className="h-10 w-10 text-slate-200 mx-auto mb-4" />
                  <p className="text-slate-500 font-bold italic">Henüz bir siparişiniz bulunmuyor.</p>
                  <Link href="/">
                    <Button className="mt-6 rounded-xl font-bold bg-primary px-8">Alışverişe Başla</Button>
                  </Link>
                </Card>
              </section>
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t bg-white py-10 mt-auto">
        <div className="container mx-auto px-4 text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          © 2024 UYGUN.cu Organik Market - Tüm hakları saklıdır.
        </div>
      </footer>
    </div>
  );
}
