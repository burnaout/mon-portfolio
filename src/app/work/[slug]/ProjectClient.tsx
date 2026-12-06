"use client";

import type { ReactNode } from "react";
import {
  AvatarGroup,
  Column,
  Heading,
  Line,
  Media,
  Row,
  Schema,
  SmartLink,
  Text,
} from "@once-ui-system/core";
import { ScrollToHash } from "@/components";
import { useContent, useLanguage } from "@/context/LanguageContext";
import { baseURL } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import type { getPosts } from "@/utils/utils";

type ProjectPost = ReturnType<typeof getPosts>[number];

interface ProjectClientProps {
  postFr: ProjectPost;
  postEn: ProjectPost;
  mdxFr: ReactNode;
  mdxEn: ReactNode;
  relatedProjects: ReactNode;
}

export default function ProjectClient({
  postFr,
  postEn,
  mdxFr,
  mdxEn,
  relatedProjects,
}: ProjectClientProps) {
  const { language } = useLanguage();
  const { about, person, work } = useContent();
  const post = language === "en" ? postEn : postFr;
  const mdx = language === "en" ? mdxEn : mdxFr;
  const avatars =
    post.metadata.team?.map((member) => ({
      src: member.avatar,
    })) || [];

  return (
    <Column as="section" maxWidth="m" horizontal="center" gap="l">
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        path={`${work.path}/${postFr.slug}`}
        title={post.metadata.title}
        description={post.metadata.summary}
        datePublished={post.metadata.publishedAt}
        dateModified={post.metadata.publishedAt}
        image={
          post.metadata.image || `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`
        }
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column maxWidth="s" gap="16" horizontal="center" align="center">
        <SmartLink href="/work">
          <Text variant="label-strong-m">{language === "en" ? "Projects" : "Projets"}</Text>
        </SmartLink>
        <Text variant="body-default-xs" onBackground="neutral-weak" marginBottom="12">
          {post.metadata.publishedAt &&
            formatDate(post.metadata.publishedAt, false, language === "en" ? "en-US" : "fr-FR")}
        </Text>
        <Heading variant="display-strong-m">{post.metadata.title}</Heading>
      </Column>
      {post.metadata.team && (
        <Row marginBottom="32" horizontal="center">
          <Row gap="16" vertical="center">
            <AvatarGroup reverse avatars={avatars} size="s" />
            <Text variant="label-default-m" onBackground="brand-weak">
              {post.metadata.team.map((member, index) => (
                <span key={index}>
                  {index > 0 && (
                    <Text as="span" onBackground="neutral-weak">
                      ,{" "}
                    </Text>
                  )}
                  <SmartLink href={member.linkedIn}>{member.name}</SmartLink>
                </span>
              ))}
            </Text>
          </Row>
        </Row>
      )}
      {post.metadata.images.length > 0 && (
        <Media
          priority
          aspectRatio="16 / 9"
          radius="m"
          alt={post.metadata.title}
          src={post.metadata.images[0]}
        />
      )}
      <Column style={{ margin: "auto" }} as="article" maxWidth="m">
        {mdx}
      </Column>
      <Column fillWidth gap="40" horizontal="center" marginTop="40">
        <Line maxWidth="40" />
        <Heading as="h2" variant="heading-strong-xl" marginBottom="24">
          {language === "en" ? "Related projects" : "Projets similaires"}
        </Heading>
        {relatedProjects}
      </Column>
      <ScrollToHash />
    </Column>
  );
}
