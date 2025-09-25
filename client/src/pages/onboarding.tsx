import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, ArrowRight, Mail, Shield, Zap, TrendingUp, Users, Eye } from "lucide-react";
import cognitoLogo from "@assets/unnamed_1758781902270.png";

interface UserData {
  firstName?: string;
  lastName?: string;
  email?: string;
  company?: string;
  jobTitle?: string;
}

export default function OnboardingPage() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState<UserData>({});
  const [role, setRole] = useState<string>("");

  useEffect(() => {
    // Get user data from localStorage
    const storedUser = localStorage.getItem("cognito_user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUserData(parsed);
    } else {
      // Redirect to login if no user data
      setLocation("/auth/login");
    }
  }, [setLocation]);

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const handleRoleSelect = (selectedRole: string) => {
    setRole(selectedRole);
    setStep(2);
  };

  const handleFinishOnboarding = () => {
    // Update user data with selected role
    const updatedUser = { ...userData, role, onboardingCompleted: true };
    localStorage.setItem("cognito_user", JSON.stringify(updatedUser));
    
    // Force page refresh to update authentication state
    window.location.href = "/dashboard";
  };

  const roles = [
    {
      id: "analyst",
      title: "SOC Analyst",
      description: "Front-line threat detection and email analysis",
      icon: Shield,
      features: ["Email Analysis Tools", "Threat Detection", "IOC Investigation", "Real-time Alerts"]
    },
    {
      id: "manager",
      title: "Security Manager",
      description: "Team oversight and operational management",
      icon: Users,
      features: ["Team Performance", "Workflow Management", "Escalation Handling", "Reporting"]
    },
    {
      id: "executive",
      title: "Security Executive",
      description: "Strategic oversight and executive reporting",
      icon: TrendingUp,
      features: ["Executive Dashboard", "Risk Metrics", "Strategic Insights", "Compliance Reports"]
    }
  ];

  const features = [
    {
      icon: Zap,
      title: "30-Second Analysis",
      description: "Lightning-fast email threat detection"
    },
    {
      icon: Mail,
      title: "Phishing Detection", 
      description: "AI-powered social engineering identification"
    },
    {
      icon: Eye,
      title: "Threat Intelligence",
      description: "Real-time IOC enrichment and attribution"
    },
    {
      icon: TrendingUp,
      title: "Performance Analytics",
      description: "Track productivity gains and threat trends"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <nav className="border-b border-border bg-card/50 backdrop-blur">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <img src={cognitoLogo} alt="COGNITO" className="h-8 w-8" />
              <span className="text-xl font-bold gradient-text">COGNITO</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">
                Welcome, {userData.firstName || "User"}
              </span>
              <Progress value={progress} className="w-24" />
              <span className="text-sm text-muted-foreground">
                {step}/{totalSteps}
              </span>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {step === 1 && (
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Welcome to <span className="gradient-text">COGNITO</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Let's get you set up with the right tools for your role. 
                Choose your primary function to customize your experience.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {roles.map((roleOption) => {
                const IconComponent = roleOption.icon;
                return (
                  <Card 
                    key={roleOption.id}
                    className="border-border bg-card/50 backdrop-blur hover:bg-card/80 transition-all cursor-pointer group"
                    onClick={() => handleRoleSelect(roleOption.id)}
                    data-testid={`role-${roleOption.id}`}
                  >
                    <CardHeader className="text-center pb-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                        <IconComponent className="h-8 w-8 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{roleOption.title}</CardTitle>
                      <CardDescription>{roleOption.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {roleOption.features.map((feature, index) => (
                          <div key={index} className="flex items-center text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Perfect! You're all set as a{" "}
                <span className="gradient-text">
                  {roles.find(r => r.id === role)?.title}
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Here's what you can expect from COGNITO. These powerful features 
                will transform how you handle email security analysis.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <Card key={index} className="border-border bg-card/50 backdrop-blur">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="bg-primary/5 rounded-2xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Your Productivity Transformation
              </h2>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">10 min</div>
                  <div className="text-sm text-muted-foreground">Previous Analysis Time</div>
                </div>
                <div className="flex items-center justify-center">
                  <ArrowRight className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-500 mb-2">&lt;1 min</div>
                  <div className="text-sm text-muted-foreground">With COGNITO</div>
                </div>
              </div>
            </div>

            <Button 
              onClick={() => setStep(3)}
              size="lg" 
              className="text-lg px-8"
              data-testid="button-continue-setup"
            >
              Continue Setup <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        )}

        {step === 3 && (
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-12 w-12 text-green-500" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                You're Ready to Go!
              </h1>
              <p className="text-xl text-muted-foreground">
                Your COGNITO workspace is configured for {roles.find(r => r.id === role)?.title.toLowerCase()} workflows. 
                Start analyzing emails and protecting your organization.
              </p>
            </div>

            <Card className="border-border bg-card/50 backdrop-blur mb-8">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Quick Start Tips:</h3>
                <div className="space-y-3 text-left">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">
                      Upload suspicious emails using the Email Analysis tab
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">
                      Monitor real-time alerts in your Security Dashboard
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">
                      Review threat intelligence and IOC enrichment data
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button 
              onClick={handleFinishOnboarding}
              size="lg" 
              className="text-lg px-8"
              data-testid="button-enter-application"
            >
              Enter COGNITO Application <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}