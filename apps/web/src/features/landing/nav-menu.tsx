"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

export function NavMenu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    function onChange(e: MediaQueryListEvent) {
      if (e.matches && ref.current?.matches(":popover-open")) {
        ref.current.hidePopover();
      }
    }
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  function handleClick(e: MouseEvent<HTMLUListElement>) {
    if (
      e.target instanceof Element &&
      e.target.closest("a") &&
      e.currentTarget.matches(":popover-open")
    ) {
      e.currentTarget.hidePopover();
    }
  }

  return (
    <ul
      ref={ref}
      id="site-menu"
      popover="auto"
      onClick={handleClick}
      className="nav-menu fixed inset-auto top-[calc(4.25rem+env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] m-0 w-[min(80svw,18rem)] space-y-1 rounded-md border border-border bg-popover p-2 text-popover-foreground shadow-stack lg:static lg:flex lg:w-auto lg:space-y-0 lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none"
    >
      {children}
    </ul>
  );
}
