import { renderOgImage, ogSize } from "@/lib/og";
import { brand } from "@/content/brand";

export const dynamic = "force-static";
export const alt = `${brand.name}: ${brand.tagline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    kicker: brand.name,
    title: brand.tagline,
    footer: "Free, anonymous study trail · core first, advanced after · ranking by role",
  });
}
