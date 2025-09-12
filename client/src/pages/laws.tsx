import Navigation from "@/components/navigation";
import LawSearch from "@/components/law-search";
import LawCategories from "@/components/law-categories";

export default function Laws() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">All Laws</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Search and explore comprehensive legal database with AI-powered explanations.
            </p>
          </div>

          <LawSearch />
          <LawCategories />
        </div>
      </section>
    </div>
  );
}
