import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getFaq } from "@/config/faq";
import { SITE } from "@/config/site";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  const faq = getFaq();
  return (
    <>
      <PageHeader kicker="Help" title={<>Got <span className="text-electric">questions?</span></>} />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="space-y-3">
          {faq.map((item, i) => (
            <details key={i} className="group rounded-[24px] border-2 border-midnight bg-white shadow-[4px_4px_0_0_#151515] open:bg-neon/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-base font-black [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus className="size-5 shrink-0 transition-transform group-open:rotate-45" strokeWidth={3} aria-hidden />
              </summary>
              <p className="px-6 pb-6 text-midnight/85">{item.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-center">
          Still stuck? Email{" "}
          <a className="font-bold text-electric underline underline-offset-4" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
        </p>
      </div>
    </>
  );
}
