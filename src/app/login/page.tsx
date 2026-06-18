"use client";

import { useState } from "react";
import { auth } from "@/lib/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Home, AlertCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import logoData from "@/app/lib/placeholder-images.json";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();
  const { toast } = useToast();
  const logo = logoData.placeholderImages.find(img => img.id === "site-logo");

  const getErrorMessage = (error: any) => {
    switch (error.code) {
      case 'auth/email-already-in-use':
        return 'Bu e-posta adresi zaten kullanımda.';
      case 'auth/invalid-email':
        return 'Geçersiz bir e-posta adresi girdiniz.';
      case 'auth/weak-password':
        return 'Şifre çok zayıf. En az 6 karakter olmalıdır.';
      case 'auth/user-not-found':
        return 'Kullanıcı bulunamadı.';
      case 'auth/wrong-password':
        return 'Hatalı şifre girdiniz.';
      default:
        return 'Bir hata oluştu: ' + (error.message || 'Lütfen tekrar deneyin.');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: "Başarılı", description: "Giriş yapıldı!" });
      router.push("/profile");
    } catch (error: any) {
      setErrorMessage(getErrorMessage(error));
      toast({
        variant: "destructive",
        title: "Giriş Başarısız",
        description: getErrorMessage(error)
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setErrorMessage("Şifre en az 6 karakter olmalıdır.");
      return;
    }
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      toast({ title: "Başarılı", description: "Hesabınız oluşturuldu!" });
      router.push("/profile");
    } catch (error: any) {
      setErrorMessage(getErrorMessage(error));
      toast({
        variant: "destructive",
        title: "Kayıt Başarısız",
        description: getErrorMessage(error)
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="p-4">
        <Link href="/">
          <Button variant="ghost" className="gap-2 text-slate-600 hover:text-primary transition-colors">
            <Home className="h-4 w-4" /> Anasayfaya Dön
          </Button>
        </Link>
      </div>
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-none shadow-2xl bg-white">
          <CardHeader className="text-center pb-2">
            <div className="flex justify-center mb-6">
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
            <CardTitle className="text-2xl font-black uppercase tracking-tighter">Hoş Geldiniz</CardTitle>
            <CardDescription className="font-medium">Hesabınıza erişin veya yeni bir hesap oluşturun.</CardDescription>
          </CardHeader>
          <CardContent>
            {errorMessage && (
              <Alert variant="destructive" className="mb-6 bg-red-50 text-red-800 border-red-200">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Hata</AlertTitle>
                <AlertDescription>{errorMessage}</AlertDescription>
              </Alert>
            )}

            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-slate-100 p-1 rounded-xl">
                <TabsTrigger value="login" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm font-bold uppercase text-[10px]">Giriş Yap</TabsTrigger>
                <TabsTrigger value="register" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm font-bold uppercase text-[10px]">Kayıt Ol</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">E-posta</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="ornek@mail.com"
                      className="rounded-xl h-12"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Şifre</Label>
                      <Button variant="link" className="px-0 h-auto text-[10px] font-black uppercase text-slate-400">Şifremi Unuttum</Button>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••"
                      className="rounded-xl h-12"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary h-12 rounded-xl text-lg font-bold shadow-lg shadow-primary/20" disabled={isLoading}>
                    {isLoading ? "Giriş yapılıyor..." : "Giriş Yap"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="reg-name" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Ad Soyad</Label>
                    <Input
                      id="reg-name"
                      type="text"
                      placeholder="Adınız ve soyadınız"
                      className="rounded-xl h-12"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-email" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">E-posta</Label>
                    <Input
                      id="reg-email"
                      type="email"
                      placeholder="ornek@mail.com"
                      className="rounded-xl h-12"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-password" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Şifre</Label>
                    <Input
                      id="reg-password"
                      type="password"
                      placeholder="En az 6 karakter"
                      className="rounded-xl h-12"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary h-12 rounded-xl text-lg font-bold shadow-lg shadow-primary/20" disabled={isLoading}>
                    {isLoading ? "Kayıt oluşturuluyor..." : "Kayıt Ol"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="justify-center pb-8">
            <p className="text-xs text-slate-400 text-center">
              Organik ürün alışverişinizi takip etmek için hesabınızı kullanabilirsiniz.
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
