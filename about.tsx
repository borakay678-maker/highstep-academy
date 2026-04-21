import { Layout } from "@/components/layout";
import { useLanguage } from "@/lib/i18n";
import { Card, CardContent } from "@/components/ui/card";
import { Heart } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  const founders = [
    {
      name: "Yryskulova Nuriza",
      roleKey: "cofounder_academic",
      image: "/src/assets/images/founder-1.png",
      initials: "YN",
    },
    {
      name: "Alimirzaeva Gulzinat",
      roleKey: "cofounder_ops",
      image: "/src/assets/images/founder-2.png",
      initials: "AG",
    },
    {
      name: "Doolatbekova Tazagul",
      roleKey: "cofounder_community",
      image: "/src/assets/images/founder-3.png",
      initials: "DT",
    },
    {
      name: "Kamorzhonova Mukhsina",
      roleKey: "cofounder_mentorship",
      image: "/src/assets/images/founder-4.png",
      initials: "KM",
    },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 md:py-24 max-w-6xl">

        {/* Hero */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-5 text-primary">
            <Heart className="h-9 w-9" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
            {t("about_title")}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t("about_subtitle")}
          </p>
        </div>

        {/* Founders Grid */}
        <div className="mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
            {founders.map((founder, index) => (
              <FounderCard key={index} founder={founder} t={t} />
            ))}
          </div>
        </div>

        {/* Vision */}
        <div className="mt-20 bg-primary/5 rounded-3xl p-8 md:p-14 text-center border border-primary/10">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-6">{t("vision_title")}</h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            {t("vision_text")}
          </p>
        </div>

        {/* Free pledge */}
        <div className="mt-10 text-center">
          <p className="text-sm font-bold tracking-widest text-primary uppercase opacity-60">
            {t("free_banner")}
          </p>
        </div>
      </div>
    </Layout>
  );
}

function FounderCard({
  founder,
  t,
}: {
  founder: { name: string; roleKey: string; image: string; initials: string };
  t: (key: string) => string;
}) {
  return (
    <Card className="w-full max-w-sm border-none shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <CardContent className="p-0">
        <div className="aspect-square w-full relative bg-muted overflow-hidden">
          <img
            src={founder.image}
            alt={founder.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-primary/10"><span class="text-5xl font-serif font-bold text-primary">${founder.initials}</span></div>`;
              }
            }}
          />
        </div>
        <div className="p-6 bg-card text-center border-t border-border/30">
          <h3 className="text-lg font-bold text-foreground mb-1">{founder.name}</h3>
          <p className="text-sm font-medium text-primary">{t(founder.roleKey)}</p>
        </div>
      </CardContent>
    </Card>
  );
}
