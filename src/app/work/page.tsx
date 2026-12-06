import { Meta } from "@once-ui-system/core";
import { baseURL, work } from "@/resources";
import { Projects } from "@/components/work/Projects";
import WorkClient from "./WorkClient";

export async function generateMetadata() {
  return Meta.generate({
    title: work.title,
    description: work.description,
    baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(work.title)}`,
    path: work.path,
  });
}

export default function Work() {
  return <WorkClient projects={<Projects />} />;
}
