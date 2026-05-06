import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Sparkles, CheckCircle, ArrowRight, BookOpen, Zap, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { tools, workflows } from "@/lib/data";
import { CATEGORIES } from "@/types";

const PRINCIPLES = [
  {
    title: "Curation over aggregation",
    description: "We don't list every AI tool that exists. We select tools that are genuinely excellent at what they do, actively maintained, and used by real practitioners.",
  },
  {
    title: "Context over specs",
    description: "A pricing table doesn't tell you when to use a tool. We focus on workflow context — when to reach for it, when to avoid it, and how it fits with everything else.",
  },
  {
    title: "Honest about trade-offs",
    description: "Every tool has limitations. We call them out clearly. An over-hyped tool recommendation that fails you is worse than no recommendation at all.",
  },
  {
    title: "Built for real workflows",
    description: "Tools don't exist in isolation. Our workflow guides and combination suggestions reflect how practitioners actually use these tools together.",
  },
];

const SELECTION_CRITERIA = [
  "Actively developed and maintained",
  "Used by real practitioners in production",
  "Meaningfully different from existing categories",
  "Accessible to the roles we serve",
  "Has a clear, defensible use case",
];

const STATS = [
  { value: `${tools.length}+`, label: "Curated tools" },
  { value: `${CATEGORIES.length}`, label: "Categories" },
  { value: `${workflows.length}`, label: "Workflow guides" },
  { value: "Daily", label: "Pick rotations" },
];

export default function AboutPage() {
  useEffect(() => {
    document.title = "About FindMyAI — Our Mission and Method";
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary/10 via-background to-background border-b py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">About us</Badge>
            </div>
            <h1 className="text-4xl font-bold font-serif mb-4 leading-tight">
              Not a directory. A guide.
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              There are hundreds of AI tools. Most lists just dump them all in a table.
              We believe you deserve more than that — you deserve a trusted guide that tells you
              <em> which</em> tool to use, <em>when</em> to use it, and <em>why</em> it matters.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-14 max-w-3xl">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="p-5 text-center">
                <div className="text-3xl font-bold font-serif text-primary mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground font-medium">{stat.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Mission */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold font-serif mb-4">Why we built this</h2>
          <div className="prose prose-neutral max-w-none text-muted-foreground space-y-4 leading-relaxed text-sm">
            <p>
              The AI tool landscape is moving fast. Every week there are new tools claiming to be the best
              at everything. Most reviews are shallow — they list features without explaining who should
              actually use them or how they fit into a real workflow.
            </p>
            <p>
              We built FindMyAI because we were tired of spending 30 minutes researching a tool only to
              discover it wasn't right for our situation. We wanted the kind of advice you'd get from a
              senior engineer or designer who had tried everything — specific, honest, and grounded in
              real use cases.
            </p>
            <p>
              So we built it. A curated, opinionated guide to the best AI tools — organized by role,
              workflow, and use case. With honest assessments of when to use each tool and when not to.
            </p>
          </div>
        </motion.section>

        <Separator className="mb-12" />

        {/* Principles */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold font-serif mb-6">Our principles</h2>
          <div className="space-y-5">
            {PRINCIPLES.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.08 }}
                className="flex gap-4"
              >
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-primary">{i + 1}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <Separator className="mb-12" />

        {/* Selection criteria */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold font-serif mb-2">How tools are selected</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Every tool in FindMyAI passes a manual evaluation against these criteria:
          </p>
          <div className="space-y-3">
            {SELECTION_CRITERIA.map((c, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                <span className="text-muted-foreground">{c}</span>
              </div>
            ))}
          </div>
        </motion.section>

        <Separator className="mb-12" />

        {/* Workflow methodology */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold font-serif mb-4">Our workflow methodology</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            The workflows in FindMyAI are built from observing how real practitioners — developers, designers,
            founders, and marketers — actually structure their work with AI tools.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Each workflow is structured in phases: ideation, creation, iteration, and deployment. At each
            phase, we recommend the most appropriate tool and explain <em>why</em> — not just what it does,
            but why it fits that moment in the process better than the alternatives.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The best tool combinations emerge from understanding each tool's strengths and weaknesses in context.
            That's why every workflow includes specific notes on tool interoperability — how output from one
            tool feeds naturally into the next.
          </p>
        </motion.section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="p-8 bg-primary text-primary-foreground border-0">
            <div className="flex items-start justify-between">
              <div>
                <Sparkles className="w-8 h-8 mb-4" />
                <h3 className="text-xl font-bold font-serif mb-2">Ready to find your tools?</h3>
                <p className="text-primary-foreground/80 text-sm mb-6 max-w-sm">
                  Start with the Workflow Builder for a guided experience, or browse directly by category.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/workflow-builder">
                    <Button variant="secondary">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Workflow Builder
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/explore">
                    <Button variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10">
                      <Zap className="w-4 h-4 mr-2" />
                      Explore all tools
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
