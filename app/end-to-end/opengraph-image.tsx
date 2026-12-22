import { ogImageSize, pageOgImage } from "@/components/seo/og-image";
import { page } from "@/content/lifecycle";

export const size = ogImageSize;
export const contentType = "image/png";
export const alt = "SVLots: the property life cycle in five modules";

export default async function Image() {
  return pageOgImage({
    eyebrow: page.eyebrow,
    title: page.title,
    footerRight: "Record360 · Platform · Build · Sales",
  });
}
