/**
 * Project grouping and display order for the portfolio.
 * Projects not listed here are treated as personal projects.
 */
export const PROFESSIONAL_PROJECT_ORDER = [
  "kb-video-consulting",
  "ai-lms-platform",
  "kb-chatbot-agent",
  "ai-avatar-poc",
  "kb-ai-financial-assistant",
  "etri_blood_pressure",
  "aerial_segmentation",
  "adhd-prediction",
] as const;

const professionalOrder = new Map<string, number>(
  PROFESSIONAL_PROJECT_ORDER.map((slug, index) => [slug, index]),
);

export function isProfessionalProject(slug: string): boolean {
  return professionalOrder.has(slug);
}

type ProjectLike = {
  slug: string;
  metadata: { publishedAt: string };
};

/** Professional projects first in the agreed order; other projects by date. */
export function sortProjectsByPriority<T extends ProjectLike>(projects: T[]): T[] {
  return [...projects].sort((a, b) => {
    const aOrder = professionalOrder.get(a.slug);
    const bOrder = professionalOrder.get(b.slug);

    if (aOrder !== undefined && bOrder !== undefined) return aOrder - bOrder;
    if (aOrder !== undefined) return -1;
    if (bOrder !== undefined) return 1;

    return (
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime()
    );
  });
}
