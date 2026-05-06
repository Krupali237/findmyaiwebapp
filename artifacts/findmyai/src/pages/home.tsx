import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Layers, GitCompare, Sparkles, Star, Users, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SearchBar } from "@/components/search/search-bar";
import { ToolCard } from "@/components/tools/tool-card";
import { getFeaturedTools, getDailyPicks, getToolsByRole } from "@/lib/data";
import { CATEGORIES, ROLES } from "@/types";
import type { Role } from "@/types";

const FEATURE_HIGHLIGHTS = [
  { icon: Zap, title: "40+ AI Tools", description: "Curated and reviewed by real builders" },
  { icon: Layers, title: "11 Categories", description: "From design to backend to marketing" },
  { icon: GitCompare, title: "Smart Comparison", description: "Side-by-side tool analysis" },
  { icon: Sparkles, title: "Daily Picks", description: "Fresh recommendations every day" },
];

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [selectedRole, setSelectedRole] = useState<Role>("founder");
  const featuredTools = getFeaturedTools().slice(0, 6);
  const dailyPicks = getDailyPicks(undefined, 3);
  const roleTools = getToolsByRole(selectedRole).slice(0, 4);

  useEffect(() => {
    document.title = "FindMyAI — Discover the Best AI Tools for Your Workflow";
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 pt-20 pb-24 px-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none" />
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Badge variant="secondary" className="mb-6 bg-primary/10 text-primary border-primary/20 px-3 py-1">
              <Star className="w-3 h-3 mr-1.5 fill-current" />
              40+ hand-picked AI tools
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold font-serif tracking-tight text-foreground mb-6 leading-tight">
              Find the right AI tool{" "}
              <span className="text-primary">for your workflow</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Not just a list. A curated guide that tells you <em>when</em> to use each tool,{" "}
              <em>why</em> it matters, and <em>how</em> it fits with everything else.
            </p>
            <div className="max-w-xl mx-auto mb-6">
              <SearchBar placeholder="Search ChatGPT, Figma, Cursor, Midjourney..." />
            </div>
            <div className="flex flex-wrap gap-2 justify-center text-sm text-muted-foreground">
              <span>Popular:</span>
              {["chatgpt", "cursor", "figma", "v0", "claude"].map((slug) => (
                <button
                  key={slug}
                  onClick={() => setLocation(`/tools/${slug}`)}
                  className="text-primary hover:underline capitalize"
                  data-testid={`link-popular-${slug}`}
                >
                  {slug === "chatgpt" ? "ChatGPT" : slug === "v0" ? "v0" : slug.charAt(0).toUpperCase() + slug.slice(1)}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature highlights */}
      <section className="border-y bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {FEATURE_HIGHLIGHTS.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-sm">{f.title}</div>
                  <div className="text-xs text-muted-foreground">{f.description}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured tools */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold font-serif">Featured Tools</h2>
            <p className="text-muted-foreground text-sm mt-1">The most impactful tools in the ecosystem right now</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setLocation("/explore")} data-testid="link-explore-all">
            Explore all <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredTools.map((tool, i) => (
            <ToolCard key={tool.id} tool={tool} index={i} />
          ))}
        </div>
      </section>

      {/* Role-based discovery */}
      <section className="bg-muted/30 border-y py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-2xl font-bold font-serif mb-2">Tools for your role</h2>
            <p className="text-muted-foreground text-sm">See what other people in your position are using</p>
          </div>
          <div className="flex flex-wrap gap-2 mb-8">
            {ROLES.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                data-testid={`filter-role-${role.id}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedRole === role.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-background text-muted-foreground hover:text-foreground border border-border"
                }`}
              >
                {role.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {roleTools.map((tool, i) => (
              <ToolCard key={tool.id} tool={tool} index={i} compact />
            ))}
          </div>
          <div className="mt-6 text-center">
            <Button
              variant="outline"
              onClick={() => setLocation("/workflow-builder")}
              data-testid="link-workflow-builder"
            >
              Build a workflow for {ROLES.find((r) => r.id === selectedRole)?.label}s
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Daily picks teaser */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold font-serif flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              Today's Picks
            </h2>
            <p className="text-muted-foreground text-sm mt-1">Fresh recommendations, updated daily</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setLocation("/daily-picks")} data-testid="link-daily-picks">
            See all <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {dailyPicks.map((tool, i) => (
            <ToolCard key={tool.id} tool={tool} index={i} />
          ))}
        </div>
      </section>

      {/* Categories grid */}
      <section className="bg-muted/30 border-y py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold font-serif">Browse by Category</h2>
              <p className="text-muted-foreground text-sm mt-1">11 categories covering every part of your workflow</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => setLocation("/categories")}>
              All categories <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {CATEGORIES.slice(0, 6).map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link href={`/categories/${cat.id}`}>
                  <Card className="p-4 text-center hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group">
                    <div className="text-2xl mb-2">
                      {["🎨", "💻", "🖥️", "🧪", "⚡", "✍️"][i]}
                    </div>
                    <div className="font-medium text-xs text-foreground group-hover:text-primary transition-colors">
                      {cat.label}
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-8 bg-primary text-primary-foreground border-0">
            <BookOpen className="w-8 h-8 mb-4" />
            <h3 className="text-xl font-bold font-serif mb-2">Workflow Builder</h3>
            <p className="text-primary-foreground/80 mb-6 text-sm">
              Get a step-by-step tool guide tailored to your goal and experience level.
            </p>
            <Button
              variant="secondary"
              onClick={() => setLocation("/workflow-builder")}
              data-testid="link-workflow-builder-cta"
            >
              Build your workflow
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Card>
          <Card className="p-8 bg-gradient-to-br from-card to-muted">
            <Users className="w-8 h-8 mb-4 text-primary" />
            <h3 className="text-xl font-bold font-serif mb-2">Best Choice Helper</h3>
            <p className="text-muted-foreground mb-6 text-sm">
              Answer 3 quick questions and get your top 3 tool recommendations.
            </p>
            <Button
              onClick={() => setLocation("/best-choice")}
              data-testid="link-best-choice-cta"
            >
              Find my best tool
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
