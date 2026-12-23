import { Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logomark } from "./brand-icons";
import { NavMenu } from "./nav-menu";

const links = [
  { href: "#how-it-works", label: "Workflow" },
  { href: "#research", label: "Research" },
  { href: "#review", label: "Results" },
  { href: "#platforms", label: "Channels" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[94rem] items-center justify-between gap-3 px-4 sm:px-11 lg:px-16">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 rounded-md font-display text-lg font-semibold tracking-tight whitespace-nowrap outline-offset-4"
        >
          <Logomark className="size-7 shrink-0" />
          <span>
            Post<span className="text-primary">Tandem</span>
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-2">
          <button
            type="button"
            popoverTarget="site-menu"
            aria-controls="site-menu"
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-md border border-border bg-card text-foreground transition-[transform,background-color,color] duration-150 ease-(--ease-out) hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 lg:hidden"
          >
            <Menu className="size-4" aria-hidden="true" />
            <span className="sr-only">Menu</span>
          </button>
          <NavMenu>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:px-2.5 lg:py-2 xl:px-3"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-1 border-t border-border pt-1 lg:hidden">
              <Link
                href="/login"
                className="block rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Log in
              </Link>
            </li>
          </NavMenu>
          <Link
            href="/login"
            className="hidden shrink-0 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:inline-flex"
          >
            Log in
          </Link>
          <Button
            asChild
            className="h-9 shrink-0 rounded-md px-3 text-xs font-semibold shadow-cta sm:px-4 sm:text-sm"
          >
            <a href="#early-access">Pilot details</a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
