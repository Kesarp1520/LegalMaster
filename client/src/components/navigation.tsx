import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="bg-card/95 backdrop-blur-md shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/">
            <div className="flex items-center cursor-pointer group">
              <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-200 mr-3">
                <i className="fas fa-balance-scale text-xl text-primary"></i>
              </div>
              <span className="text-xl font-bold text-foreground">Legal Master</span>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center space-x-1">
            <Link href="/">
              <span className={`px-4 py-2 rounded-md transition-all duration-200 cursor-pointer font-medium ${location === '/' ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-accent'}`}>
                Home
              </span>
            </Link>
            <a href="#simplifier" className="px-4 py-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200 font-medium">
              Document Simplifier
            </a>
            <Link href="/laws">
              <span className={`px-4 py-2 rounded-md transition-all duration-200 cursor-pointer font-medium ${location === '/laws' ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-accent'}`}>
                All Laws
              </span>
            </Link>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ml-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-200" data-testid="button-get-started">
              Get Started
            </Button>
          </div>
          
          <div className="md:hidden">
            <button className="p-2 rounded-md text-foreground hover:bg-accent transition-colors duration-200" data-testid="button-mobile-menu">
              <i className="fas fa-bars text-lg"></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
