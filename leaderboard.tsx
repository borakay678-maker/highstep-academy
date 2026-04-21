import { Layout } from "@/components/layout";
import { useLeaderboard } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { Trophy, Medal, Award, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Leaderboard() {
  const { mentors, loading } = useLeaderboard();
  const { t } = useLanguage();

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Trophy className="h-8 w-8 text-amber-400 drop-shadow-md" />;
      case 1:
        return <Medal className="h-8 w-8 text-slate-300 drop-shadow-md" />;
      case 2:
        return <Award className="h-8 w-8 text-amber-700 drop-shadow-md" />;
      default:
        return <span className="font-bold text-2xl text-muted-foreground w-8 text-center">#{index + 1}</span>;
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-4 text-primary">
            <TrendingUp className="h-10 w-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            {t("mentor_leaderboard")}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("leaderboard_subtitle")}
          </p>
        </div>

        <Card className="border-border/50 shadow-xl overflow-hidden bg-card">
          <div className="bg-primary/5 border-b border-border/50 p-6 flex items-center justify-between text-sm font-semibold tracking-wider text-muted-foreground uppercase">
            <span className="w-16 text-center">{t("rank")}</span>
            <span className="flex-1 px-4">{t("mentor")}</span>
            <span className="w-36 text-right">{t("tutor_credits")}</span>
          </div>
          <CardContent className="p-0">
            {loading ? (
              <div className="py-16 text-center text-muted-foreground">{t("loading")}</div>
            ) : mentors.length === 0 ? (
              <div className="py-16 text-center text-muted-foreground">{t("no_mentors")}</div>
            ) : (
              <div className="divide-y divide-border/50">
                {mentors.map((mentor, index) => (
                  <div
                    key={mentor.id}
                    className={`flex items-center justify-between p-6 transition-colors hover:bg-muted/30 ${
                      index < 3 ? "bg-primary/[0.02]" : ""
                    }`}
                  >
                    <div className="w-16 flex justify-center items-center">{getRankIcon(index)}</div>

                    <div className="flex-1 px-4 flex items-center gap-4">
                      <Avatar className="h-12 w-12 border-2 border-background shadow-sm">
                        <AvatarFallback
                          className={
                            index === 0
                              ? "bg-amber-100 text-amber-700"
                              : index === 1
                              ? "bg-slate-100 text-slate-700"
                              : index === 2
                              ? "bg-amber-50 text-amber-800"
                              : "bg-primary/10 text-primary"
                          }
                        >
                          {mentor.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className={`font-bold text-lg ${index < 3 ? "text-foreground" : "text-muted-foreground"}`}>
                          {mentor.name}
                        </p>
                        <p className="text-sm text-muted-foreground">{t("expert_mentor")}</p>
                      </div>
                    </div>

                    <div className="w-36 text-right">
                      <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-lg">
                        {mentor.tutorCredits}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-12 text-center text-muted-foreground">
          <p>{t("credits_per_session")}</p>
        </div>
      </div>
    </Layout>
  );
}
