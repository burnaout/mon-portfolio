import { Meta } from "@once-ui-system/core";
import { baseURL, gallery } from "@/resources";
import GalleryClient from "./GalleryClient";

export async function generateMetadata() {
  return Meta.generate({
    title: gallery.title,
    description: gallery.description,
    baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(gallery.title)}`,
    path: gallery.path,
  });
}

export default function Gallery() {
  return <GalleryClient />;
}
