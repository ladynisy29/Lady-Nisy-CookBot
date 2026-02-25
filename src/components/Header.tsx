import { ChefHat, Leaf } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-background/80 border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="relative">
            <ChefHat className="w-8 h-8 text-primary transition-transform group-hover:scale-110" />
            <Leaf className="w-4 h-4 text-accent absolute -bottom-1 -right-1" />
          </div>
          <span className="text-xl font-bold text-foreground">
            Lady Nisy's <span className="text-primary">CookBot</span>
          </span>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <a
            href="#"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            How it works
          </a>
          <a
            href="#"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Browse Recipes
          </a>
          <a
            href="#"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            About
          </a>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Sign in
          </button>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors shadow-soft">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}
