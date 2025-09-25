import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Zap, Eye, ArrowRight, Mail, Lock, TrendingUp } from "lucide-react";
import cognitoLogo from "@assets/unnamed_1758781902270.png";
import overwhelmedAnalyst from "@assets/aa8c00a2-736d-4e0b-b5b2-650c3b2d1a3a_1758781835840.png";
import executiveImage from "@assets/eb4cd489-ddc4-46ce-bd5a-c5939de7f551_1758781835840.png";
import teamImage from "@assets/65676795-2fb5-49cd-987c-1e4589733d5c_1758781835840.png";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <img src={cognitoLogo} alt="COGNITO" className="h-8 w-8" />
              <span className="text-xl font-bold gradient-text">COGNITO</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/login">
                <Button variant="ghost" data-testid="button-login">Login</Button>
              </Link>
              <Link href="/auth/signup">
                <Button data-testid="button-signup">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground mb-6">
              <span className="gradient-text">Understand.</span> Before you click.
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              AI-powered phishing email analysis for SOC analysts. Reduce analysis time from 10 minutes to under 1 minute. 
              Protect your organization with instant threat detection and 5x productivity gains.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button size="lg" className="text-lg px-8" data-testid="button-get-started">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button variant="outline" size="lg" className="text-lg px-8" data-testid="button-view-demo">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Transform Your SOC Operations
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Purpose-built for security analysts, managers, and executives. 
              Experience 30-second analysis with AI-powered phishing detection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-card/50 backdrop-blur">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">30-Second Analysis</h3>
                <p className="text-muted-foreground">
                  Instantly analyze suspicious emails with AI-powered detection. 
                  What used to take 10 minutes now takes under 1 minute.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">5x Productivity Gains</h3>
                <p className="text-muted-foreground">
                  Empower your SOC analysts with automated threat intelligence and 
                  instant classification. Focus on response, not analysis.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Eye className="h-8 w-8 text-destructive" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Executive Dashboard</h3>
                <p className="text-muted-foreground">
                  Comprehensive reporting for security managers and executives. 
                  Track team performance and threat landscape insights.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Defend Against Advanced Threats
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our platform combines cutting-edge AI analysis with enterprise-grade threat intelligence 
                to provide comprehensive protection against sophisticated cyber attacks.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                    <Zap className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Sub-Second Analysis</h3>
                    <p className="text-muted-foreground">
                      Process and analyze threats in under 1 second with our optimized AI engine.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center mt-1">
                    <TrendingUp className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">95%+ Accuracy Rate</h3>
                    <p className="text-muted-foreground">
                      Industry-leading threat detection with minimal false positives.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-destructive/10 rounded-full flex items-center justify-center mt-1">
                    <Lock className="h-4 w-4 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Enterprise Security</h3>
                    <p className="text-muted-foreground">
                      Bank-grade encryption and compliance with SOC 2, ISO 27001 standards.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 cyber-grid">
                <div className="h-full w-full bg-card/80 rounded-xl border border-border backdrop-blur overflow-hidden">
                  <img 
                    src={overwhelmedAnalyst} 
                    alt="Overwhelmed analyst dealing with complex threats" 
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <div className="text-white">
                      <h3 className="text-xl font-semibold mb-2">
                        Stop the Overwhelm
                      </h3>
                      <p className="text-white/90">
                        Transform 10-minute analysis into 30 seconds
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Ready to Secure Your Organization?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join leading enterprises in defending against advanced cyber threats with 
            our AI-powered security intelligence platform.
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="text-lg px-8" data-testid="button-start-protection">
              Start Your Protection <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-2">
              <img src={cognitoLogo} alt="COGNITO" className="h-6 w-6" />
              <span className="text-lg font-semibold gradient-text">COGNITO</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              © 2025 COGNITO. Advanced Cybersecurity Intelligence Platform.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}