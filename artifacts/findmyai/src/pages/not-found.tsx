import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { SearchX, Home, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/search/search-bar";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-lg"
      >
        <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-6">
          <SearchX className="w-10 h-10 text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-bold font-serif mb-3">Page not found</h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          The page you're looking for doesn't exist. Maybe you were trying to find an AI tool?
          Try searching below.
        </p>
        <div className="mb-6">
          <SearchBar placeholder="Search AI tools..." />
        </div>
        <div className="flex gap-3 justify-center">
          <Link href="/">
            <Button variant="outline">
              <Home className="w-4 h-4 mr-2" /> Go home
            </Button>
          </Link>
          <Link href="/explore">
            <Button>
              <Compass className="w-4 h-4 mr-2" /> Explore tools
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
