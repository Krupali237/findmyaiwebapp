import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Menu, X, Rocket, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/search/search-bar";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";

export default function NavBar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/explore", label: "Explore" },
    { href: "/categories", label: "Categories" },
    { href: "/daily-picks", label: "Daily Picks" },
    { href: "/workflow-builder", label: "Workflows" },
    { href: "/best-choice", label: "Best Choice" },
    { href: "/compare", label: "Compare" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-serif font-bold text-xl tracking-tight text-primary">
            <Sparkles className="w-5 h-5" />
            <span>FindMyAI</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`transition-colors hover:text-primary ${location === link.href ? 'text-primary' : 'text-muted-foreground'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="w-64 justify-start text-muted-foreground">
                <Search className="w-4 h-4 mr-2" />
                Search tools...
              </Button>
            </DialogTrigger>
            <DialogContent className="p-0 border-none max-w-2xl bg-transparent shadow-none">
              <DialogTitle className="sr-only">Search Tools</DialogTitle>
              <SearchBar autoFocus onSelect={() => {}} />
            </DialogContent>
          </Dialog>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon">
                <Search className="w-5 h-5" />
              </Button>
            </DialogTrigger>
            <DialogContent className="p-0 border-none bg-transparent shadow-none">
              <DialogTitle className="sr-only">Search Tools</DialogTitle>
              <SearchBar autoFocus onSelect={() => {}} />
            </DialogContent>
          </Dialog>
          <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-background px-4 py-4 space-y-4">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`block text-sm font-medium transition-colors ${location === link.href ? 'text-primary' : 'text-muted-foreground'}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
