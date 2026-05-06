import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, ExternalLink, Trophy, Medal, Award, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getBestChoice } from "@/lib/data";
import { ROLES } from "@/types";
import type { Tool, Role, ExperienceLevel } from "@/types";
import { CATEGORIES, PRICING_LABELS } from "@/types";
import { Link } from "wouter";

const RANK_ICONS = [Trophy, Medal, Award];
const RANK_LABELS = ["Best Match", "Strong Choice", "Worth Considering"];
const RANK_COLORS = [
  "border-yellow-300 bg-yellow-50 dark:border-yellow-700 dark:bg-yellow-950/30",
  "border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/30",
  "border-amber-200 bg-amber-50/50 dark:border-amber-800 dark:bg-amber-950/20",
];
const RANK_ICON_COLORS = ["text-yellow-500", "text-slate-400", "text-amber-600"];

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

export default function BestChoicePage() {
  const [task, setTask] = useState("");
  const [role, setRole] = useState<Role | "">("");
  const [experience, setExperience] = useState<ExperienceLevel | "">("");
  const [speedFlex, setSpeedFlex] = useState([5]);
  const [results, setResults] = useState<Tool[] | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Best Choice Helper — FindMyAI";
  }, []);

  function handleSubmit() {
    if (!task.trim() || !role || !experience) return;
    const picks = getBestChoice(task, role as Role, experience as ExperienceLevel, speedFlex[0]);
    setResults(picks);
    setSubmitted(true);
  }

  function reset() {
    setTask("");
    setRole("");
    setExperience("");
    setSpeedFlex([5]);
    setResults(null);
    setSubmitted(false);
  }

  const canSubmit = task.trim().length > 3 && role !== "" && experience !== "";

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-br from-primary/10 via-background to-background border-b py-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <h1 className="text-3xl font-bold font-serif">Best Choice Helper</h1>
          </div>
          <p className="text-muted-foreground">Answer 3 quick questions. Get your top 3 AI tool recommendations.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-2xl">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div key="form" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <div className="space-y-8">
                {/* Question 1 */}
                <div>
                  <label className="block font-semibold mb-1 text-sm">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold mr-2">1</span>
                    What are you trying to do?
                  </label>
                  <p className="text-xs text-muted-foreground mb-3 ml-8">
                    Describe your task, goal, or problem as specifically as you can.
                  </p>
                  <Textarea
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="e.g. I want to build a landing page for my SaaS without coding..."
                    className="resize-none"
                    rows={3}
                    data-testid="input-task"
                  />
                </div>

                {/* Question 2 */}
                <div>
                  <label className="block font-semibold mb-1 text-sm">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold mr-2">2</span>
                    What's your role?
                  </label>
                  <p className="text-xs text-muted-foreground mb-3 ml-8">
                    Helps us match tools to your background and skill set.
                  </p>
                  <Select value={role} onValueChange={(v) => setRole(v as Role)}>
                    <SelectTrigger className="h-10" data-testid="select-role">
                      <SelectValue placeholder="Select your role..." />
                    </SelectTrigger>
                    <SelectContent>
                      {ROLES.map((r) => (
                        <SelectItem key={r.id} value={r.id}>{r.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Question 3 */}
                <div>
                  <label className="block font-semibold mb-1 text-sm">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold mr-2">3</span>
                    Speed vs. flexibility?
                  </label>
                  <p className="text-xs text-muted-foreground mb-3 ml-8">
                    Do you want results fast (simpler tools), or maximum control (more complex but powerful)?
                  </p>
                  <Select value={experience} onValueChange={(v) => setExperience(v as ExperienceLevel)}>
                    <SelectTrigger className="h-10 mb-4" data-testid="select-experience">
                      <SelectValue placeholder="Your experience level..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner — prefer simple, fast tools</SelectItem>
                      <SelectItem value="intermediate">Intermediate — comfortable with complexity</SelectItem>
                      <SelectItem value="advanced">Advanced — want full control</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="space-y-3 ml-0">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Speed (quick results)</span>
                      <span>Flexibility (max control)</span>
                    </div>
                    <Slider
                      value={speedFlex}
                      onValueChange={setSpeedFlex}
                      min={0}
                      max={10}
                      step={1}
                      className="w-full"
                      data-testid="slider-speed-flex"
                    />
                    <div className="text-center text-xs text-muted-foreground">
                      {speedFlex[0] <= 3 ? "Prioritizing speed and simplicity" :
                       speedFlex[0] >= 7 ? "Prioritizing power and flexibility" :
                       "Balanced — good mix of both"}
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleSubmit}
                  disabled={!canSubmit}
                  className="w-full h-12 text-base"
                  data-testid="button-get-recommendations"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Find my best tools
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold font-serif">Your Top Picks</h2>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    Based on: "<span className="italic text-foreground">{task}</span>"
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={reset} data-testid="button-start-over">
                  <RotateCcw className="w-4 h-4 mr-2" /> Start over
                </Button>
              </div>

              {results && results.length > 0 ? (
                <div className="space-y-4">
                  {results.map((tool, i) => {
                    const RankIcon = RANK_ICONS[i];
                    const catLabel = CATEGORIES.find((c) => c.id === tool.category)?.label ?? tool.category;
                    return (
                      <motion.div
                        key={tool.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.15 }}
                      >
                        <Card className={`p-5 border-2 ${RANK_COLORS[i]}`}>
                          <div className="flex items-start gap-4">
                            <div className="flex flex-col items-center gap-1">
                              <RankIcon className={`w-6 h-6 ${RANK_ICON_COLORS[i]}`} />
                              <span className="text-xs font-medium text-muted-foreground">{RANK_LABELS[i]}</span>
                            </div>
                            <div className="flex items-center gap-3 flex-shrink-0">
                              <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white shadow-sm"
                                style={{ background: toolColor(tool.name) }}
                              >
                                {tool.name[0]}
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold text-base">{tool.name}</h3>
                                <Badge variant="secondary" className={`text-xs ${CATEGORY_COLORS[tool.category] ?? ""}`}>
                                  {catLabel}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-3">{tool.tagline}</p>
                              <p className="text-xs text-muted-foreground leading-relaxed bg-background/70 rounded-lg p-3 border">
                                {tool.whyItMatters}
                              </p>
                              <div className="flex items-center gap-3 mt-3">
                                <Badge variant="secondary" className="text-xs">{PRICING_LABELS[tool.pricing]}</Badge>
                                <Badge variant="secondary" className="text-xs capitalize">{tool.learningCurve}</Badge>
                                <div className="flex gap-2 ml-auto">
                                  <Link href={`/tools/${tool.slug}`}>
                                    <Button variant="outline" size="sm" className="text-xs" data-testid={`link-tool-detail-${tool.id}`}>
                                      Learn more
                                    </Button>
                                  </Link>
                                  <Button asChild size="sm" className="text-xs">
                                    <a href={tool.website} target="_blank" rel="noopener noreferrer">
                                      <ExternalLink className="w-3 h-3 mr-1" /> Try it
                                    </a>
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <Card className="p-8 text-center">
                  <p className="text-muted-foreground">No strong matches found. Try a different description.</p>
                  <Button variant="outline" onClick={reset} className="mt-4">Try again</Button>
                </Card>
              )}

              <Card className="mt-8 p-5 bg-muted/40">
                <p className="text-sm text-muted-foreground">
                  Want a complete step-by-step guide?{" "}
                  <Link href="/workflow-builder">
                    <span className="text-primary hover:underline font-medium cursor-pointer">Try the Workflow Builder</span>
                  </Link>{" "}
                  — it maps out exactly which tools to use at each stage of your process.
                </p>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
