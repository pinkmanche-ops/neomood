import { Hero } from "@/components/home/Hero";
import { DumplingPicker } from "@/components/home/DumplingPicker";
import { BrandStory } from "@/components/home/BrandStory";
import { DropCountdown } from "@/components/home/DropCountdown";
import { EarlyAccess } from "@/components/home/EarlyAccess";

export default function HomePage() {
  return (
    <>
      <Hero />
      <DumplingPicker />
      <DropCountdown />
      <BrandStory />
      <EarlyAccess />
    </>
  );
}
