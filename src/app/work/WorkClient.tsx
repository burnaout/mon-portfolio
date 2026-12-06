"use client";

import type { ReactNode } from "react";
import { Column, Heading, Schema } from "@once-ui-system/core";
import { useContent } from "@/context/LanguageContext";
import { baseURL } from "@/resources";

export default function WorkClient({ projects }: { projects: ReactNode }) {
  const { work, about, person } = useContent();

  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={work.path}
        title={work.title}
        description={work.description}
        image={`/api/og/generate?title=${encodeURIComponent(work.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading marginBottom="l" variant="heading-strong-xl" align="center">
        {work.title}
      </Heading>
      {projects}
    </Column>
  );
}
