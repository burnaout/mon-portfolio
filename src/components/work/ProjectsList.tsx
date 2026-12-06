"use client";

import { Column } from "@once-ui-system/core";
import { ProjectCard } from "@/components";
import { useLanguage } from "@/context/LanguageContext";
import type { getPosts } from "@/utils/utils";

type ProjectPost = ReturnType<typeof getPosts>[number];

interface ProjectsListProps {
  posts: ProjectPost[];
  range?: [number, number?];
  exclude?: string[];
}

const baseSlug = (slug: string) => slug.replace(/\.en$/, "");

export default function ProjectsList({ posts, range, exclude = [] }: ProjectsListProps) {
  const { language } = useLanguage();
  const frenchPosts = posts.filter((post) => !post.slug.endsWith(".en"));
  const languagePosts =
    language === "fr"
      ? frenchPosts
      : frenchPosts.map(
          (post) => posts.find((candidate) => candidate.slug === `${post.slug}.en`) ?? post,
        );

  const sortedProjects = languagePosts
    .filter((post) => !exclude.some((slug) => baseSlug(slug) === baseSlug(post.slug)))
    .sort(
      (a, b) =>
        new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime(),
    );

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {displayedProjects.map((post, index) => {
        const slug = baseSlug(post.slug);
        return (
          <ProjectCard
            priority={index < 2}
            key={slug}
            href={`/work/${slug}`}
            images={post.metadata.images}
            title={post.metadata.title}
            description={post.metadata.summary}
            content={post.content}
            avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}
            link={post.metadata.link || ""}
          />
        );
      })}
    </Column>
  );
}
