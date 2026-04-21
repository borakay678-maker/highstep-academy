import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { useAuth } from "@/lib/auth-context";
import { useSessions, type Session } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap, Search, ExternalLink, Calendar, Clock,
  User, BookOpen, CheckCircle2, Filter
} from "lucide-react";

const SUBJECT_FILTERS = [
  { key: "filter_all", value: "all" },
  { key: "subject_english", value: "English Speaking Club" },
  { key: "subject_kyrgyz", value: "Kyrgyz Language Club" },
  { key: "subject_math", value: "Math / Algebra" },
  { key: "subject_physics", value: "Physics" },
  { key: "subject_chemistry", value: "Chemistry" },
  { key: "subject_sat", value: "SAT Prep" },
  { key: "subject_ort", value: "ORT Prep" },
  { key: "subject_mun", value: "MUN Training" },
];

function getJoinedKey(userId: string) {
  return `highstep_joined_${userId}`;
}

function loadJoined(userId: string): string[] {
  try {
    const raw = localStorage.getItem(getJoinedKey(userId));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveJoined(userId: string, ids: string[]) {
  localStorage.setItem(getJoinedKey(userId), JSON.stringify(ids));
}

export default function StudentDashboard() {
  const { user } = useAuth();
  const { sessions, loading } = useSessions();
  const { t } = useLanguage();
  const { toast } = useToast();

  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [joinedIds, setJoinedIds] = useState<string[]>([]);

  useEffect(() => {
    if (user) setJoinedIds(loadJoined(user.id));
  }, [user]);

  const handleJoin = useCallback((session: Session) => {
    if (!user) return;
    const updated = joinedIds.includes(session.id)
      ? joinedIds
      : [...joinedIds, session.id];
    setJoinedIds(updated);
    saveJoined(user.id, updated);
    window.open(session.zoomLink, "_blank", "noopener,noreferrer");
    if (!joinedIds.includes(session.id)) {
      toast({ title: t("joined_session_toast"), description: session.subject });
    }
  }, [joinedIds, user, t, toast]);

  if (!user || user.role !== "student") {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24 max-w-lg text-center">
          <p className="text-lg text-muted-foreground mb-6">{t("student_only")}</p>
          <Link href="/login">
            <Button className="bg-primary text-primary-foreground">{t("go_login")}</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const filtered = sessions.filter((s) => {
    const matchSubject = activeFilter === "all" || s.subject === activeFilter;
    const matchSearch =
      !search ||
      s.subject.toLowerCase().includes(search.toLowerCase()) ||
      s.mentorName.toLowerCase().includes(search.toLowerCase());
    return matchSubject && matchSearch;
  });

  const joinedSessions = sessions.filter((s) => joinedIds.includes(s.id));

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-primary/10 rounded-2xl text-primary">
            <GraduationCap className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              {t("student_dashboard")}
            </h1>
            <p className="text-muted-foreground mt-1">
              {t("welcome_student")}, <span className="font-semibold text-foreground">{user.name}</span>
            </p>
          </div>
        </div>

        {/* Browse Sessions */}
        <section className="mb-14">
          <h2 className="text-2xl font-serif font-bold text-foreground mb-6 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            {t("browse_sessions")}
          </h2>

          {/* Search */}
          <div className="relative mb-5">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              className="pl-10 h-11"
              placeholder={t("search_placeholder")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Subject Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            <div className="flex items-center gap-1 text-sm text-muted-foreground mr-1">
              <Filter className="h-3.5 w-3.5" />
            </div>
            {SUBJECT_FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-150 ${
                  activeFilter === f.value
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-primary"
                }`}
              >
                {t(f.key)}
              </button>
            ))}
          </div>

          {/* Sessions Grid */}
          {loading ? (
            <p className="text-muted-foreground">{t("loading")}</p>
          ) : filtered.length === 0 ? (
            <Card className="border-dashed border-border">
              <CardContent className="py-16 text-center text-muted-foreground">
                {t("no_sessions_student")}
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((session) => {
                const isJoined = joinedIds.includes(session.id);
                return (
                  <Card
                    key={session.id}
                    className={`border-border/50 shadow-sm hover:shadow-md transition-all duration-200 ${
                      isJoined ? "border-primary/30 bg-primary/[0.02]" : ""
                    }`}
                  >
                    <CardContent className="p-5 flex flex-col gap-3 h-full">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-foreground leading-snug">{session.subject}</h3>
                        {isJoined && (
                          <Badge variant="outline" className="shrink-0 text-primary border-primary/40 text-xs gap-1">
                            <CheckCircle2 className="h-3 w-3" /> {t("joined_badge")}
                          </Badge>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5 text-sm text-muted-foreground flex-1">
                        <span className="flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 shrink-0" />
                          {session.mentorName}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 shrink-0" />
                          {session.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                          {session.time}
                        </span>
                      </div>

                      <Button
                        className={`w-full mt-1 gap-2 font-semibold ${
                          !session.zoomLink
                            ? "opacity-50 cursor-not-allowed"
                            : isJoined
                            ? "bg-primary/10 text-primary hover:bg-primary/20 border border-primary/30"
                            : "bg-primary text-primary-foreground hover:bg-primary/90"
                        }`}
                        onClick={() => session.zoomLink && handleJoin(session)}
                        disabled={!session.zoomLink}
                        title={!session.zoomLink ? t("no_zoom_link") : undefined}
                      >
                        <ExternalLink className="h-4 w-4" />
                        {!session.zoomLink
                          ? t("no_zoom_link")
                          : isJoined
                          ? t("rejoin_lesson")
                          : t("join_lesson")}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </section>

        {/* My Joined Sessions */}
        <section>
          <h2 className="text-2xl font-serif font-bold text-foreground mb-6 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            {t("my_joined_sessions")}
            {joinedSessions.length > 0 && (
              <Badge className="bg-primary/10 text-primary border-0 text-sm font-semibold">
                {joinedSessions.length}
              </Badge>
            )}
          </h2>

          {joinedSessions.length === 0 ? (
            <Card className="border-dashed border-border">
              <CardContent className="py-12 text-center text-muted-foreground">
                {t("no_joined_sessions")}
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {joinedSessions.map((session) => (
                <Card key={session.id} className="border-primary/20 bg-primary/[0.02] shadow-sm">
                  <CardContent className="p-5 flex items-center justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-foreground truncate">{session.subject}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{session.mentorName}</p>
                      <div className="flex gap-3 text-xs text-muted-foreground mt-1">
                        <span>{session.date}</span>
                        <span>{session.time}</span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="shrink-0 gap-1.5 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
                      onClick={() => window.open(session.zoomLink, "_blank", "noopener,noreferrer")}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Zoom
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}
