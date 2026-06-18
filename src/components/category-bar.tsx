"use client";

import Link from "next/link";
import { CATEGORIES } from "@/app/lib/mock-data";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { 
  Apple, Baby, Coffee, Cookie, Droplets, Grape, Leaf,
  Milk, Sparkles, Wheat
} from "lucide-react";

const iconMap: Record<string, any> = {
  Apple, Baby, Coffee, Cookie, Droplets, Grape, Leaf,
  Milk, Sparkles, Wheat
};

export function CategoryBar() {
  return (
    <div className="w-full border-b bg-slate-50/50 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex w-max space-x-10 py-3">
            {CATEGORIES.map((category) => {
              const Icon = iconMap[category.icon] || Sparkles;
              return (
                <Link
                  key={category.id}
                  href={`/category/${category.id}`}
                  className="group flex flex-col items-center gap-1.5 text-slate-500 hover:text-primary transition-all duration-300"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-slate-100 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold tracking-tight">{category.name}</span>
                </Link>
              );
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </div>
  );
}
