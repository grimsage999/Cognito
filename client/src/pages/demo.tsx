import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, ArrowLeft, Mail, Shield, Zap, Brain, Activity, Users } from "lucide-react";

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto container-spacing">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center space-x-3 group" data-testid="link-home">
              <ArrowLeft className="h-6 w-6" />
              <span className="text-lg font-semibold">Back to Home</span>
            </Link>
            <div className="flex items-center space-x-6">
              <a href="/api/login">
                <Button variant="ghost" size="lg" className="text-lg font-medium" data-testid="button-login">
                  Login
                </Button>
              </a>
              <a href="/api/login">
                <Button size="lg" className="text-lg font-semibold btn-primary" data-testid="button-start-analyzing">
                  Start Analyzing
                </Button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Demo Hero Section */}
      <section className="section-spacing">
        <div className="container mx-auto container-spacing text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-foreground mb-8">
              See COGNITO in Action
            </h1>
            <p className="text-2xl text-muted-foreground mb-12 leading-relaxed">
              Watch how COGNITO analyzes suspicious emails in real-time, identifying threats and providing actionable intelligence in seconds.
            </p>
            
            {/* Demo Video Placeholder */}
            <div className="relative bg-secondary/20 rounded-2xl p-20 mb-16 border-2 border-dashed border-primary/30">
              <div className="flex flex-col items-center justify-center space-y-6">
                <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center">
                  <Play className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground">Interactive Demo Coming Soon</h3>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  We're preparing an interactive demo that will show you exactly how COGNITO processes phishing emails, 
                  extracts IOCs, and provides threat intelligence in real-time.
                </p>
                <a href="/api/login">
                  <Button size="lg" className="text-xl px-10 py-4 h-auto btn-primary" data-testid="button-try-live-demo">
                    Try Live Demo Instead
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Features */}
      <section className="section-spacing bg-secondary/30">
        <div className="container mx-auto container-spacing">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              What You'll See in the Demo
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="card-elevated hover:scale-105 transition-all duration-300" data-testid="card-email-analysis">
              <CardHeader>
                <Mail className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">Email Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Watch COGNITO parse email headers, analyze attachments, and identify suspicious patterns in real-time.
                </p>
              </CardContent>
            </Card>

            <Card className="card-elevated hover:scale-105 transition-all duration-300" data-testid="card-threat-detection">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">Threat Detection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  See how AI algorithms detect phishing attempts, malicious links, and social engineering tactics.
                </p>
              </CardContent>
            </Card>

            <Card className="card-elevated hover:scale-105 transition-all duration-300" data-testid="card-instant-results">
              <CardHeader>
                <Zap className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">Instant Results</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Experience the speed - comprehensive analysis completed in under 30 seconds.
                </p>
              </CardContent>
            </Card>

            <Card className="card-elevated hover:scale-105 transition-all duration-300" data-testid="card-ai-insights">
              <CardHeader>
                <Brain className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">AI Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Get detailed explanations of threats with confidence scores and recommended actions.
                </p>
              </CardContent>
            </Card>

            <Card className="card-elevated hover:scale-105 transition-all duration-300" data-testid="card-ioc-extraction">
              <CardHeader>
                <Activity className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">IOC Extraction</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Automatically extract and enrich indicators of compromise for threat hunting.
                </p>
              </CardContent>
            </Card>

            <Card className="card-elevated hover:scale-105 transition-all duration-300" data-testid="card-team-collaboration">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">Team Collaboration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  See how teams can collaborate on threat analysis with shared workspaces and alerts.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-gradient-to-br from-primary via-primary to-accent text-white relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-20"></div>
        <div className="container mx-auto container-spacing text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight text-white-outlined">
              Ready to Experience COGNITO?
            </h2>
            <p className="text-xl mb-8 text-white-outlined max-w-3xl mx-auto leading-relaxed">
              Start analyzing suspicious emails immediately with our live platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="/api/login">
                <Button size="lg" variant="secondary" className="text-xl px-12 py-6 h-auto font-semibold hover:scale-105 transition-all duration-200" data-testid="button-start-free-trial">
                  Start Free Trial
                </Button>
              </a>
              <Link href="/">
                <Button size="lg" variant="outline" className="text-xl px-12 py-6 h-auto font-semibold border-white text-white hover:bg-white hover:text-primary transition-all duration-200" data-testid="button-learn-more">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}