"use client";

import type { ComponentProps, MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSectionScroll } from "@/components/motion/use-section-scroll";

type SectionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

// A normal link that scrolls smoothly when it points to a section of the current page.
export function SectionLink({ href, ...props }: SectionLinkProps) {
  const pathname = usePathname();
  const scrollToSection = useSectionScroll();

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (pathname !== "/" || !href.startsWith("/#")) return;
    e.preventDefault();
    scrollToSection(href.slice(2));
  }

  return <Link {...props} href={href} onClick={handleClick} />;
}
