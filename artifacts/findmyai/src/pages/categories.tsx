import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getToolsByCategory } from "@/lib/data";
import { CATEGORIES } from "@/types";

const CAT_ICONS: Record<string, string> = {
  "ui-ux": "🎨",
  frontend: "💻",
  backend: "🖥️",
  testing: "🧪",
  productivity: "⚡",
  writing: "✍️",
  research: "🔍",
  automation: "🤖",
  marketing: "📢",
  startup: "🚀",
  education: "🎓",
};

const CAT_BG: Record<string, string> = {
  "ui-ux": "from-pink-500/10 to-rose-500/5",
  frontend: "from-blue-500/10 to-indigo-500/5",
  backend: "from-emerald-500/10 to-teal-500/5",
  testing: "from-amber-500/10 to-yellow-500/5",
  productivity: "from-violet-500/10 to-purple-500/5",
  writing: "from-cyan-500/10 to-sky-500/5",
  research: "from-indigo-500/10 to-blue-500/5",
  automation: "from-orange-500/10 to-red-500/5",
  marketing: "from-rose-500/10 to-pink-500/5",
  startup: "from-purple-500/10 to-violet-500/5",
  education: "from-teal-500/10 to-emerald-500/5",
};

export default function CategoriesPage() {
  useEffect(() => {
    document.title = "Browse Categories — FindMyAI";
  }, []);

  return (
    <div className="min-h-screen">
      <div className="bg-muted/30 border-b py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold font-serif mb-2">Browse by Category</h1>
          <p className="text-muted-foreground">Every tool in its right place — 11 categories covering your entire workflow</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat, i) => {
            const categoryTools = getToolsByCategory(cat.id);
            const topTools = categoryTools.slice(0, 3);
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link href={`/categories/${cat.id}`} data-testid={`card-category-${cat.id}`}>
                  <Card className={`p-6 h-full hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group bg-gradient-to-br ${CAT_BG[cat.id] ?? ""}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{CAT_ICONS[cat.id]}</div>
                        <div>
                          <h2 className="font-semibold text-base group-hover:text-primary transition-colors">
                            {cat.label}
                          </h2>
                          <Badge variant="secondary" className="text-xs mt-0.5">
                            {categoryTools.length} tools
                          </Badge>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{cat.description}</p>
                    {topTools.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {topTools.map((tool) => (
                          <span key={tool.id} className="text-xs bg-background/60 border border-border rounded-md px-2 py-0.5 font-medium">
                            {tool.name}
                          </span>
                        ))}
                        {categoryTools.length > 3 && (
                          <span className="text-xs text-muted-foreground px-1">+{categoryTools.length - 3} more</span>
                        )}
                      </div>
                    )}
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
