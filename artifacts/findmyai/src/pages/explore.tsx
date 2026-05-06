import { useEffect, useState, useMemo } from "react";
import { useLocation } from "wouter";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToolGrid } from "@/components/tools/tool-grid";
import { tools, searchTools } from "@/lib/data";
import { CATEGORIES, ROLES } from "@/types";
import type { ToolCategory, Role } from "@/types";

type PricingFilter = "all" | "free" | "freemium" | "paid";
type CurveFilter = "all" | "beginner" | "intermediate" | "advanced";
type SortBy = "popularity" | "name" | "pricing";

export default function ExplorePage() {
  const [location] = useLocation();
  const urlParams = new URLSearchParams(location.includes("?") ? location.split("?")[1] : "");
  const initialQuery = urlParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<ToolCategory | "all">("all");
  const [pricing, setPricing] = useState<PricingFilter>("all");
  const [curve, setCurve] = useState<CurveFilter>("all");
  const [role, setRole] = useState<Role | "all">("all");
  const [sortBy, setSortBy] = useState<SortBy>("popularity");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    document.title = "Explore AI Tools — FindMyAI";
  }, []);

  const filtered = useMemo(() => {
    let base = query.trim().length > 1
      ? searchTools(query).map((r) => r.tool)
      : [...tools];

    if (category !== "all") base = base.filter((t) => t.category === category);
    if (pricing !== "all") base = base.filter((t) => t.pricing === pricing);
    if (curve !== "all") base = base.filter((t) => t.learningCurve === curve);
    if (role !== "all") base = base.filter((t) => t.roleFit.includes(role as Role));

    if (sortBy === "name") base.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === "pricing") base.sort((a, b) => {
      const order = { free: 0, freemium: 1, paid: 2 };
      return order[a.pricing] - order[b.pricing];
    });
    else base.sort((a, b) => b.popularity - a.popularity);

    return base;
  }, [query, category, pricing, curve, role, sortBy]);

  const activeFilters = [
    category !== "all" && { key: "category", label: CATEGORIES.find((c) => c.id === category)?.label ?? category, clear: () => setCategory("all") },
    pricing !== "all" && { key: "pricing", label: pricing.charAt(0).toUpperCase() + pricing.slice(1), clear: () => setPricing("all") },
    curve !== "all" && { key: "curve", label: curve.charAt(0).toUpperCase() + curve.slice(1), clear: () => setCurve("all") },
    role !== "all" && { key: "role", label: ROLES.find((r) => r.id === role)?.label ?? role, clear: () => setRole("all") },
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  return (
    <div className="min-h-screen">
      <div className="bg-muted/30 border-b py-10 px-4">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold font-serif mb-2">Explore AI Tools</h1>
          <p className="text-muted-foreground mb-6">Browse and filter {tools.length}+ curated AI tools</p>
          <div className="flex gap-3">
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, use case, or technology..."
                className="pl-9 h-10"
                data-testid="input-explore-search"
              />
              {query && (
                <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className={showFilters ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""}
              data-testid="button-toggle-filters"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters {activeFilters.length > 0 && `(${activeFilters.length})`}
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-b bg-card overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">Category</label>
                <Select value={category} onValueChange={(v) => setCategory(v as ToolCategory | "all")}>
                  <SelectTrigger className="h-9 text-sm" data-testid="select-category">
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All categories</SelectItem>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">Pricing</label>
                <Select value={pricing} onValueChange={(v) => setPricing(v as PricingFilter)}>
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue placeholder="Any pricing" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any pricing</SelectItem>
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="freemium">Freemium</SelectItem>
                    <SelectItem value="paid">Paid only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">Learning curve</label>
                <Select value={curve} onValueChange={(v) => setCurve(v as CurveFilter)}>
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue placeholder="Any level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any level</SelectItem>
                    <SelectItem value="beginner">Beginner friendly</SelectItem>
                    <SelectItem value="intermediate">Some learning</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">Role</label>
                <Select value={role} onValueChange={(v) => setRole(v as Role | "all")}>
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue placeholder="All roles" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All roles</SelectItem>
                    {ROLES.map((r) => (
                      <SelectItem key={r.id} value={r.id}>{r.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">Sort by</label>
                <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortBy)}>
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popularity">Popularity</SelectItem>
                    <SelectItem value="name">Name A-Z</SelectItem>
                    <SelectItem value="pricing">Pricing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 py-8">
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {activeFilters.map((f) => (
              <Badge key={f.key} variant="secondary" className="cursor-pointer gap-1.5" onClick={f.clear}>
                {f.label} <X className="w-3 h-3" />
              </Badge>
            ))}
            <button
              onClick={() => { setCategory("all"); setPricing("all"); setCurve("all"); setRole("all"); }}
              className="text-xs text-muted-foreground hover:text-foreground underline"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{filtered.length}</span> tools
            {query && <> for "<span className="font-medium text-foreground">{query}</span>"</>}
          </p>
        </div>

        <ToolGrid tools={filtered} columns={3} />
      </div>
    </div>
  );
}
