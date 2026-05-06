import toolsData from "@/data/tools.json";
import workflowsData from "@/data/workflows.json";
import type { Tool, Workflow, ToolCategory, Role, ExperienceLevel } from "@/types";

export const tools: Tool[] = toolsData as Tool[];
export const workflows: Workflow[] = workflowsData as Workflow[];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getToolById(id: string): Tool | undefined {
  return tools.find((t) => t.id === id);
}

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return tools.filter((t) => t.category === category).sort((a, b) => b.popularity - a.popularity);
}

export function getToolsByRole(role: Role): Tool[] {
  return tools.filter((t) => t.roleFit.includes(role)).sort((a, b) => b.popularity - a.popularity);
}

export function getFeaturedTools(): Tool[] {
  return tools.filter((t) => t.featured).sort((a, b) => b.popularity - a.popularity);
}

export function getTopTools(limit = 12): Tool[] {
  return [...tools].sort((a, b) => b.popularity - a.popularity).slice(0, limit);
}

export function getWorkflowBySlug(slug: string): Workflow | undefined {
  return workflows.find((w) => w.slug === slug);
}

export function getWorkflowsByRole(role: Role): Workflow[] {
  return workflows.filter((w) => w.roles.includes(role));
}

export function getWorkflowsByExperience(level: ExperienceLevel): Workflow[] {
  return workflows.filter((w) => w.experienceLevels.includes(level));
}

export function getRelatedTools(tool: Tool, limit = 4): Tool[] {
  const related = tools
    .filter((t) => t.id !== tool.id)
    .map((t) => {
      let score = 0;
      if (t.category === tool.category) score += 3;
      const sharedTags = t.tags.filter((tag) => tool.tags.includes(tag));
      score += sharedTags.length;
      const sharedRoles = t.roleFit.filter((r) => tool.roleFit.includes(r));
      score += sharedRoles.length * 0.5;
      return { tool: t, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.tool);
  return related;
}

export function getAlternativeTools(tool: Tool): Tool[] {
  const alternatives = tool.tags
    .flatMap((tag) => tools.filter((t) => t.tags.includes(tag) && t.id !== tool.id))
    .filter((t, i, arr) => arr.findIndex((x) => x.id === t.id) === i)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 4);
  return alternatives;
}

export function getDailyPicks(role?: Role, limit = 6): Tool[] {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
  );

  let pool = role ? getToolsByRole(role) : tools;
  if (pool.length === 0) pool = tools;

  const sorted = [...pool].sort((a, b) => b.popularity - a.popularity);
  const offset = dayOfYear % Math.max(1, sorted.length - limit);
  return sorted.slice(offset, offset + limit);
}

export function searchTools(query: string): { tool: Tool; score: number; matchedFields: string[] }[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase().trim();
  const terms = q.split(/\s+/);

  return tools
    .map((tool) => {
      let score = 0;
      const matchedFields: string[] = [];

      const checkField = (text: string, fieldName: string, weight: number) => {
        const textLower = text.toLowerCase();
        let matched = false;
        for (const term of terms) {
          if (textLower.includes(term)) {
            score += weight;
            matched = true;
          }
        }
        if (matched && !matchedFields.includes(fieldName)) {
          matchedFields.push(fieldName);
        }
      };

      checkField(tool.name, "name", 10);
      checkField(tool.tagline, "tagline", 6);
      checkField(tool.description, "description", 4);
      checkField(tool.category, "category", 5);
      tool.tags.forEach((tag) => checkField(tag, "tags", 4));
      tool.useCases.forEach((uc) => checkField(uc, "useCases", 3));
      tool.roleFit.forEach((r) => checkField(r, "roles", 2));
      checkField(tool.idealUser, "idealUser", 2);
      checkField(tool.whyItMatters, "whyItMatters", 2);

      score += tool.popularity * 0.01;

      return { tool, score, matchedFields };
    })
    .filter((x) => x.score > 0.1)
    .sort((a, b) => b.score - a.score);
}

export function getBestChoice(
  task: string,
  role: Role,
  experienceLevel: ExperienceLevel,
  speedVsFlexibility: number
): Tool[] {
  const searchResults = searchTools(task);
  const roleTools = getToolsByRole(role);

  const candidates = tools
    .map((tool) => {
      let score = 0;

      if (tool.roleFit.includes(role)) score += 20;

      const searchMatch = searchResults.find((r) => r.tool.id === tool.id);
      if (searchMatch) score += searchMatch.score * 2;

      if (tool.learningCurve === experienceLevel) score += 10;
      if (experienceLevel === "beginner" && tool.learningCurve === "beginner") score += 5;
      if (experienceLevel === "advanced" && tool.learningCurve === "advanced") score += 5;

      if (speedVsFlexibility <= 4) {
        if (tool.learningCurve === "beginner") score += 8;
        if (tool.pricing === "freemium" || tool.pricing === "free") score += 4;
      } else if (speedVsFlexibility >= 7) {
        if (tool.tags.includes("API") || tool.tags.includes("developer")) score += 8;
        if (tool.learningCurve === "advanced" || tool.learningCurve === "intermediate") score += 4;
      }

      score += tool.popularity * 0.15;

      return { tool, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.tool);

  return candidates;
}
