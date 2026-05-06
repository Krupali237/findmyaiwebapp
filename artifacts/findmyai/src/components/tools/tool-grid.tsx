import type { Tool } from "@/types";
import { ToolCard } from "./tool-card";

interface ToolGridProps {
  tools: Tool[];
  compact?: boolean;
  columns?: 2 | 3 | 4;
}

const COL_CLASS: Record<number, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

export function ToolGrid({ tools, compact = false, columns = 3 }: ToolGridProps) {
  if (tools.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-lg font-medium">No tools found</p>
        <p className="text-sm mt-1">Try adjusting your filters or search query</p>
      </div>
    );
  }

  return (
    <div className={`grid ${COL_CLASS[columns]} gap-4`}>
      {tools.map((tool, i) => (
        <ToolCard key={tool.id} tool={tool} index={i} compact={compact} />
      ))}
    </div>
  );
}
