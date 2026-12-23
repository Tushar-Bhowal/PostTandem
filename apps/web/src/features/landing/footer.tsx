import Link from "next/link";
import { Logomark } from "./brand-icons";
import { Frame } from "./frame";

const sectionLinks = [
  { href: "#research", label: "Research & scripts" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#review", label: "Retention review" },
  { href: "#platforms", label: "Channels & editor" },
  { href: "#faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer>
      <Frame className="pt-12 pb-[max(3rem,env(safe-area-inset-bottom))]">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
              <Logomark className="size-7" />
              <span>
                Post<span className="text-primary">Tandem</span>
              </span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              From choosing a topic to publishing across channels and reviewing each post, keep the work in one conversation.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm sm:grid-cols-3">
              {sectionLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-md text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/login"
                  className="rounded-md text-muted-foreground transition-colors hover:text-foreground"
                >
                  Log in
                </Link>
              </li>
              <li>
                <Link
                  href="#early-access"
                  className="rounded-md text-primary transition-colors hover:underline"
                >
                  Pilot details
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          © 2026 PostTandem. Demos use stock footage, illustrated frames, and sample data.
        </p>
      </Frame>
    </footer>
  );
}
