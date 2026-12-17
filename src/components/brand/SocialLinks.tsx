import { SITE } from "@/config/site";
import { cn } from "@/lib/cn";

// Lucide no longer ships brand logos, so these are simple inline marks.
const icons = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="size-5" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
      <path d="M16.6 3c.4 2.2 1.9 3.8 4.2 4v3.1a7.6 7.6 0 0 1-4.1-1.3v6.4A6.3 6.3 0 1 1 10.4 9v3.2a3.1 3.1 0 1 0 3.1 3.1V3h3.1Z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
      <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8ZM10 15.1V8.9l5.2 3.1L10 15.1Z" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
      <path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.3l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.9L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
    </svg>
  ),
};

const labels = { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", x: "X (Twitter)" };

export function SocialLinks({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const entries = Object.entries(SITE.social).filter(([, url]) => url) as [keyof typeof icons, string][];
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {entries.map(([key, url]) => (
        <li key={key}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`NEOMOOD on ${labels[key]} (opens in a new tab)`}
            className={cn(
              "grid size-11 place-items-center rounded-full border-2 transition-transform hover:-translate-y-1 hover:rotate-6",
              tone === "dark"
                ? "border-white/20 text-white hover:border-neon hover:bg-neon hover:text-midnight"
                : "border-midnight text-midnight hover:bg-midnight hover:text-neon",
            )}
          >
            {icons[key]}
          </a>
        </li>
      ))}
    </ul>
  );
}
