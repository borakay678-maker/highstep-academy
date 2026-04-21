import { useState } from "react";
import { Layout } from "@/components/layout";
import { useAuth } from "@/lib/auth-context";
import { useSessions } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Video, Plus, Search, BookOpen, Gift } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Redirect } from "wouter";

export default function Sessions() {
  const { user, loading } = useAuth();
  const { sessions, addSession } = useSessions();
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [zoomLink, setZoomLink] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  if (loading) return null;

  if (!user) {
    return <Redirect to="/login" />;
  }

  const isMentor = user.role === "mentor";

  const handleSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !date || !time || !zoomLink) {
      toast({ title: t("missing_fields"), description: t("missing_fields_desc"), variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    const { error } = await addSession({
      subject,
      date,
      time,
      zoomLink,
      mentorId: user.id,
      mentorName: user.name,
    });

    if (error) {
      toast({ title: "Error", description: (error as Error).message || "Failed to save session.", variant: "destructive" });
    } else {
      toast({ title: t("session_scheduled"), description: t("session_scheduled_desc") });
      setIsModalOpen(false);
      setSubject("");
      setDate("");
      setTime("");
      setZoomLink("");
    }
    setIsSubmitting(false);
  };

  const filteredSessions = isMentor
    ? sessions.filter((s) => s.mentorId === user.id)
    : sessions.filter(
        (s) =>
          s.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.mentorName.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <Layout>
      <div className="container mx-auto px-4 py-10 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                {isMentor ? t("my_sessions") : t("upcoming_sessions")}
              </h1>
              <Badge variant="secondary" className="flex items-center gap-1 px-3 py-1 font-semibold text-sm">
                <Gift className="h-3.5 w-3.5" />
                {t("free_banner")}
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1 text-lg">
              {isMentor ? t("mentor_sessions_desc") : t("student_sessions_desc")}
            </p>
          </div>

          {isMentor && (
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogTrigger asChild>
                <Button className="font-semibold px-6 h-12">
                  <Plus className="mr-2 h-5 w-5" />
                  {t("schedule_session")}
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[440px]">
                <form onSubmit={handleSchedule}>
                  <DialogHeader>
                    <DialogTitle className="text-xl font-serif text-primary">{t("schedule_new_session")}</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-5 py-6">
                    <div className="grid gap-2">
                      <Label>{t("subject_topic")}</Label>
                      <Select value={subject} onValueChange={setSubject}>
                        <SelectTrigger>
                          <SelectValue placeholder={t("select_subject")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="SAT Math Prep">SAT Math Prep</SelectItem>
                          <SelectItem value="SAT Reading Prep">SAT Reading Prep</SelectItem>
                          <SelectItem value="English Speaking Club">{t("cat_english_title")}</SelectItem>
                          <SelectItem value="Kyrgyz Language">{t("cat_kyrgyz_title")}</SelectItem>
                          <SelectItem value="Physics 101">Physics 101</SelectItem>
                          <SelectItem value="Algebra">Algebra</SelectItem>
                          <SelectItem value="Chemistry Basics">Chemistry Basics</SelectItem>
                          <SelectItem value="ORT Prep">ORT Prep</SelectItem>
                          <SelectItem value="MUN Training">MUN Training</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="date">{t("date_label")}</Label>
                        <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="time">{t("time_label")}</Label>
                        <Input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="zoomLink">{t("zoom_link_label")}</Label>
                      <Input
                        id="zoomLink"
                        type="url"
                        placeholder="https://zoom.us/j/..."
                        value={zoomLink}
                        onChange={(e) => setZoomLink(e.target.value)}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="w-full h-11" disabled={isSubmitting}>
                      {isSubmitting ? "..." : t("schedule_btn")}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {!isMentor && (
          <div className="relative max-w-md mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder={t("search_placeholder")}
              className="pl-10 h-12 bg-card border-border/60"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSessions.length > 0 ? (
            filteredSessions.map((session) => (
              <Card key={session.id} className="border-border/50 shadow-sm hover:shadow-md transition-all duration-200">
                <CardHeader className="pb-3 bg-muted/20 border-b border-border/50">
                  <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                    <BookOpen className="h-4 w-4" />
                    <span className="text-sm uppercase tracking-wider">{session.subject}</span>
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground">{session.subject}</CardTitle>
                  {!isMentor && (
                    <CardDescription className="text-base text-foreground font-medium mt-1">
                      {t("with_mentor")} {session.mentorName}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="flex flex-col gap-3 text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-primary/70" />
                      <span className="font-medium text-foreground">{session.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-primary/70" />
                      <span className="font-medium text-foreground">{session.time}</span>
                    </div>

                    {!isMentor && (
                      <Button
                        className="w-full mt-4 h-11 text-base"
                        onClick={() => window.open(session.zoomLink, "_blank")}
                      >
                        <Video className="mr-2 h-5 w-5" />
                        {t("join_lesson")}
                      </Button>
                    )}

                    {isMentor && (
                      <Button
                        className="w-full mt-4 h-11 text-base"
                        variant="secondary"
                        onClick={() => window.open(session.zoomLink, "_blank")}
                      >
                        <Video className="mr-2 h-5 w-5" />
                        {t("start_session")}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-border rounded-2xl bg-muted/10">
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-bold text-foreground mb-2">{t("no_sessions_found")}</h3>
              <p className="text-muted-foreground">
                {isMentor ? t("no_sessions_mentor") : t("no_sessions_student")}
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
