import { Button } from "@/components/ui/button";
import { Rocket, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            <span className="gradient-text">Affiliate Marketing</span><br />
            <span className="text-foreground">in</span> <span className="gradient-text">2025</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed">
            Master AI-powered strategies, build unshakeable trust, and dominate the affiliate landscape with cutting-edge tools and proven methodologies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover:bg-primary/80 neon-glow animate-glow"
              data-testid="button-start-journey"
            >
              <Rocket className="mr-2" size={20} />
              Start Your Journey
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="glassmorphism text-foreground px-8 py-4 text-lg font-semibold hover:bg-white/10 border-border/30"
              data-testid="button-watch-demo"
            >
              <Play className="mr-2" size={20} />
              Watch Demo
            </Button>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div className="glassmorphism p-6 rounded-2xl text-center" data-testid="stat-marketers">
              <div className="text-3xl font-bold text-primary mb-2">50K+</div>
              <div className="text-muted-foreground">Active Marketers</div>
            </div>
            <div className="glassmorphism p-6 rounded-2xl text-center" data-testid="stat-revenue">
              <div className="text-3xl font-bold text-primary mb-2">$2M+</div>
              <div className="text-muted-foreground">Revenue Generated</div>
            </div>
            <div className="glassmorphism p-6 rounded-2xl text-center" data-testid="stat-tools">
              <div className="text-3xl font-bold text-primary mb-2">150+</div>
              <div className="text-muted-foreground">AI Tools Reviewed</div>
            </div>
            <div className="glassmorphism p-6 rounded-2xl text-center" data-testid="stat-success">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
