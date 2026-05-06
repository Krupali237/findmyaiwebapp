import { useEffect } from "react";
import { useParams, Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ToolGrid } from "@/components/tools/tool-grid";
import { getToolsByCategory } from "@/lib/data";
import { CATEGORIES } from "@/types";
import type { ToolCategory } from "@/types";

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

export default function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = CATEGORIES.find((c) => c.id === slug);
  const categoryTools = getToolsByCategory(slug as ToolCategory);

  useEffect(() => {
    if (category) {
      document.title = `${category.label} AI Tools — FindMyAI`;
    }
  }, [category]);

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold font-serif mb-4">Category not found</h1>
        <Link href="/categories">
          <Button variant="outline"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Categories</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="bg-muted/30 border-b py-12 px-4">
        <div className="container mx-auto">
          <Link href="/categories">
            <Button variant="ghost" size="sm" className="mb-4 -ml-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4 mr-1" /> Categories
            </Button>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-5xl">{CAT_ICONS[category.id]}</div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-3xl font-bold font-serif">{category.label}</h1>
                <Badge variant="secondary" className="text-sm">
                  {categoryTools.length} tools
                </Badge>
              </div>
              <p className="text-muted-foreground">{category.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <ToolGrid tools={categoryTools} columns={3} />
      </div>
    </div>
  );
}
