import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import cognitoLogo from "@assets/unnamed_1758781902270.png";
import overwhelmedAnalyst from "@assets/aa8c00a2-736d-4e0b-b5b2-650c3b2d1a3a_1758781835840.png";
import teamImage from "@assets/65676795-2fb5-49cd-987c-1e4589733d5c_1758781835840.png";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto container-spacing">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center space-x-3 group" data-testid="logo-home">
              <div className="relative">
                <img src={cognitoLogo} alt="COGNITO" className="h-10 w-10 transition-transform group-hover:scale-105" />
              </div>
              <span className="text-2xl font-bold gradient-text">COGNITO</span>
            </Link>
            <div className="flex items-center space-x-6">
              <Link href="/auth/login">
                <Button variant="ghost" size="lg" className="text-lg font-medium" data-testid="button-login">
                  Login
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button size="lg" className="text-lg font-semibold btn-primary" data-testid="button-signup">
                  Start Analyzing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="section-spacing">
        <div className="container mx-auto container-spacing">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div className="text-center lg:text-left">
              <div className="element-spacing">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-8">
                  Understand. <br />
                  <span className="gradient-text">Before you click.</span>
                </h1>
              </div>
              <div className="element-spacing">
                <p className="text-2xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  COGNITO accelerates SOC analysts' decision-making with AI-powered phishing email analysis. 
                  <strong className="text-foreground">Reduce analysis time from 10 minutes to under 30 seconds.</strong>
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                <Link href="/auth/signup">
                  <Button size="lg" className="text-xl px-10 py-4 h-auto btn-primary" data-testid="button-start-analyzing">
                    Start Analyzing
                  </Button>
                </Link>
                <Link href="/demo">
                  <Button variant="outline" size="lg" className="text-xl px-10 py-4 h-auto border-2" data-testid="button-watch-demo">
                    Watch Demo
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="mt-16 lg:mt-0">
              <div className="relative">
                <img 
                  src={overwhelmedAnalyst} 
                  alt="Overwhelmed Security Analyst" 
                  className="w-full h-auto rounded-2xl shadow-2xl card-elevated"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div className="group">
              <div className="text-5xl font-bold gradient-text mb-4 group-hover:scale-105 transition-transform">30 seconds</div>
              <div className="text-lg text-muted-foreground font-medium">Average analysis time</div>
            </div>
            <div className="group">
              <div className="text-5xl font-bold gradient-text mb-4 group-hover:scale-105 transition-transform">5x</div>
              <div className="text-lg text-muted-foreground font-medium">Faster Analysis</div>
            </div>
            <div className="group">
              <div className="text-5xl font-bold gradient-text mb-4 group-hover:scale-105 transition-transform">95%</div>
              <div className="text-lg text-muted-foreground font-medium">Accuracy Rate</div>
            </div>
            <div className="group">
              <div className="text-5xl font-bold gradient-text mb-4 group-hover:scale-105 transition-transform">10k+</div>
              <div className="text-lg text-muted-foreground font-medium">Emails Analyzed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-spacing bg-secondary/30">
        <div className="container mx-auto container-spacing">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Powerful Features for <span className="gradient-text">Security Teams</span>
            </h2>
            <p className="text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Everything you need to analyze phishing threats quickly and accurately
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <Card className="border-border bg-card card-elevated group hover:border-primary/20 transition-all duration-300">
              <CardContent className="p-10">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <div className="w-8 h-8 bg-primary rounded group-hover:scale-110 transition-transform"></div>
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Instant Analysis</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  AI-powered analysis provides results in under 30 seconds with detailed threat assessment
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card card-elevated group hover:border-accent/20 transition-all duration-300">
              <CardContent className="p-10">
                <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <div className="w-8 h-8 bg-accent rounded group-hover:scale-110 transition-transform"></div>
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Risk Scoring</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Contextual risk assessment with confidence levels and detailed reasoning
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card card-elevated group hover:border-success/20 transition-all duration-300">
              <CardContent className="p-10">
                <div className="w-16 h-16 bg-success/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-success/20 transition-colors">
                  <div className="w-8 h-8 bg-success rounded group-hover:scale-110 transition-transform"></div>
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Team Collaboration</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Share analysis results and collaborate with your security team in real-time
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Trusted by Security Teams Worldwide
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <Card className="border-border bg-card shadow-sm">
              <CardContent className="p-8">
                <p className="text-lg text-muted-foreground mb-6">
                  "COGNITO has transformed our SOC operations. We're handling 5x more alerts with the same team size, 
                  and analyst burnout has significantly decreased."
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold">SM</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Sarah Mitchell</div>
                    <div className="text-sm text-muted-foreground">SOC Manager, TechCorp</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card shadow-sm">
              <CardContent className="p-8">
                <p className="text-lg text-muted-foreground mb-6">
                  "The accuracy and speed of COGNITO's analysis is impressive. 
                  It's like having a senior analyst available 24/7."
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold">MJ</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Michael Johnson</div>
                    <div className="text-sm text-muted-foreground">Security Analyst, GlobalBank</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 text-center">
            <img 
              src={teamImage} 
              alt="Security Team Collaboration" 
              className="mx-auto w-full max-w-2xl h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="section-spacing bg-gradient-to-br from-primary via-primary to-accent text-white relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-20"></div>
        <div className="container mx-auto container-spacing text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              Ready to Transform Your <br />
              <span className="text-white/90">Security Operations?</span>
            </h2>
            <p className="text-2xl mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed">
              Join thousands of security professionals who trust COGNITO for faster, more accurate phishing analysis.
            </p>
            <Link href="/auth/signup">
              <Button size="lg" variant="secondary" className="text-xl px-12 py-6 h-auto font-semibold hover:scale-105 transition-all duration-200" data-testid="button-get-started-now">
                Get Started Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}