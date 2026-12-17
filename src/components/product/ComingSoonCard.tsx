import Link from "next/link";
import { Plus } from "lucide-react";

/** Fills out the grid while the collection is small. Links to the early-access form. */
export function ComingSoonCard() {
  return (
    <Link
      href="/#early-access"
      className="group flex aspect-[4/5] h-full flex-col items-center justify-center gap-4 rounded-[28px] border-2 border-dashed border-midnight bg-transparent p-6 text-center transition-colors hover:bg-neon"
    >
      <span className="grid size-16 place-items-center rounded-full border-2 border-midnight bg-white transition-transform group-hover:rotate-90">
        <Plus className="size-7" strokeWidth={3} />
      </span>
      <span className="font-display text-lg font-black uppercase leading-tight">More of the gang<br />on the way</span>
      <span className="text-sm text-midnight/75">Join early access to hear first.</span>
    </Link>
  );
}
