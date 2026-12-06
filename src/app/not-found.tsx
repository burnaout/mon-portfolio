"use client";

import { Column, Heading, Text } from "@once-ui-system/core";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { language } = useLanguage();

  return (
    <Column as="section" fill center paddingBottom="160">
      <Text marginBottom="s" variant="display-strong-xl">
        404
      </Text>
      <Heading marginBottom="l" variant="display-default-xs">
        {language === "en" ? "Page Not Found" : "Page introuvable"}
      </Heading>
      <Text onBackground="neutral-weak">
        {language === "en"
          ? "The page you are looking for does not exist."
          : "La page que vous recherchez n'existe pas."}
      </Text>
    </Column>
  );
}
