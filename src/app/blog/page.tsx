import { Meta } from "@once-ui-system/core";
import { baseURL, blog } from "@/resources";
import { Posts } from "@/components/blog/Posts";
import BlogClient from "./BlogClient";

export async function generateMetadata() {
  return Meta.generate({
    title: blog.title,
    description: blog.description,
    baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(blog.title)}`,
    path: blog.path,
  });
}

export default function Blog() {
  return (
    <BlogClient
      featuredPosts={
        <>
          <Posts range={[1, 1]} thumbnail />
          <Posts range={[2, 3]} columns="2" thumbnail direction="column" />
        </>
      }
      olderPosts={<Posts range={[4]} columns="2" />}
    />
  );
}
