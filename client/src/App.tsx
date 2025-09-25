import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/dashboard";
import EmailAnalysis from "@/pages/email-analysis";
import LandingPage from "@/pages/landing";
import LoginPage from "@/pages/auth/login";
import SignupPage from "@/pages/auth/signup";
import OnboardingPage from "@/pages/onboarding";

function Router() {
  // Check if user is authenticated
  const userData = localStorage.getItem("cognito_user");
  const isAuthenticated = userData ? JSON.parse(userData).authenticated : false;
  const hasCompletedOnboarding = userData ? JSON.parse(userData).onboardingCompleted : false;

  return (
    <Switch>
      {/* Pre-application routes */}
      <Route path="/" component={LandingPage} />
      <Route path="/auth/login" component={LoginPage} />
      <Route path="/auth/signup" component={SignupPage} />
      
      {/* Onboarding route - only for authenticated users who haven't completed onboarding */}
      <Route path="/onboarding">
        {isAuthenticated && !hasCompletedOnboarding ? <OnboardingPage /> : <LandingPage />}
      </Route>
      
      {/* Main application routes - only for authenticated users who completed onboarding */}
      <Route path="/dashboard">
        {isAuthenticated && hasCompletedOnboarding ? <div className="app-theme"><Dashboard /></div> : <LandingPage />}
      </Route>
      <Route path="/email-analysis">
        {isAuthenticated && hasCompletedOnboarding ? <div className="app-theme"><EmailAnalysis /></div> : <LandingPage />}
      </Route>
      
      {/* Demo route */}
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
                <a href="/auth/signup" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
                  Start Free Trial
                </a>
              </div>
            </div>
          </div>
        </div>
      </Route>
      
      {/* 404 fallback */}
      <Route>
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">404 - Page Not Found</h1>
            <p className="text-muted-foreground">The requested page could not be found.</p>
            <div className="mt-6">
              <a href="/" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
                Back to Home
              </a>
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
