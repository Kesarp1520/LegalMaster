import { Button } from "@/components/ui/button";
import TypingAnimation from "@/components/ui/typing-animation";
import { Link } from "wouter";

export default function HeroSection() {
  const typingTexts = ['Instantly', 'Clearly', 'Simply', 'Effectively'];
  const subtypingTexts = ['Contracts...', 'Agreements...', 'Policies...', 'Simplified.'];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-background via-background to-secondary/30 min-h-screen flex items-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full border border-border bg-card/80 backdrop-blur-sm shadow-sm mb-8">
            <i className="fas fa-magic text-primary mr-2 text-sm"></i>
            <span className="text-sm font-medium text-muted-foreground">AI-Powered Legal Analysis</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-6 tracking-tight">
            Simplify Legal Documents{' '}
            <span className="text-primary">
              <TypingAnimation 
                texts={typingTexts} 
                className="" 
                data-testid="text-typing-hero"
              />
            </span>
          </h1>
          
          <p className="text-xl lg:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Transform complex legal jargon into plain English with AI-powered document analysis. 
            Understand contracts, agreements, and policies in seconds.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              onClick={() => scrollToSection('simplifier')}
              className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover:bg-primary/90 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center group"
              data-testid="button-upload-document"
            >
              <i className="fas fa-upload mr-3 group-hover:scale-110 transition-transform duration-200"></i>
              Upload Document
            </Button>
            <Link href="/laws">
              <Button 
                variant="outline"
                className="border-2 border-primary text-primary px-8 py-4 text-lg font-semibold hover:bg-primary hover:text-primary-foreground rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center group"
                data-testid="button-explore-laws"
              >
                <i className="fas fa-gavel mr-3 group-hover:scale-110 transition-transform duration-200"></i>
                Explore Laws
              </Button>
            </Link>
          </div>

          {/* Features highlight */}
          <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center">
              <i className="fas fa-check-circle text-green-500 mr-2"></i>
              Instant AI Analysis
            </div>
            <div className="flex items-center">
              <i className="fas fa-check-circle text-green-500 mr-2"></i>
              Plain English Summaries
            </div>
            <div className="flex items-center">
              <i className="fas fa-check-circle text-green-500 mr-2"></i>
              Legal Database Search
            </div>
          </div>
          
          <div className="mt-8 text-base text-muted-foreground italic">
            <TypingAnimation 
              texts={subtypingTexts} 
              className="" 
              data-testid="text-typing-subtext"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
