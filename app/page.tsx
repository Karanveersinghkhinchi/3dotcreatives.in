import type { Metadata } from "next";
import { generateMetadata } from "@/lib/utils/seo";
import StoryCanvas from "@/components/story/StoryCanvas";

export const metadata: Metadata = generateMetadata({
  title: "3dotcreatives — We make ideas visible",
  description:
    "Creative production studio. Brand films, commercial photography, and visual storytelling for hospitality, fashion, food, and ambitious brands across India. Nathdwara, Rajasthan.",
  path: "/",
});

export default function HomePage() {
  return <StoryCanvas />;
}
