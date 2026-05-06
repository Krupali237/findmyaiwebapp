import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Calendar, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ToolGrid } from "@/components/tools/tool-grid";
import { getDailyPicks } from "@/lib/data";
import { ROLES } from "@/types";
import type { Role } from "@/types";

const today = new Date();
const dateStr = today.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

export default function DailyPicksPage() {
  const [selectedRole, setSelectedRole] = useState<Role | undefined>(undefined);
  const picks = getDailyPicks(selectedRole, 6);

  useEffect(() => {
    document.title = "Daily Picks — FindMyAI";
  }, []);

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-br from-primary/10 via-background to-background border-b py-12 px-4">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-6 h-6 text-primary" />
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                Updated daily
              </Badge>
            </div>
            <h1 className="text-3xl font-bold font-serif mb-2">Today's AI Tool Picks</h1>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Calendar className="w-4 h-4" />
              <span>{dateStr}</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {/* Why today section */}
        <Card className="p-6 mb-8 bg-muted/40">
          <h2 className="font-semibold mb-2 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-primary" />
            How daily picks work
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
            Each day, our algorithm selects 6 tools from a rotating pool of the most impactful options in the ecosystem. 
            The selection changes daily so you always discover something relevant. Filter by your role to see picks tailored to your workflow.
          </p>
        </Card>

        {/* Role filter */}
        <div className="mb-8">
          <p className="text-sm font-medium text-muted-foreground mb-3">Filter by role:</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedRole(undefined)}
              data-testid="filter-role-all"
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedRole === undefined
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-background text-muted-foreground hover:text-foreground border border-border"
              }`}
            >
              All roles
            </button>
            {ROLES.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                data-testid={`filter-daily-role-${role.id}`}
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
        </div>

        <motion.div
          key={selectedRole}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ToolGrid tools={picks} columns={3} />
        </motion.div>
      </div>
    </div>
  );
}
