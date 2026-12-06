"use client";

import type { ReactNode } from "react";
import { Column, Heading, Schema } from "@once-ui-system/core";
import { Mailchimp } from "@/components";
import { useContent, useLanguage } from "@/context/LanguageContext";
import { baseURL } from "@/resources";

interface BlogClientProps {
  featuredPosts: ReactNode;
  olderPosts: ReactNode;
}

export default function BlogClient({ featuredPosts, olderPosts }: BlogClientProps) {
  const { blog, person } = useContent();
  const { language } = useLanguage();

  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        title={blog.title}
        description={blog.description}
        path={blog.path}
        image={`/api/og/generate?title=${encodeURIComponent(blog.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}/blog`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading marginBottom="l" variant="heading-strong-xl" marginLeft="24">
        {blog.title}
      </Heading>
      <Column fillWidth flex={1} gap="40">
        {featuredPosts}
        <Mailchimp marginBottom="l" />
        <Heading as="h2" variant="heading-strong-xl" marginLeft="l">
          {language === "en" ? "Earlier posts" : "Articles précédents"}
        </Heading>
        {olderPosts}
      </Column>
    </Column>
  );
}
