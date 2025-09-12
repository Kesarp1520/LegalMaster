import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import DocumentSimplifier from "@/components/document-simplifier";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <DocumentSimplifier />
      
      {/* Features Section */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Why Choose Legal Master?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Advanced AI technology meets legal expertise to make law accessible to everyone. 
              Transform your legal document experience today.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group">
              <div className="bg-card rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-border hover:border-primary/20 h-full">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <i className="fas fa-robot text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4 text-center">AI-Powered Analysis</h3>
                <p className="text-muted-foreground text-center leading-relaxed">Advanced language models break down complex legal text into simple, understandable language.</p>
              </div>
            </div>

            <div className="group">
              <div className="bg-card rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-border hover:border-primary/20 h-full">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <i className="fas fa-clock text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4 text-center">Instant Results</h3>
                <p className="text-muted-foreground text-center leading-relaxed">Get document summaries and legal explanations in seconds, not hours.</p>
              </div>
            </div>

            <div className="group">
              <div className="bg-card rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-border hover:border-primary/20 h-full">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <i className="fas fa-shield-alt text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4 text-center">Secure & Private</h3>
                <p className="text-muted-foreground text-center leading-relaxed">Your documents are processed securely with enterprise-grade privacy protection.</p>
              </div>
            </div>

            <div className="group">
              <div className="bg-card rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-border hover:border-primary/20 h-full">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <i className="fas fa-highlight text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4 text-center">Smart Highlighting</h3>
                <p className="text-muted-foreground text-center leading-relaxed">Automatically identifies key obligations, risks, and deadlines in your documents.</p>
              </div>
            </div>

            <div className="group">
              <div className="bg-card rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-border hover:border-primary/20 h-full">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <i className="fas fa-search text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4 text-center">Comprehensive Search</h3>
                <p className="text-muted-foreground text-center leading-relaxed">Search through thousands of laws and get instant AI explanations.</p>
              </div>
            </div>

            <div className="group">
              <div className="bg-card rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-border hover:border-primary/20 h-full">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <i className="fas fa-mobile-alt text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4 text-center">Mobile Friendly</h3>
                <p className="text-muted-foreground text-center leading-relaxed">Access legal help anywhere, anytime with our responsive design.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <i className="fas fa-balance-scale text-2xl text-primary mr-3"></i>
                <span className="text-xl font-bold text-foreground">Legal Master</span>
              </div>
              <p className="text-muted-foreground">Making legal documents accessible to everyone through AI-powered simplification.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Features</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Document Simplifier</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Jargon Explainer</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Law Search</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">AI Analysis</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Legal</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Disclaimer</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Feedback</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Legal Master. All rights reserved. | Powered by AI Technology</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
