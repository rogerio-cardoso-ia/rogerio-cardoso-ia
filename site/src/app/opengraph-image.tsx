import { renderOgImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Rogério Cardoso: engenharia e negócio para quem tem estrada";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    kicker: "Rogério Cardoso",
    title: "A tecnologia muda toda hora. Quem tem estrada aprende mais rápido.",
    footer: "Engenharia e negócio: arquitetura moderna e IA sem recomeçar do zero",
  });
}
