import { Navbar } from "@/components/navbar";
import { CategoryBar } from "@/components/category-bar";
import { PRODUCTS, CATEGORIES } from "@/app/lib/mock-data";
import { CategoryClientPage } from "@/components/category-client-page";
import { notFound } from "next/navigation";

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = CATEGORIES.find((c) => c.id === id);

  if (!category) {
    notFound();
  }

  const categoryProducts = PRODUCTS.filter((p) => p.category === id);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <CategoryBar />
      <main className="flex-1">
        <CategoryClientPage category={category} initialProducts={categoryProducts} />
      </main>
      <footer className="border-t bg-slate-50 py-12 mt-20">
        <div className="container mx-auto px-4 text-center text-xs text-slate-400">
          © 2024 UYGUN.cu Organik Market - Tüm hakları saklıdır.
        </div>
      </footer>
    </div>
  );
}
