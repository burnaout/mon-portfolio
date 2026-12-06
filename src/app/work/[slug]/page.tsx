import { notFound } from "next/navigation";
import { Meta } from "@once-ui-system/core";
import { baseURL, work } from "@/resources";
import { getPosts } from "@/utils/utils";
import { CustomMDX } from "@/components";
import { Projects } from "@/components/work/Projects";
import ProjectClient from "./ProjectClient";
import type { Metadata } from "next";

const projectsPath = ["src", "app", "work", "projects"];

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return getPosts(projectsPath)
    .filter((post) => !post.slug.endsWith(".en"))
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts(projectsPath).find((candidate) => candidate.slug === slug);

  if (!post) return {};

  return Meta.generate({
    title: post.metadata.title,
    description: post.metadata.summary,
    baseURL,
    image: post.metadata.image || `/api/og/generate?title=${post.metadata.title}`,
    path: `${work.path}/${post.slug}`,
  });
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = getPosts(projectsPath);
  const postFr = posts.find((post) => post.slug === slug);

  if (!postFr) notFound();

  const postEn = posts.find((post) => post.slug === `${slug}.en`) ?? postFr;

  return (
    <ProjectClient
      postFr={postFr}
      postEn={postEn}
      mdxFr={<CustomMDX source={postFr.content} />}
      mdxEn={<CustomMDX source={postEn.content} />}
      relatedProjects={<Projects exclude={[postFr.slug]} range={[2]} />}
    />
  );
}
