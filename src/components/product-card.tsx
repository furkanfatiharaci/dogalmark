"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/app/lib/mock-data";
import { useCart } from "@/context/cart-context";
import { useFavorites } from "@/context/favorites-context";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { toast } = useToast();

  const favorite = isFavorite(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast({
      title: "Sepete Eklendi",
      description: `${product.name} başarıyla sepetinize eklendi.`,
      duration: 2000,
    });
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product);
    toast({
      title: favorite ? "Favorilerden Çıkarıldı" : "Favorilere Eklendi",
      description: `${product.name} ${favorite ? "favorilerinizden silindi." : "favorilerinize eklendi."}`,
      duration: 2000,
    });
  };

  return (
    <Card className="group relative h-full overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 rounded-[1.5rem] bg-white">
      <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-slate-50">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge variant="default" className="bg-primary hover:bg-primary border-none text-[10px] font-black uppercase px-2 py-0.5">Yeni</Badge>
          )}
          {product.isBestSeller && (
            <Badge variant="secondary" className="bg-slate-900 text-white hover:bg-slate-800 border-none text-[10px] font-black uppercase px-2 py-0.5">Popüler</Badge>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "absolute right-3 top-3 h-9 w-9 rounded-full bg-white/80 backdrop-blur-sm transition-all duration-300 border border-slate-100 shadow-sm",
            favorite ? "text-red-500 opacity-100" : "text-slate-400 opacity-0 group-hover:opacity-100"
          )}
          onClick={handleToggleFavorite}
        >
          <Heart className={cn("h-5 w-5 transition-transform active:scale-125", favorite && "fill-current")} />
        </Button>
      </Link>
      <CardContent className="p-5">
        <Link href={`/product/${product.id}`}>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">
            {product.category.replaceAll("-", " ")}
          </p>
          <h3 className="font-bold text-slate-900 line-clamp-1 group-hover:text-primary transition-colors mb-2">
            {product.name}
          </h3>
          <p className="text-xl font-black text-primary tracking-tighter">
            {product.price.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
          </p>
        </Link>
      </CardContent>
      <CardFooter className="p-5 pt-0">
        <Button
          onClick={handleAddToCart}
          className="w-full h-11 rounded-xl bg-slate-50 hover:bg-primary hover:text-white text-slate-700 font-bold border-none transition-all active:scale-95 group/btn"
          size="sm"
          variant="secondary"
        >
          <Plus className="h-4 w-4 mr-2 group-hover/btn:rotate-90 transition-transform" /> Sepete Ekle
        </Button>
      </CardFooter>
    </Card>
  );
}
