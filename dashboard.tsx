import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { useAuth } from "@/lib/auth-context";
import { useSessions } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LayoutDashboard, Star, BookOpen, PlusCircle, Video, Calendar, Clock, ExternalLink } from "lucide-react";

export default function Dashboard() {
  const { user, refreshUser } = useAuth();
  const { sessions, loading, addSession } = useSessions();
  const { t } = useLanguage();
  const { toast } = useToast();

  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [zoomLink, setZoomLink] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!user || user.role !== "mentor") {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24 max-w-lg text-center">
          <p className="text-lg text-muted-foreground mb-6">{t("mentor_only")}</p>
          <Link href="/login">
            <Button className="bg-primary text-primary-foreground">{t("go_login")}</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const mySessions = sessions.filter((s) => s.mentorId === user.id);

  const subjects = [
    { key: "subject_english", value: "English Speaking Club" },
    { key: "subject_kyrgyz", value: "Kyrgyz Language Club" },
    { key: "subject_math", value: "Math / Algebra" },
    { key: "subject_physics", value: "Physics" },
    { key: "subject_chemistry", value: "Chemistry" },
    { key: "subject_sat", value: "SAT Prep" },
    { key: "subject_ort", value: "ORT Prep" },
    { key: "subject_mun", value: "MUN Training" },
    { key: "subject_other", value: "Other" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !date || !time || !zoomLink) {
      toast({ title: t("missing_fields"), description: t("missing_fields_desc"), variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { error } = await addSession({
      subject,
      date,
      time,
      zoomLink,
      mentorId: user.id,
      mentorName: user.name,
    });
    setSubmitting(false);

    if (error) {
      toast({ title: t("error_title"), description: t("error_save_session"), variant: "destructive" });
    } else {
      toast({ title: t("session_scheduled"), description: t("session_scheduled_desc") });
      toast({ title: t("credit_earned"), description: `+1 ${t("tutor_credits")}` });
      setSubject("");
      setDate("");
      setTime("");
      setZoomLink("");
      await refreshUser();
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-primary/10 rounded-2xl text-primary">
            <LayoutDashboard className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              {t("mentor_dashboard")}
            </h1>
            <p className="text-muted-foreground mt-1">{t("dashboard_subtitle")}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <Card className="border-border/50 bg-primary/5">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <Star className="h-7 w-7" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">{t("your_credits")}</p>
                <p className="text-4xl font-bold text-primary">{user.tutorCredits}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-primary/5">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <BookOpen className="h-7 w-7" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">{t("sessions_posted")}</p>
                <p className="text-4xl font-bold text-primary">{mySessions.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Post New Session Form */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 font-serif text-xl">
                <PlusCircle className="h-5 w-5 text-primary" />
                {t("post_new_session")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="subject">{t("subject_topic")}</Label>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger id="subject" className="h-11">
                      <SelectValue placeholder={t("select_subject")} />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {t(s.key)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> {t("date_label")}
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time" className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {t("time_label")}
                    </Label>
                    <Input
                      id="time"
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="h-11"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="zoom" className="flex items-center gap-1">
                    <Video className="h-3.5 w-3.5" /> {t("zoom_link_label")}
                  </Label>
                  <Input
                    id="zoom"
                    type="url"
                    placeholder={t("zoom_link_placeholder")}
                    value={zoomLink}
                    onChange={(e) => setZoomLink(e.target.value)}
                    className="h-11"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 bg-primary text-primary-foreground font-semibold"
                  disabled={submitting}
                >
                  {submitting ? t("posting") : t("post_new_session")}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* My Sessions List */}
          <div>
            <h2 className="text-xl font-serif font-bold text-foreground mb-4 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              {t("your_sessions")}
            </h2>
            {loading ? (
              <p className="text-muted-foreground">{t("loading")}</p>
            ) : mySessions.length === 0 ? (
              <Card className="border-border/50 border-dashed">
                <CardContent className="p-8 text-center text-muted-foreground">
                  {t("no_sessions_yet")}
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                {mySessions.map((session) => (
                  <Card key={session.id} className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-foreground truncate">{session.subject}</p>
                          <div className="flex items-center gap-3 mt-1.5 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" /> {session.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" /> {session.time}
                            </span>
                          </div>
                        </div>
                        <a
                          href={session.zoomLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0"
                        >
                          <Button size="sm" variant="outline" className="gap-1.5">
                            <ExternalLink className="h-3.5 w-3.5" />
                            Zoom
                          </Button>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
