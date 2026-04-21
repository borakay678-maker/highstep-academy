import { useState } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { GraduationCap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/i18n";

function dashboardFor(role: string) {
  return role === "mentor" ? "/dashboard" : "/student-dashboard";
}

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"student" | "mentor">("student");
  const [isLoading, setIsLoading] = useState(false);

  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password || (!isLogin && !name)) {
      toast({ title: t("missing_fields"), description: t("missing_fields_desc"), variant: "destructive" });
      return;
    }

    setIsLoading(true);

    if (isLogin) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        toast({ title: t("error_title"), description: error.message, variant: "destructive" });
        setIsLoading(false);
        return;
      }

      // Fetch the profile to determine role for redirect
      let destination = "/sessions";
      if (data.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", data.user.id)
          .single();
        if (profile?.role) destination = dashboardFor(profile.role);
      }

      toast({ title: t("welcome_back_toast"), description: t("logged_in_toast") });
      setLocation(destination);
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        toast({ title: t("error_title"), description: error.message, variant: "destructive" });
        setIsLoading(false);
        return;
      }

      if (data.user) {
        const { error: profileError } = await supabase.from("profiles").insert({
          id: data.user.id,
          full_name: name,
          role,
          tutor_credits: 0,
        });

        if (profileError) {
          toast({ title: t("error_title"), description: profileError.message, variant: "destructive" });
          setIsLoading(false);
          return;
        }
      }

      toast({ title: t("account_created_toast"), description: t("logged_in_toast") });
      setLocation(dashboardFor(role));
    }

    setIsLoading(false);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[calc(100vh-200px)]">
        <Card className="w-full max-w-md shadow-xl border-border/50">
          <CardHeader className="space-y-3 pb-6 text-center">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
              <GraduationCap className="h-6 w-6" />
            </div>
            <CardTitle className="text-2xl font-serif font-bold text-foreground">
              {isLogin ? t("welcome_back") : t("join_academy")}
            </CardTitle>
            <CardDescription className="text-base">
              {isLogin ? t("login_subtitle") : t("signup_subtitle")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="name">{t("full_name")}</Label>
                  <Input
                    id="name"
                    placeholder="Aizat Bekova"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-11"
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">{t("email")}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">{t("password")}</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11"
                />
              </div>

              {!isLogin && (
                <div className="space-y-3 pt-2">
                  <Label>{t("i_am")}</Label>
                  <RadioGroup
                    value={role}
                    onValueChange={(v) => setRole(v as "student" | "mentor")}
                    className="flex flex-col space-y-1"
                  >
                    <div
                      className="flex items-center space-x-3 bg-muted/50 p-3 rounded-lg border border-border/50 cursor-pointer hover:bg-muted transition-colors"
                      onClick={() => setRole("student")}
                    >
                      <RadioGroupItem value="student" id="student" />
                      <Label htmlFor="student" className="cursor-pointer font-medium flex-1">
                        {t("student_label")}
                      </Label>
                    </div>
                    <div
                      className="flex items-center space-x-3 bg-muted/50 p-3 rounded-lg border border-border/50 cursor-pointer hover:bg-muted transition-colors"
                      onClick={() => setRole("mentor")}
                    >
                      <RadioGroupItem value="mentor" id="mentor" />
                      <Label htmlFor="mentor" className="cursor-pointer font-medium flex-1">
                        {t("mentor_label")}
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 text-base font-semibold mt-6 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isLoading ? t("loading") : isLogin ? t("sign_in_btn") : t("create_account_btn")}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center border-t border-border/50 pt-6 pb-6">
            <p className="text-sm text-muted-foreground">
              {isLogin ? t("no_account") : t("have_account")}{" "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary font-semibold hover:underline"
              >
                {isLogin ? t("sign_up_link") : t("sign_in_link")}
              </button>
            </p>
          </CardFooter>
        </Card>
      </div>
    </Layout>
  );
}
