import { Link } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Trophy, ArrowRight, Star } from "lucide-react";
import { Layout } from "@/components/layout";

export default function Home() {
  const { t } = useLanguage();

  return (
    <Layout>
      <div className="flex flex-col min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary text-primary-foreground py-24 md:py-32">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent opacity-90"></div>

          <div className="container relative z-10 mx-auto px-4 text-center max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-3 tracking-tight leading-tight">
              HighStep Academy
            </h1>
            <p className="text-lg md:text-xl font-semibold mb-6 text-primary-foreground/70 uppercase tracking-widest">
              {t("hero_tagline")}
            </p>
            <p className="text-xl md:text-2xl font-medium mb-10 text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
              {t("mission")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/login">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto text-lg font-semibold h-14 px-8">
                  {t("get_started")}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/categories">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg font-semibold h-14 px-8 bg-transparent border-primary-foreground/20 hover:bg-primary-foreground/10 text-primary-foreground">
                  {t("explore_categories")}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <BookOpen className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-foreground">{t("feature_free_title")}</h3>
                <p className="text-muted-foreground leading-relaxed">{t("feature_free_desc")}</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-foreground">{t("feature_mentors_title")}</h3>
                <p className="text-muted-foreground leading-relaxed">{t("feature_mentors_desc")}</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <Trophy className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-foreground">{t("feature_credits_title")}</h3>
                <p className="text-muted-foreground leading-relaxed">{t("feature_credits_desc")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Community Trust Section */}
        <section className="py-24 bg-muted/30 border-t border-border/50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                {t("community_title")}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t("community_subtitle")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-amber-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="fill-current h-5 w-5" />)}
                </div>
                <p className="text-lg text-card-foreground italic mb-6 leading-relaxed">
                  "{t("testimonial_1")}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">A</div>
                  <div>
                    <h4 className="font-bold text-foreground">Aiperi M.</h4>
                    <p className="text-sm text-muted-foreground">{t("testimonial_1_role")}</p>
                  </div>
                </div>
              </div>

              <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-amber-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="fill-current h-5 w-5" />)}
                </div>
                <p className="text-lg text-card-foreground italic mb-6 leading-relaxed">
                  "{t("testimonial_2")}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">B</div>
                  <div>
                    <h4 className="font-bold text-foreground">Bektur T.</h4>
                    <p className="text-sm text-muted-foreground">{t("testimonial_2_role")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
