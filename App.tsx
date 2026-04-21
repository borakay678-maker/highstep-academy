import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { LanguageProvider } from "@/lib/i18n";
import { AuthProvider } from "@/lib/auth-context";

import Home from "@/pages/home";
import About from "@/pages/about";
import Login from "@/pages/login";
import Sessions from "@/pages/sessions";
import Leaderboard from "@/pages/leaderboard";
import Categories from "@/pages/categories";
import Dashboard from "@/pages/dashboard";
import StudentDashboard from "@/pages/student-dashboard";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/login" component={Login} />
      <Route path="/sessions" component={Sessions} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route path="/categories" component={Categories} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/student-dashboard" component={StudentDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <AuthProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </AuthProvider>
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
