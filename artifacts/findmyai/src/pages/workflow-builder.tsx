import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, BookOpen, CheckCircle, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { WorkflowStepCard } from "@/components/workflows/workflow-step-card";
import { workflows } from "@/lib/data";
import { ROLES } from "@/types";
import type { Role, ExperienceLevel, Workflow } from "@/types";

const GOALS = [
  { id: "landing-page", label: "Build a landing page", icon: "🌐" },
  { id: "saas-mvp", label: "Build a SaaS MVP", icon: "🚀" },
  { id: "debugging", label: "Debug React code", icon: "🐛" },
  { id: "studying", label: "Study for an exam", icon: "📚" },
  { id: "content-marketing", label: "Build a content strategy", icon: "📢" },
  { id: "ui-design", label: "Design a UI component", icon: "🎨" },
  { id: "api-development", label: "Build a REST API", icon: "🔌" },
  { id: "social-content", label: "Create social content", icon: "📱" },
];

const EXPERIENCE_LEVELS: { id: ExperienceLevel; label: string; description: string }[] = [
  { id: "beginner", label: "Beginner", description: "New to this area, prefer simple tools" },
  { id: "intermediate", label: "Intermediate", description: "Comfortable with the basics, ready to go deeper" },
  { id: "advanced", label: "Advanced", description: "Experienced, want maximum power and flexibility" },
];

const DIFFICULTY_COLORS: Record<string, string> = {
  beginner: "bg-green-100 text-green-700",
  intermediate: "bg-amber-100 text-amber-700",
  advanced: "bg-rose-100 text-rose-700",
};

export default function WorkflowBuilderPage() {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<string | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [experience, setExperience] = useState<ExperienceLevel | null>(null);
  const [result, setResult] = useState<Workflow | null>(null);

  useEffect(() => {
    document.title = "Workflow Builder — FindMyAI";
  }, []);

  function findWorkflow() {
    const match = workflows.find((w) => w.goal === goal) ?? workflows[0];
    setResult(match);
    setStep(4);
  }

  function reset() {
    setStep(1);
    setGoal(null);
    setRole(null);
    setExperience(null);
    setResult(null);
  }

  const canProceed1 = goal !== null;
  const canProceed2 = role !== null;
  const canProceed3 = experience !== null;

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-br from-primary/10 via-background to-background border-b py-12 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="w-6 h-6 text-primary" />
            <h1 className="text-3xl font-bold font-serif">Workflow Builder</h1>
          </div>
          <p className="text-muted-foreground">Get a step-by-step AI tool guide tailored to your goal and experience</p>

          {step < 4 && (
            <div className="flex items-center gap-2 mt-6">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                      s < step ? "bg-primary text-primary-foreground" :
                      s === step ? "bg-primary text-primary-foreground ring-4 ring-primary/20" :
                      "bg-muted text-muted-foreground"
                    }`}
                  >
                    {s < step ? <CheckCircle className="w-4 h-4" /> : s}
                  </div>
                  {s < 3 && <div className={`h-px w-12 transition-all ${s < step ? "bg-primary" : "bg-border"}`} />}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-3xl">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-xl font-semibold font-serif mb-2">What's your goal?</h2>
              <p className="text-muted-foreground text-sm mb-6">What are you trying to accomplish right now?</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGoal(g.id)}
                    data-testid={`goal-${g.id}`}
                    className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${
                      goal === g.id
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border hover:border-primary/50 hover:bg-muted/50"
                    }`}
                  >
                    <span className="text-2xl">{g.icon}</span>
                    <span className="font-medium text-sm">{g.label}</span>
                    {goal === g.id && <CheckCircle className="w-4 h-4 text-primary ml-auto" />}
                  </button>
                ))}
              </div>
              <Button onClick={() => setStep(2)} disabled={!canProceed1} className="w-full sm:w-auto">
                Next <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-xl font-semibold font-serif mb-2">What's your role?</h2>
              <p className="text-muted-foreground text-sm mb-6">We'll tailor tool recommendations to your background</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
                {ROLES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    data-testid={`role-${r.id}`}
                    className={`flex items-center justify-between p-4 rounded-xl border text-left transition-all ${
                      role === r.id
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border hover:border-primary/50 hover:bg-muted/50"
                    }`}
                  >
                    <span className="font-medium text-sm">{r.label}</span>
                    {role === r.id && <CheckCircle className="w-4 h-4 text-primary" />}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)}>
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Button>
                <Button onClick={() => setStep(3)} disabled={!canProceed2}>
                  Next <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-xl font-semibold font-serif mb-2">What's your experience level?</h2>
              <p className="text-muted-foreground text-sm mb-6">For this type of work specifically</p>
              <div className="space-y-3 mb-8">
                {EXPERIENCE_LEVELS.map((lvl) => (
                  <button
                    key={lvl.id}
                    onClick={() => setExperience(lvl.id)}
                    data-testid={`experience-${lvl.id}`}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all ${
                      experience === lvl.id
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border hover:border-primary/50 hover:bg-muted/50"
                    }`}
                  >
                    <div>
                      <div className="font-medium text-sm mb-0.5">{lvl.label}</div>
                      <div className="text-xs text-muted-foreground">{lvl.description}</div>
                    </div>
                    {experience === lvl.id && <CheckCircle className="w-5 h-5 text-primary" />}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)}>
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Button>
                <Button onClick={findWorkflow} disabled={!canProceed3}>
                  <Zap className="w-4 h-4 mr-2" /> Build my workflow
                </Button>
              </div>
            </motion.div>
          )}

          {step === 4 && result && (
            <motion.div key="step4" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <Badge variant="secondary" className="mb-2 bg-primary/10 text-primary">Your workflow</Badge>
                  <h2 className="text-2xl font-bold font-serif">{result.title}</h2>
                  <p className="text-muted-foreground mt-1 text-sm">{result.description}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      {result.estimatedTime}
                    </div>
                    <Badge variant="secondary" className={`text-xs ${DIFFICULTY_COLORS[result.difficulty]}`}>
                      {result.difficulty.charAt(0).toUpperCase() + result.difficulty.slice(1)}
                    </Badge>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={reset}>
                  <ArrowLeft className="w-4 h-4 mr-2" /> Start over
                </Button>
              </div>

              <div className="space-y-0">
                {result.steps.map((s, i) => (
                  <WorkflowStepCard
                    key={s.step}
                    step={s}
                    index={i}
                    isLast={i === result.steps.length - 1}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
