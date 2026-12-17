import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPolicies } from "@/config/policies";

export function generateStaticParams() {
  return Object.keys(getPolicies()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: getPolicies()[slug]?.title };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = getPolicies()[slug];
  if (!policy) notFound();
  return (
    <>
      <PageHeader kicker="Policies" title={policy.title} />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-lg leading-relaxed text-midnight/85 sm:px-6">
        {policy.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </>
  );
}
