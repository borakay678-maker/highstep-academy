import React from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { useLanguage } from "@/lib/i18n";
import { isSupabaseConfigured } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { GraduationCap, Menu, AlertTriangle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const [location] = useLocation();

  const handleLogout = () => {
    logout();
  };

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/categories", label: t("categories") },
    { href: "/sessions", label: t("sessions") },
    { href: "/leaderboard", label: t("leaderboard") },
    { href: "/about", label: t("about") },
    ...(user?.role === "mentor" ? [{ href: "/dashboard", label: t("dashboard") }] : []),
    ...(user?.role === "student" ? [{ href: "/student-dashboard", label: t("dashboard") }] : []),
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans bg-background text-foreground">
      {/* Free Banner */}
      <div className="bg-secondary text-secondary-foreground text-center py-2 text-sm font-semibold tracking-wider">
        {t("free_banner")}
      </div>

      {/* Supabase Setup Warning */}
      {!isSupabaseConfigured && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-800 text-center py-2 text-sm flex items-center justify-center gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>Supabase is not connected. Please add your <strong>VITE_SUPABASE_URL</strong> and <strong>VITE_SUPABASE_ANON_KEY</strong> in the Secrets tab to enable authentication and data storage.</span>
        </div>
      )}

      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 text-primary font-serif font-bold text-2xl tracking-tight">
              <GraduationCap className="h-8 w-8" />
              HighStep Academy
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-muted-foreground"}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="w-12 px-0 font-medium">
                  {language}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage('EN')}>English (EN)</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('RU')}>Русский (RU)</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('KG')}>Кыргызча (KG)</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="hidden md:block">
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">
                    {user.name} ({user.role})
                  </span>
                  <Button variant="outline" size="sm" onClick={handleLogout}>
                    {t("logout")}
                  </Button>
                </div>
              ) : (
                <Link href="/login">
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    {t("login")}
                  </Button>
                </Link>
              )}
            </div>

            {/* Mobile Nav */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.href} 
                      href={link.href}
                      className={`text-lg font-medium ${location === link.href ? "text-primary" : "text-muted-foreground"}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="border-t pt-4 mt-4">
                    {user ? (
                      <Button variant="outline" className="w-full" onClick={handleLogout}>
                        {t("logout")}
                      </Button>
                    ) : (
                      <Link href="/login" className="w-full">
                        <Button className="w-full bg-primary text-primary-foreground">
                          {t("login")}
                        </Button>
                      </Link>
                    )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t py-12 bg-muted/50">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-primary font-serif font-bold text-xl">
            <GraduationCap className="h-6 w-6" />
            HighStep Academy
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm font-semibold text-primary">{t("free_banner")}</p>
            <p className="text-sm text-muted-foreground mt-2">{t("non_profit")}</p>
            <p className="text-sm text-muted-foreground">
              highstepacademy@gmail.com |{" "}
              <a
                href="https://www.instagram.com/highstep.academy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                Instagram: @highstep.academy
              </a>
            </p>
            <p className="text-xs text-muted-foreground mt-4">{t("all_rights")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
