"use client";

import { useLanguage } from "@/context/LanguageContext";
import { formatDate } from "@/utils/formatDate";

export default function LocalizedBlogText({ label }: { label: "blog" | "recentPosts" }) {
  const { language } = useLanguage();

  if (label === "blog") return language === "en" ? "Blog" : "Blog";
  return language === "en" ? "Recent posts" : "Articles récents";
}

export function LocalizedBlogDate({ date }: { date: string }) {
  const { language } = useLanguage();
  return formatDate(date, false, language === "en" ? "en-US" : "fr-FR");
}
