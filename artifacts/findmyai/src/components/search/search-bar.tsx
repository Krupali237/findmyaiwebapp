import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { Search, X, Zap, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { searchTools } from "@/lib/data";
import { CATEGORIES } from "@/types";
import type { Tool } from "@/types";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORY_COLORS: Record<string, string> = {
  "ui-ux": "bg-pink-100 text-pink-700",
  frontend: "bg-blue-100 text-blue-700",
  backend: "bg-emerald-100 text-emerald-700",
  testing: "bg-amber-100 text-amber-700",
  productivity: "bg-violet-100 text-violet-700",
  writing: "bg-cyan-100 text-cyan-700",
  research: "bg-indigo-100 text-indigo-700",
  automation: "bg-orange-100 text-orange-700",
  marketing: "bg-rose-100 text-rose-700",
  startup: "bg-purple-100 text-purple-700",
  education: "bg-teal-100 text-teal-700",
};

interface SearchBarProps {
  autoFocus?: boolean;
  onSelect?: (tool: Tool) => void;
  className?: string;
  placeholder?: string;
}

export function SearchBar({ autoFocus, onSelect, className, placeholder }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ReturnType<typeof searchTools>>([]);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    if (query.trim().length > 1) {
      const r = searchTools(query);
      setResults(r.slice(0, 8));
    } else {
      setResults([]);
    }
  }, [query]);

  function handleSelect(tool: Tool) {
    setQuery("");
    setResults([]);
    if (onSelect) onSelect(tool);
    setLocation(`/tools/${tool.slug}`);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      setQuery("");
      setResults([]);
    }
    if (e.key === "Enter" && results.length > 0) {
      handleSelect(results[0].tool);
    }
  }

  const showDropdown = focused && (results.length > 0 || query.length > 1);

  return (
    <div className={`relative w-full ${className ?? ""}`}>
      <div className="relative flex items-center">
        <Search className="absolute left-4 w-4 h-4 text-muted-foreground pointer-events-none z-10" />
        <Input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder ?? "Search 40+ AI tools..."}
          className="pl-10 pr-10 h-12 text-base bg-background border-border shadow-sm rounded-xl"
          data-testid="input-search"
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setResults([]); }}
            className="absolute right-4 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 left-0 right-0 z-50 bg-popover border border-border rounded-xl shadow-xl overflow-hidden"
          >
            {results.length === 0 && query.length > 1 ? (
              <div className="px-4 py-6 text-center text-muted-foreground text-sm">
                No tools found for "{query}"
              </div>
            ) : (
              <div>
                <div className="px-4 py-2 text-xs text-muted-foreground font-medium border-b">
                  {results.length} results
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {results.map(({ tool }, i) => {
                    const catLabel = CATEGORIES.find((c) => c.id === tool.category)?.label ?? tool.category;
                    return (
                      <motion.button
                        key={tool.id}
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                        onMouseDown={() => handleSelect(tool)}
                        className="w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-accent transition-colors"
                        data-testid={`search-result-${tool.id}`}
                      >
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                          style={{ background: `hsl(${(tool.name.charCodeAt(0) * 37) % 360}, 65%, 50%)` }}
                        >
                          {tool.name[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm text-foreground truncate">{tool.name}</div>
                          <div className="text-xs text-muted-foreground truncate">{tool.tagline}</div>
                        </div>
                        <Badge variant="secondary" className={`text-xs flex-shrink-0 ${CATEGORY_COLORS[tool.category] ?? ""}`}>
                          {catLabel}
                        </Badge>
                      </motion.button>
                    );
                  })}
                </div>
                {results.length > 0 && (
                  <button
                    onMouseDown={() => { setLocation(`/explore?q=${encodeURIComponent(query)}`); setQuery(""); }}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm text-primary hover:bg-accent border-t transition-colors font-medium"
                  >
                    <span className="flex items-center gap-2"><Zap className="w-4 h-4" /> Search all results for "{query}"</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
