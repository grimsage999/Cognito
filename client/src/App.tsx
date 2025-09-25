import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Dashboard from "@/pages/dashboard";
import EmailAnalysis from "@/pages/email-analysis";
import LandingPage from "@/pages/landing";
import OnboardingPage from "@/pages/onboarding";
import DemoPage from "@/pages/demo";

function Router() {
  const { isAuthenticated, isLoading, user } = useAuth();
  
  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }
  
  // Check if user has completed onboarding (this can be stored in user profile)
  const hasCompletedOnboarding = user && typeof user === 'object' && 'role' in user && user.role && user.role !== 'new';

  return (
    <Switch>
      {/* Demo route - accessible to all users - MUST be first to avoid fallback capture */}
      <Route path="/demo" component={DemoPage} />
      
      {/* Show landing page for unauthenticated users or loading state */}
      {!isAuthenticated ? (
        <>
          <Route path="/" component={LandingPage} />
          <Route component={LandingPage} />
        </>
      ) : !hasCompletedOnboarding ? (
        <>
          {/* Authenticated users who haven't completed onboarding */}
          <Route path="/onboarding" component={OnboardingPage} />
          <Route component={OnboardingPage} />
        </>
      ) : (
        <>
          {/* Authenticated users with completed onboarding - show main app */}
          <Route path="/">
            <div className="app-theme"><Dashboard /></div>
          </Route>
          <Route path="/dashboard">
            <div className="app-theme"><Dashboard /></div>
          </Route>
          <Route path="/email-analysis">
            <div className="app-theme"><EmailAnalysis /></div>
          </Route>
          <Route component={() => <div className="app-theme"><Dashboard /></div>} />
        </>
      )}
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
