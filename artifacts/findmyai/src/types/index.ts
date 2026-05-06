export interface Tool {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  category: ToolCategory;
  tags: string[];
  description: string;
  whyItMatters: string;
  idealUser: string;
  useCases: string[];
  whenToUse: string;
  whenNotToUse: string;
  bestWorkflowCombinations: string[];
  limitations: string[];
  learningCurve: "beginner" | "intermediate" | "advanced";
  pricing: "free" | "freemium" | "paid";
  website: string;
  roleFit: Role[];
  featured: boolean;
  popularity: number;
}

export interface WorkflowStep {
  step: number;
  phase: string;
  description: string;
  tools: string[];
  why: string;
}

export interface Workflow {
  id: string;
  title: string;
  slug: string;
  description: string;
  roles: Role[];
  experienceLevels: ExperienceLevel[];
  goal: string;
  steps: WorkflowStep[];
  estimatedTime: string;
  difficulty: ExperienceLevel;
}

export type ToolCategory =
  | "ui-ux"
  | "frontend"
  | "backend"
  | "testing"
  | "productivity"
  | "writing"
  | "research"
  | "automation"
  | "marketing"
  | "startup"
  | "education";

export type Role =
  | "student"
  | "frontend-developer"
  | "backend-developer"
  | "ui-ux-designer"
  | "product-designer"
  | "marketer"
  | "founder"
  | "freelancer"
  | "content-creator";

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export interface SearchResult {
  tool: Tool;
  score: number;
  matchedFields: string[];
}

export interface CompareItem {
  tool: Tool;
}

export interface WorkflowBuilderInput {
  goal: string;
  role: Role;
  experienceLevel: ExperienceLevel;
}

export interface BestChoiceInput {
  task: string;
  role: Role;
  experienceLevel: ExperienceLevel;
  speedVsFlexibility: number; // 0 = speed, 10 = flexibility
}

export const CATEGORIES: { id: ToolCategory; label: string; icon: string; description: string }[] = [
  { id: "ui-ux", label: "UI/UX Design", icon: "Palette", description: "Design tools for creating interfaces and visual experiences" },
  { id: "frontend", label: "Frontend Dev", icon: "Code2", description: "Tools for building client-side web applications" },
  { id: "backend", label: "Backend Dev", icon: "Server", description: "APIs, databases, and server-side infrastructure" },
  { id: "testing", label: "Testing & QA", icon: "TestTube", description: "Automated testing, monitoring, and quality assurance" },
  { id: "productivity", label: "Productivity", icon: "Zap", description: "AI assistants, notes, and workflow tools" },
  { id: "writing", label: "Writing & Copy", icon: "PenTool", description: "AI writing assistants and copywriting tools" },
  { id: "research", label: "Research", icon: "Search", description: "Information discovery and knowledge synthesis" },
  { id: "automation", label: "Automation", icon: "Bot", description: "Workflow automation and integration platforms" },
  { id: "marketing", label: "Marketing", icon: "Megaphone", description: "Content creation, social media, and marketing tools" },
  { id: "startup", label: "Startup Tools", icon: "Rocket", description: "Rapid MVP building, payments, and analytics" },
  { id: "education", label: "Education", icon: "GraduationCap", description: "Learning platforms and study tools" },
];

export const ROLES: { id: Role; label: string; icon: string }[] = [
  { id: "student", label: "Student", icon: "GraduationCap" },
  { id: "frontend-developer", label: "Frontend Developer", icon: "Code2" },
  { id: "backend-developer", label: "Backend Developer", icon: "Server" },
  { id: "ui-ux-designer", label: "UI/UX Designer", icon: "Palette" },
  { id: "product-designer", label: "Product Designer", icon: "Layers" },
  { id: "marketer", label: "Marketer", icon: "Megaphone" },
  { id: "founder", label: "Founder", icon: "Rocket" },
  { id: "freelancer", label: "Freelancer", icon: "Briefcase" },
  { id: "content-creator", label: "Content Creator", icon: "Video" },
];

export const PRICING_LABELS: Record<Tool["pricing"], string> = {
  free: "Free",
  freemium: "Free + Paid",
  paid: "Paid",
};

export const LEARNING_CURVE_LABELS: Record<Tool["learningCurve"], string> = {
  beginner: "Beginner Friendly",
  intermediate: "Some Learning",
  advanced: "Advanced",
};
