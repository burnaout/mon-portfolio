import { getPosts } from "@/utils/utils";
import ProjectsList from "./ProjectsList";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
}

export function Projects({ range, exclude }: ProjectsProps) {
  const posts = getPosts(["src", "app", "work", "projects"]);

  return <ProjectsList posts={posts} range={range} exclude={exclude} />;
}
