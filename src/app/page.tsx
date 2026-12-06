import { Meta } from "@once-ui-system/core";
import { baseURL, home, routes } from "@/resources";
import { Projects } from "@/components/work/Projects";
import { Posts } from "@/components/blog/Posts";
import HomeClient from "./HomeClient";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  return (
    <HomeClient
      featuredProjects={<Projects range={[1, 1]} />}
      moreProjects={<Projects range={[2]} />}
      latestPosts={routes["/blog"] ? <Posts range={[1, 2]} columns="2" /> : null}
    />
  );
}
