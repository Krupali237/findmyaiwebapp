import { useEffect } from "react";
import { useParams, Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Check, X, AlertCircle, Lightbulb, Users, Zap, GitCompare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ToolCard } from "@/components/tools/tool-card";
import { getToolBySlug, getRelatedTools } from "@/lib/data";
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
  const hue = (name.charCodeAt(0) * 47 + (name.charCodeAt(1) || 0) * 13) % 360;
  return `hsl(${hue}, 65%, 52%)`;
}

export default function ToolDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();
  const tool = getToolBySlug(slug ?? "");
  const related = tool ? getRelatedTools(tool, 4) : [];

  useEffect(() => {
    if (tool) {
      document.title = `${tool.name} — FindMyAI`;
    }
  }, [tool]);

  if (!tool) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold font-serif mb-4">Tool not found</h1>
        <Link href="/explore">
          <Button variant="outline"><ArrowLeft className="w-4 h-4 mr-2" /> Browse all tools</Button>
        </Link>
      </div>
    );
  }

  const catLabel = CATEGORIES.find((c) => c.id === tool.category)?.label ?? tool.category;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-muted/30 border-b py-10 px-4">
        <div className="container mx-auto max-w-5xl">
          <Link href="/explore">
            <Button variant="ghost" size="sm" className="mb-6 -ml-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4 mr-1" /> All Tools
            </Button>
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-5"
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white flex-shrink-0 shadow-md"
              style={{ background: toolColor(tool.name) }}
            >
              {tool.name[0]}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h1 className="text-3xl font-bold font-serif">{tool.name}</h1>
                {tool.featured && (
                  <Badge className="bg-primary text-primary-foreground text-xs">Featured</Badge>
                )}
              </div>
              <p className="text-lg text-muted-foreground mb-4">{tool.tagline}</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className={CATEGORY_COLORS[tool.category] ?? ""}>
                  {catLabel}
                </Badge>
                <Badge variant="secondary" className={PRICING_COLORS[tool.pricing] ?? ""}>
                  {PRICING_LABELS[tool.pricing]}
                </Badge>
                <Badge variant="secondary">
                  {LEARNING_CURVE_LABELS[tool.learningCurve]}
                </Badge>
                <Badge variant="secondary" className="text-muted-foreground">
                  Popularity: {tool.popularity}/100
                </Badge>
              </div>
            </div>
            <div className="flex flex-col gap-2 flex-shrink-0">
              <Button asChild data-testid={`link-visit-website-${tool.id}`}>
                <a href={tool.website} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" /> Visit Website
                </a>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLocation(`/compare?tools=${tool.id}`)}
                data-testid={`button-compare-${tool.id}`}
              >
                <GitCompare className="w-4 h-4 mr-2" /> Compare
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <h2 className="text-lg font-semibold font-serif mb-3">About {tool.name}</h2>
              <p className="text-muted-foreground leading-relaxed">{tool.description}</p>
            </motion.div>

            {/* Why it matters */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <Card className="p-5 bg-primary/5 border-primary/20">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-1">Why it matters</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{tool.whyItMatters}</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Use cases */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <h2 className="text-lg font-semibold font-serif mb-3">Key Use Cases</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {tool.useCases.map((uc, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 rounded-lg px-3 py-2">
                    <Zap className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                    {uc}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* When to use / when not */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              <div className="grid sm:grid-cols-2 gap-4">
                <Card className="p-5 border-green-200 dark:border-green-900">
                  <div className="flex items-center gap-2 mb-3">
                    <Check className="w-4 h-4 text-green-600" />
                    <h3 className="font-semibold text-sm">When to use</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tool.whenToUse}</p>
                </Card>
                <Card className="p-5 border-orange-200 dark:border-orange-900">
                  <div className="flex items-center gap-2 mb-3">
                    <X className="w-4 h-4 text-orange-600" />
                    <h3 className="font-semibold text-sm">When NOT to use</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tool.whenNotToUse}</p>
                </Card>
              </div>
            </motion.div>

            {/* Best workflow combos */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <h2 className="text-lg font-semibold font-serif mb-3">Best Workflow Combinations</h2>
              <div className="space-y-2">
                {tool.bestWorkflowCombinations.map((combo, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm bg-muted/50 rounded-lg px-3 py-2.5">
                    <span className="text-primary font-medium mr-1">→</span>
                    <span className="text-muted-foreground">{combo}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Limitations */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <h2 className="text-lg font-semibold font-serif mb-3">Limitations to Know</h2>
              <div className="space-y-2">
                {tool.limitations.map((lim, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <AlertCircle className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
                    {lim}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Ideal user */}
            <Card className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-sm">Ideal for</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{tool.idealUser}</p>
            </Card>

            {/* Quick stats */}
            <Card className="p-5">
              <h3 className="font-semibold text-sm mb-4">At a glance</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Pricing</span>
                  <Badge variant="secondary" className={PRICING_COLORS[tool.pricing] ?? ""}>
                    {PRICING_LABELS[tool.pricing]}
                  </Badge>
                </div>
                <Separator />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Learning curve</span>
                  <span className="font-medium capitalize">{tool.learningCurve}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Category</span>
                  <Badge variant="secondary" className={CATEGORY_COLORS[tool.category] ?? ""}>
                    {catLabel}
                  </Badge>
                </div>
                <Separator />
                <div className="text-sm">
                  <span className="text-muted-foreground">Popularity</span>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span>{tool.popularity}/100</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full bg-primary"
                        style={{ width: `${tool.popularity}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Tags */}
            <Card className="p-5">
              <h3 className="font-semibold text-sm mb-3">Tags</h3>
              <div className="flex flex-wrap gap-1.5">
                {tool.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                ))}
              </div>
            </Card>

            {/* Role fit */}
            <Card className="p-5">
              <h3 className="font-semibold text-sm mb-3">Good fit for</h3>
              <div className="flex flex-wrap gap-1.5">
                {tool.roleFit.map((role) => (
                  <Link key={role} href={`/explore?role=${role}`}>
                    <Badge variant="outline" className="text-xs cursor-pointer hover:bg-accent capitalize">
                      {role.replace(/-/g, " ")}
                    </Badge>
                  </Link>
                ))}
              </div>
            </Card>

            <Button asChild className="w-full" data-testid={`link-visit-${tool.id}-sidebar`}>
              <a href={tool.website} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" /> Visit {tool.name}
              </a>
            </Button>
          </div>
        </div>

        {/* Related tools */}
        {related.length > 0 && (
          <div className="mt-16 pt-8 border-t">
            <h2 className="text-xl font-bold font-serif mb-6">Related Tools</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((t, i) => (
                <ToolCard key={t.id} tool={t} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
