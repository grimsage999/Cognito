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
      <nav className="border-b border-border">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <img src={cognitoLogo} alt="COGNITO" className="h-8 w-8" />
              <span className="text-xl font-bold text-primary">COGNITO</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/login">
                <Button variant="ghost" data-testid="button-login">Login</Button>
              </Link>
              <Link href="/auth/signup">
                <Button data-testid="button-signup">Start Analyzing</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 sm:py-24">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
                Understand. <br />Before you click.
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                COGNITO accelerates SOC analysts' decision-making with AI-powered phishing email analysis. 
                Reduce analysis time from 10 minutes to under 30 seconds.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/auth/signup">
                  <Button size="lg" className="text-lg px-8" data-testid="button-start-analyzing">
                    Start Analyzing
                  </Button>
                </Link>
                <Link href="/demo">
                  <Button variant="outline" size="lg" className="text-lg px-8" data-testid="button-watch-demo">
                    Watch Demo
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="mt-12 lg:mt-0">
              <img 
                src={overwhelmedAnalyst} 
                alt="Overwhelmed Security Analyst" 
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">30 seconds</div>
              <div className="text-sm text-muted-foreground">Average analysis time</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">5x</div>
              <div className="text-sm text-muted-foreground">Faster Analysis</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">10k+</div>
              <div className="text-sm text-muted-foreground">Emails Analyzed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Powerful Features for Security Teams
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to analyze phishing threats quickly and accurately
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-card shadow-sm">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">Instant Analysis</h3>
                <p className="text-muted-foreground">
                  AI-powered analysis provides results in under 30 seconds with detailed threat assessment
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card shadow-sm">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">Risk Scoring</h3>
                <p className="text-muted-foreground">
                  Contextual risk assessment with confidence levels and detailed reasoning
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card shadow-sm">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">Team Collaboration</h3>
                <p className="text-muted-foreground">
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
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Transform Your Security Operations?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of security professionals who trust COGNITO for faster, more accurate phishing analysis.
          </p>
          <Link href="/auth/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8" data-testid="button-get-started-now">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}