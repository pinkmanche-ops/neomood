import { SITE, isLive } from "@/config/site";
import { Marquee } from "@/components/ui/Marquee";

export function AnnouncementBar() {
  const items: readonly string[] = isLive() ? SITE.liveAnnouncements : SITE.announcements;
  if (!items.length) return null;
  return (
    <section aria-label="Announcements" className="border-b-2 border-midnight bg-electric py-2 font-display text-[11px] font-bold uppercase tracking-wider text-white sm:text-xs">
      <Marquee items={[...items, ...items]} separator="✦" />
    </section>
  );
}
