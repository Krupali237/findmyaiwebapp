import { motion } from "framer-motion";
import { ArrowRight, Lightbulb } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { getToolById } from "@/lib/data";
import type { WorkflowStep } from "@/types";

interface WorkflowStepCardProps {
  step: WorkflowStep;
  index: number;
  isLast?: boolean;
}

function toolColor(name: string): string {
  const hue = (name.charCodeAt(0) * 47 + name.charCodeAt(1 % name.length) * 13) % 360;
  return `hsl(${hue}, 65%, 52%)`;
}

export function WorkflowStepCard({ step, index, isLast }: WorkflowStepCardProps) {
  const resolvedTools = step.tools.map((id) => getToolById(id)).filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="flex gap-4"
    >
      <div className="flex flex-col items-center">
        <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 shadow">
          {step.step}
        </div>
        {!isLast && <div className="w-px flex-1 bg-border mt-2" />}
      </div>

      <div className={`pb-8 flex-1 ${isLast ? "pb-0" : ""}`}>
        <Card className="p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <Badge variant="secondary" className="text-xs mb-2 bg-primary/10 text-primary">
                Phase {step.step}
              </Badge>
              <h3 className="font-semibold text-foreground">{step.phase}</h3>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-4">{step.description}</p>

          {resolvedTools.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {resolvedTools.map((tool) => tool && (
                <Link key={tool.id} href={`/tools/${tool.slug}`}>
                  <div className="flex items-center gap-1.5 bg-muted hover:bg-accent rounded-lg px-3 py-1.5 transition-colors cursor-pointer">
                    <div
                      className="w-5 h-5 rounded flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                      style={{ background: toolColor(tool.name) }}
                    >
                      {tool.name[0]}
                    </div>
                    <span className="text-xs font-medium">{tool.name}</span>
                    <ArrowRight className="w-3 h-3 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="flex items-start gap-2 bg-primary/5 rounded-lg p-3">
            <Lightbulb className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground">{step.why}</p>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
