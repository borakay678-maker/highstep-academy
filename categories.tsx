import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Library, Calculator, GraduationCap, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/lib/i18n";

export default function Categories() {
  const { t } = useLanguage();

  const categories = [
    {
      id: "english",
      titleKey: "cat_english_title",
      descKey: "cat_english_desc",
      icon: <MessageCircle className="h-10 w-10" />,
      color: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    },
    {
      id: "kyrgyz",
      titleKey: "cat_kyrgyz_title",
      descKey: "cat_kyrgyz_desc",
      icon: <Library className="h-10 w-10" />,
      color: "bg-red-500/10 text-red-600 border-red-500/20",
    },
    {
      id: "stem",
      titleKey: "cat_stem_title",
      descKey: "cat_stem_desc",
      icon: <Calculator className="h-10 w-10" />,
      color: "bg-green-500/10 text-green-600 border-green-500/20",
    },
    {
      id: "prep",
      titleKey: "cat_exam_title",
      descKey: "cat_exam_desc",
      icon: <GraduationCap className="h-10 w-10" />,
      color: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            {t("subject_categories")}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("categories_subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <Card
              key={category.id}
              className="border-border shadow-sm hover:shadow-lg transition-all duration-300 group overflow-hidden bg-card"
            >
              <CardContent className="p-8">
                <div
                  className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 border ${category.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold font-serif text-foreground mb-3">{t(category.titleKey)}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">{t(category.descKey)}</p>
                <Link href="/sessions">
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors font-semibold h-12 text-base"
                  >
                    {t("view_sessions")} <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
