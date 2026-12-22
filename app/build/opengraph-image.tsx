import { ogImageSize, pageOgImage } from "@/components/seo/og-image";
import { buildHero } from "@/content/build";
import { site } from "@/lib/site";

export const size = ogImageSize;
export const contentType = "image/png";
export const alt = `${site.build.name}: construction operations for contractors`;

export default async function Image() {
  return pageOgImage({
    eyebrow: site.build.name,
    title: buildHero.title,
    footerRight: "Daily reports · Materials · Labour · Money owed",
  });
}
