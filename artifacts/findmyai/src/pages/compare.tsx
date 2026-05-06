import { useEffect, useState, useMemo } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Check, AlertCircle, ExternalLink, GitCompare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { tools } from "@/lib/data";
import { CATEGORIES, PRICING_LABELS, LEARNING_CURVE_LABELS, ROLES } from "@/types";
import type { Tool } from "@/types";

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

function toolColor(name: string): string {
  const hue = (name.charCodeAt(0) * 47 + (name.charCodeAt(1) || 0) * 13) % 360;
  return `hsl(${hue}, 65%, 52%)`;
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid" style={{ gridTemplateColumns: "140px repeat(var(--cols), 1fr)", gap: "0" }}>
      <div className="py-4 px-3 text-xs font-medium text-muted-foreground flex items-start pt-4 border-r border-border">
        {label}
      </div>
      {children}
    </div>
  );
}

export default function ComparePage() {
  const [location] = useLocation();
  const urlParams = new URLSearchParams(location.includes("?") ? location.split("?")[1] : "");
  const initialTool = urlParams.get("tools");

  const [selected, setSelected] = useState<Tool[]>(() => {
    if (initialTool) {
      const t = tools.find((t) => t.id === initialTool);
      return t ? [t] : [];
    }
    return [];
  });

  useEffect(() => {
    document.title = "Compare AI Tools — FindMyAI";
  }, []);

  function addTool(id: string) {
    if (selected.length >= 3) return;
    const t = tools.find((t) => t.id === id);
    if (t && !selected.find((s) => s.id === id)) {
      setSelected([...selected, t]);
    }
  }

  function removeTool(id: string) {
    setSelected(selected.filter((t) => t.id !== id));
  }

  const availableToAdd = tools.filter((t) => !selected.find((s) => s.id === t.id));

  const numCols = selected.length || 1;

  return (
    <div className="min-h-screen">
      <div className="bg-muted/30 border-b py-10 px-4">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <GitCompare className="w-6 h-6 text-primary" />
            <h1 className="text-3xl font-bold font-serif">Compare Tools</h1>
          </div>
          <p className="text-muted-foreground">Select up to 3 tools to compare side by side</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Tool selector */}
        <div className="flex flex-wrap gap-3 mb-8">
          {selected.map((tool) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2.5 shadow-sm"
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                style={{ background: toolColor(tool.name) }}
              >
                {tool.name[0]}
              </div>
              <span className="font-medium text-sm">{tool.name}</span>
              <button onClick={() => removeTool(tool.id)} className="text-muted-foreground hover:text-foreground ml-1">
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}

          {selected.length < 3 && (
            <Select onValueChange={addTool}>
              <SelectTrigger
                className="w-auto gap-2 border-dashed h-11 px-4 text-sm text-muted-foreground"
                data-testid="select-add-tool"
              >
                <Plus className="w-4 h-4" />
                <span>Add tool to compare</span>
              </SelectTrigger>
              <SelectContent className="max-h-60">
                {availableToAdd.map((t) => (
                  <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {selected.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <GitCompare className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium mb-2">Select tools to compare</p>
            <p className="text-sm">Choose up to 3 tools using the selector above</p>
          </div>
        ) : (
          <div
            className="overflow-x-auto"
            style={{ "--cols": numCols } as React.CSSProperties}
          >
            {/* Headers */}
            <div
              className="grid border-b border-border sticky top-16 bg-background z-10"
              style={{ gridTemplateColumns: `140px repeat(${numCols}, 1fr)` }}
            >
              <div className="py-4 px-3 border-r border-border" />
              {selected.map((tool) => (
                <div key={tool.id} className="py-4 px-4 text-center border-r border-border last:border-r-0">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white mx-auto mb-2 shadow"
                    style={{ background: toolColor(tool.name) }}
                  >
                    {tool.name[0]}
                  </div>
                  <div className="font-semibold text-sm">{tool.name}</div>
                  <Button asChild variant="ghost" size="sm" className="mt-1 text-xs text-muted-foreground">
                    <a href={tool.website} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-3 h-3 mr-1" /> Website
                    </a>
                  </Button>
                </div>
              ))}
            </div>

            <Card className="overflow-hidden border">
              {/* Tagline */}
              <div className={`grid border-b`} style={{ gridTemplateColumns: `140px repeat(${numCols}, 1fr)` }}>
                <div className="py-4 px-3 text-xs font-medium text-muted-foreground border-r border-border">Tagline</div>
                {selected.map((tool) => (
                  <div key={tool.id} className="py-4 px-4 text-sm text-muted-foreground border-r border-border last:border-r-0 italic">
                    {tool.tagline}
                  </div>
                ))}
              </div>

              {/* Category */}
              <div className={`grid border-b bg-muted/20`} style={{ gridTemplateColumns: `140px repeat(${numCols}, 1fr)` }}>
                <div className="py-4 px-3 text-xs font-medium text-muted-foreground border-r border-border">Category</div>
                {selected.map((tool) => (
                  <div key={tool.id} className="py-4 px-4 border-r border-border last:border-r-0">
                    <Badge variant="secondary" className={`text-xs ${CATEGORY_COLORS[tool.category] ?? ""}`}>
                      {CATEGORIES.find((c) => c.id === tool.category)?.label}
                    </Badge>
                  </div>
                ))}
              </div>

              {/* Pricing */}
              <div className={`grid border-b`} style={{ gridTemplateColumns: `140px repeat(${numCols}, 1fr)` }}>
                <div className="py-4 px-3 text-xs font-medium text-muted-foreground border-r border-border">Pricing</div>
                {selected.map((tool) => (
                  <div key={tool.id} className="py-4 px-4 border-r border-border last:border-r-0">
                    <span className="text-sm font-medium">{PRICING_LABELS[tool.pricing]}</span>
                  </div>
                ))}
              </div>

              {/* Learning curve */}
              <div className={`grid border-b bg-muted/20`} style={{ gridTemplateColumns: `140px repeat(${numCols}, 1fr)` }}>
                <div className="py-4 px-3 text-xs font-medium text-muted-foreground border-r border-border">Learning curve</div>
                {selected.map((tool) => (
                  <div key={tool.id} className="py-4 px-4 border-r border-border last:border-r-0">
                    <span className="text-sm capitalize">{tool.learningCurve}</span>
                  </div>
                ))}
              </div>

              {/* Popularity */}
              <div className={`grid border-b`} style={{ gridTemplateColumns: `140px repeat(${numCols}, 1fr)` }}>
                <div className="py-4 px-3 text-xs font-medium text-muted-foreground border-r border-border">Popularity</div>
                {selected.map((tool) => (
                  <div key={tool.id} className="py-4 px-4 border-r border-border last:border-r-0">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-muted rounded-full h-1.5">
                        <div className="h-1.5 rounded-full bg-primary" style={{ width: `${tool.popularity}%` }} />
                      </div>
                      <span className="text-xs text-muted-foreground">{tool.popularity}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Best for */}
              <div className={`grid border-b bg-muted/20`} style={{ gridTemplateColumns: `140px repeat(${numCols}, 1fr)` }}>
                <div className="py-4 px-3 text-xs font-medium text-muted-foreground border-r border-border">Best for</div>
                {selected.map((tool) => (
                  <div key={tool.id} className="py-4 px-4 border-r border-border last:border-r-0">
                    <div className="flex flex-wrap gap-1">
                      {tool.roleFit.slice(0, 3).map((r) => (
                        <Badge key={r} variant="secondary" className="text-xs capitalize">{r.replace(/-/g, " ")}</Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Use cases */}
              <div className={`grid border-b`} style={{ gridTemplateColumns: `140px repeat(${numCols}, 1fr)` }}>
                <div className="py-4 px-3 text-xs font-medium text-muted-foreground border-r border-border">Top use cases</div>
                {selected.map((tool) => (
                  <div key={tool.id} className="py-4 px-4 border-r border-border last:border-r-0">
                    <ul className="space-y-1">
                      {tool.useCases.slice(0, 4).map((uc, i) => (
                        <li key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Check className="w-3 h-3 text-green-500 flex-shrink-0" /> {uc}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Limitations */}
              <div className={`grid`} style={{ gridTemplateColumns: `140px repeat(${numCols}, 1fr)` }}>
                <div className="py-4 px-3 text-xs font-medium text-muted-foreground border-r border-border">Limitations</div>
                {selected.map((tool) => (
                  <div key={tool.id} className="py-4 px-4 border-r border-border last:border-r-0">
                    <ul className="space-y-1">
                      {tool.limitations.slice(0, 3).map((lim, i) => (
                        <li key={i} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <AlertCircle className="w-3 h-3 text-orange-400 flex-shrink-0" /> {lim}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
