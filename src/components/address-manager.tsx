"use client";

import { useState } from "react";
import { useAddress } from "@/context/address-context";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Plus, MapPin, Trash2, CheckCircle2, Home, Briefcase, Map } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

export function AddressManager() {
  const { addresses, selectedAddressId, addAddress, removeAddress, selectAddress } = useAddress();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    alias: "",
    fullName: "",
    phone: "",
    city: "Gümüşhane",
    district: "",
    detail: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress(formData);
    setIsDialogOpen(false);
    setFormData({ alias: "", fullName: "", phone: "", city: "Gümüşhane", district: "", detail: "" });
  };

  const getAliasIcon = (alias: string) => {
    const lower = alias.toLowerCase();
    if (lower.includes("ev")) return <Home className="h-4 w-4" />;
    if (lower.includes("iş") || lower.includes("ofis")) return <Briefcase className="h-4 w-4" />;
    return <Map className="h-4 w-4" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-black text-slate-900 flex items-center gap-2 uppercase tracking-tighter">
          <MapPin className="h-5 w-5 text-primary" /> Teslimat Adresi
        </h3>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="rounded-xl border-primary text-primary hover:bg-primary hover:text-white transition-all font-bold">
              <Plus className="h-4 w-4 mr-2" /> Yeni Adres Ekle
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] rounded-[2rem]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black uppercase tracking-tighter">Yeni Adres Kaydet</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Adres Başlığı (Örn: Ev, İş)</Label>
                  <Input
                    required
                    className="rounded-xl"
                    placeholder="Evim"
                    value={formData.alias}
                    onChange={e => setFormData({...formData, alias: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Ad Soyad</Label>
                  <Input
                    required
                    className="rounded-xl"
                    placeholder="Alıcı Adı"
                    value={formData.fullName}
                    onChange={e => setFormData({...formData, fullName: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Telefon</Label>
                  <Input
                    required
                    className="rounded-xl"
                    placeholder="05XX XXX XX XX"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>İlçe</Label>
                  <Input
                    required
                    className="rounded-xl"
                    placeholder="Merkez"
                    value={formData.district}
                    onChange={e => setFormData({...formData, district: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Açık Adres</Label>
                <Textarea
                  required
                  className="rounded-xl min-h-[100px]"
                  placeholder="Mahalle, sokak, no, daire..."
                  value={formData.detail}
                  onChange={e => setFormData({...formData, detail: e.target.value})}
                />
              </div>
              <Button type="submit" className="w-full bg-primary h-12 rounded-xl text-lg font-bold shadow-lg shadow-primary/20">
                Adresi Kaydet
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {addresses.length === 0 ? (
        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center">
          <p className="text-slate-500 font-medium mb-4 italic">Henüz kayıtlı bir adresiniz bulunmuyor.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {addresses.map((address) => (
            <Card
              key={address.id}
              className={cn(
                "cursor-pointer transition-all duration-300 border-2 rounded-2xl overflow-hidden",
                selectedAddressId === address.id
                  ? "border-primary bg-primary/5 shadow-md"
                  : "border-slate-100 bg-white hover:border-slate-300 shadow-sm"
              )}
              onClick={() => selectAddress(address.id)}
            >
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "p-2 rounded-lg",
                      selectedAddressId === address.id ? "bg-primary text-white" : "bg-slate-100 text-slate-500"
                    )}>
                      {getAliasIcon(address.alias)}
                    </div>
                    <span className="font-black uppercase text-sm tracking-tight">{address.alias}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedAddressId === address.id && (
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-slate-400 hover:text-red-500 rounded-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeAddress(address.id);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900">{address.fullName}</p>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{address.detail}</p>
                  <p className="text-xs font-bold text-slate-700">{address.district} / {address.city}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
