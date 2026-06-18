"use client";

import { useCart } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";
import { useAddress } from "@/context/address-context";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag, Lock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { AddressManager } from "@/components/address-manager";
import { useToast } from "@/hooks/use-toast";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart();
  const { user } = useAuth();
  const { selectedAddressId } = useAddress();
  const { toast } = useToast();

  const handleCheckout = () => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Giriş Yapmalısınız",
        description: "Ödemeye geçmek için lütfen giriş yapın.",
      });
      return;
    }
    if (!selectedAddressId) {
      toast({
        variant: "destructive",
        title: "Adres Seçimi Gerekli",
        description: "Lütfen teslimat için bir adres seçin veya ekleyin.",
      });
      return;
    }
    toast({
      title: "Ödeme Sayfasına Yönlendiriliyorsunuz",
      description: "Güvenli ödeme altyapısı yükleniyor...",
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center p-4">
          <div className="bg-white p-12 rounded-[2.5rem] shadow-xl text-center max-w-md w-full">
            <div className="bg-primary/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tighter">Sepetiniz Boş</h2>
            <p className="text-slate-500 mb-8 font-medium">Sepetinizde henüz ürün bulunmuyor. Organik ve doğal ürünleri keşfederek alışverişe başlayabilirsiniz.</p>
            <Link href="/">
              <Button size="lg" className="w-full bg-primary h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20">
                Alışverişe Başla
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
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-white shadow-sm">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Sipariş <span className="text-primary">Bilgileri</span></h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              {user ? (
                <AddressManager />
              ) : (
                <div className="text-center py-6">
                  <div className="bg-slate-50 p-4 rounded-2xl mb-4 inline-block">
                    <Lock className="h-10 w-10 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Giriş Yapmanız Gerekiyor</h3>
                  <p className="text-slate-500 mb-6">Adres bilgilerinizi girmek ve siparişinizi tamamlamak için giriş yapmalısınız.</p>
                  <Link href="/login">
                    <Button variant="default" className="bg-primary font-bold px-8 rounded-xl h-12">
                      Giriş Yap veya Kayıt Ol
                    </Button>
                  </Link>
                </div>
              )}
            </section>

            <section className="space-y-4">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-2 uppercase tracking-tighter">
                <ShoppingBag className="h-5 w-5 text-primary" /> Sepetteki Ürünler ({totalItems})
              </h3>
              <div className="space-y-4">
                {items.map((item) => (
                  <Card key={item.id} className="border-none shadow-sm overflow-hidden rounded-3xl bg-white">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row gap-6">
                        <div className="relative h-24 w-24 sm:h-32 sm:w-32 rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                          <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                          <div className="flex justify-between items-start gap-4">
                            <div>
                              <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">{item.category.replaceAll("-", " ")}</p>
                              <h3 className="text-lg font-bold text-slate-900 mb-1">{item.name}</h3>
                              <p className="text-xs text-slate-500 line-clamp-1 italic">{item.description}</p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 className="h-5 w-5" />
                            </Button>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                            <div className="flex items-center bg-slate-50 rounded-xl p-1 border border-slate-100">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 rounded-lg hover:bg-white"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-10 text-center font-black text-sm">{item.quantity}</span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 rounded-lg hover:bg-white"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            <div className="text-xl font-black text-primary">
                              {(item.price * item.quantity).toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <Card className="border-none shadow-2xl rounded-[2.5rem] bg-white sticky top-28 overflow-hidden">
              <div className="bg-slate-900 text-white p-8">
                <h2 className="text-2xl font-black uppercase tracking-tighter">Sipariş Özeti</h2>
                <p className="text-slate-400 text-xs mt-1 font-medium">Adres ve ödeme onayı için kontrol edin.</p>
              </div>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between text-slate-600 font-bold text-sm">
                    <span>Ara Toplam ({totalItems} Ürün)</span>
                    <span>{totalPrice.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 font-bold text-sm">
                    <span>Kargo Ücreti</span>
                    <span className="text-green-600 font-black">ÜCRETSİZ</span>
                  </div>
                  {selectedAddressId && (
                    <div className="bg-primary/5 p-4 rounded-2xl flex items-start gap-3 border border-primary/10">
                      <MapPin className="h-4 w-4 text-primary mt-0.5" />
                      <div>
                        <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-0.5">Teslimat Adresi Seçildi</p>
                        <p className="text-xs text-slate-700 font-medium line-clamp-1">Siparişiniz kayıtlı adresinize gönderilecek.</p>
                      </div>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between items-end pt-2">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ödenecek Tutar</p>
                      <p className="text-3xl font-black text-slate-900">
                        {totalPrice.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 space-y-4">
                  <Button
                    onClick={handleCheckout}
                    disabled={!user || !selectedAddressId}
                    className="w-full bg-primary h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95 disabled:grayscale disabled:opacity-50"
                  >
                    {!user ? "Giriş Yapın" : !selectedAddressId ? "Adres Seçin" : "Ödemeye Geç"}
                  </Button>

                  {!user && (
                    <p className="text-center text-[10px] text-red-500 font-black uppercase tracking-tighter">
                      * Ödeme yapmak için giriş yapmanız gerekmektedir.
                    </p>
                  )}
                  {user && !selectedAddressId && (
                    <p className="text-center text-[10px] text-primary font-black uppercase tracking-tighter animate-pulse">
                      * Lütfen bir teslimat adresi belirleyin.
                    </p>
                  )}

                  <div className="bg-slate-50 p-4 rounded-2xl">
                    <p className="text-center text-[10px] text-slate-500 font-bold italic leading-relaxed">
                      "Doğal ürünleriniz özenle paketlenir ve tazeliğini koruyacak şekilde hazırlanır."
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <footer className="border-t bg-white py-10 mt-20">
        <div className="container mx-auto px-4 text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          © 2024 UYGUN.cu Organik Market - Tüm hakları saklıdır.
        </div>
      </footer>
    </div>
  );
}
