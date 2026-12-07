import { getPostsByLocale } from "@/utils/utils";
import { Column } from "@once-ui-system/core";
import { ProjectCard } from "@/components";
import { getLocale } from "next-intl/server";
import { isProfessionalProject, sortProjectsByPriority } from "@/resources/project-categories";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
  category?: "professional" | "personal";
}

export async function Projects({ range, exclude, category }: ProjectsProps) {
  const locale = await getLocale();
  let allProjects = getPostsByLocale("work", locale);

  if (category === "professional") {
    allProjects = allProjects.filter((post) => isProfessionalProject(post.slug));
  } else if (category === "personal") {
    allProjects = allProjects.filter((post) => !isProfessionalProject(post.slug));
  }

  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  const sortedProjects = sortProjectsByPriority(allProjects);
  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {displayedProjects.map((post, index) => (
        <ProjectCard
          priority={index < 2}
          key={post.slug}
          href={locale === "ko" ? `/work/${post.slug}` : `/${locale}/work/${post.slug}`}
          images={post.metadata.images}
          title={post.metadata.title}
          description={post.metadata.summary}
          content={post.content}
          avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}
          link={post.metadata.link || ""}
        />
      ))}
    </Column>
  );
}
