import type { CollectionEntry } from "astro:content";
import { Resvg } from "@resvg/resvg-js";
import { SITE } from "@/config";
import ogCard from "./og-templates/card";

function svgBufferToPngBuffer(svg: string) {
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  return pngData.asPng();
}

export async function generateOgImageForPost(post: CollectionEntry<"blog">) {
  const svg = await ogCard({ title: post.data.title });
  return svgBufferToPngBuffer(svg);
}

export async function generateOgImageForSite() {
  const svg = await ogCard({
    title: SITE.title,
    subtitle: "CCM architecture, document systems and AI tools",
  });
  return svgBufferToPngBuffer(svg);
}
