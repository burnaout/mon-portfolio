import { Meta } from "@once-ui-system/core";
import { about, baseURL } from "@/resources";
import AboutClient from "./AboutClient";

export async function generateMetadata() {
  return Meta.generate({
    title: about.title,
    description: about.description,
    baseURL,
    image: `${baseURL}/images/og-image.jpg`,
    path: about.path,
  });
}

export default function About() {
  return <AboutClient />;
}
