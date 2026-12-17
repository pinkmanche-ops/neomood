import Image from "next/image";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <div className="relative size-56 -rotate-3 overflow-hidden rounded-[28px] border-2 border-midnight shadow-hard">
        <Image src="/products/side-eye-dumpling/classic-2.webp" alt="" fill sizes="224px" className="object-cover" />
      </div>
      <h1 className="font-display-tight mt-4 text-6xl font-black uppercase">404</h1>
      <p className="mt-3 text-lg text-midnight/80">This page got squished. Let&apos;s get you somewhere real.</p>
      <LinkButton href="/" variant="electric" className="mt-8">Back home</LinkButton>
    </div>
  );
}
