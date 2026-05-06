import { Link } from "wouter";
import { motion } from "framer-motion";
import { ExternalLink, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Tool } from "@/types";
import { CATEGORIES, PRICING_LABELS, LEARNING_CURVE_LABELS } from "@/types";

const CATEGORY_COLORS: Record<string, string> = {
  "ui-ux": "bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300",
  frontend: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  backend: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  testing: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  productivity: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  writing: "bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300",
  research: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
  automation: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
  marketing: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
  startup: "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
  education: "bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300",
};

const PRICING_COLORS: Record<string, string> = {
  free: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
  freemium: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
  paid: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
};

function toolColor(name: string): string {
  const hue = (name.charCodeAt(0) * 47 + name.charCodeAt(1 % name.length) * 13) % 360;
  return `hsl(${hue}, 65%, 52%)`;
}

interface ToolCardProps {
  tool: Tool;
  index?: number;
  compact?: boolean;
}

export function ToolCard({ tool, index = 0, compact = false }: ToolCardProps) {
  const catLabel = CATEGORIES.find((c) => c.id === tool.category)?.label ?? tool.category;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
    >
      <Link href={`/tools/${tool.slug}`} data-testid={`card-tool-${tool.id}`}>
        <Card className="h-full p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer border-border group">
          <div className="flex items-start gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0 shadow-sm"
              style={{ background: toolColor(tool.name) }}
            >
              {tool.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm text-foreground truncate group-hover:text-primary transition-colors">
                {tool.name}
              </div>
              <div className={`flex items-center gap-1 ${compact ? "hidden" : ""}`}>
                <Badge variant="secondary" className={`text-xs px-1.5 py-0 ${CATEGORY_COLORS[tool.category] ?? ""}`}>
                  {catLabel}
                </Badge>
              </div>
            </div>
            {tool.featured && (
              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5" title="Featured" />
            )}
          </div>

          <p className="text-xs text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
            {tool.tagline}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex gap-1.5 flex-wrap">
              <Badge variant="secondary" className={`text-xs px-1.5 py-0 ${PRICING_COLORS[tool.pricing] ?? ""}`}>
                {PRICING_LABELS[tool.pricing]}
              </Badge>
              {!compact && (
                <Badge variant="secondary" className="text-xs px-1.5 py-0 capitalize">
                  {tool.learningCurve}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3" />
              <span>{tool.popularity}</span>
            </div>
          </div>

          {!compact && (
            <div className="mt-3 pt-3 border-t border-border">
              <div className="w-full bg-muted rounded-full h-1">
                <div
                  className="h-1 rounded-full bg-primary transition-all"
                  style={{ width: `${tool.popularity}%` }}
                />
              </div>
            </div>
          )}
        </Card>
      </Link>
    </motion.div>
  );
}
