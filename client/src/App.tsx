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
  const hasCompletedOnboarding = user?.role && user.role !== 'new';

  return (
    <Switch>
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
      
      {/* Demo route - accessible to all */}
      <Route path="/demo">
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center max-w-2xl mx-auto p-8">
            <h1 className="text-3xl font-bold text-foreground mb-4">COGNITO Demo</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Experience AI-powered email threat analysis in action. 
              Real SOC analysts using COGNITO reduce their analysis time from 10 minutes to under 1 minute.
            </p>
            <div className="bg-card/50 rounded-lg p-6 border border-border">
              <p className="text-muted-foreground">
                Demo environment coming soon. Ready to try the real thing?
              </p>
              <div className="mt-4 space-x-4">
                <a href="/api/login" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
                  Start Free Trial
                </a>
              </div>
            </div>
          </div>
        </div>
      </Route>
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
