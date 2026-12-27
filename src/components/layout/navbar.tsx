"use client";

import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "motion/react";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionLink } from "@/components/motion/section-link";
import { useSectionScroll } from "@/components/motion/use-section-scroll";
import { useMenu } from "@/components/layout/menu-provider";
import { SettingsMenu } from "@/components/theme/settings-menu";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { navLinks } from "@/content/site";

export function Navbar() {
  const { open, setOpen, triggerRef } = useMenu();
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const pathname = usePathname();
  const scrollToSection = useSectionScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 他ページから /#section で来た場合、スクロール後に # を消す
  useEffect(() => {
    if (pathname !== "/" || !window.location.hash) return;
    scrollToSection(window.location.hash.slice(1));
  }, [pathname, scrollToSection]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${
        scrolled ? "border-b border-border bg-background/80 backdrop-blur-md" : ""
      }`}
    >
      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-primary"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <SectionLink
          href="/#home"
          className="font-mono text-sm font-bold tracking-widest"
        >
          NG<span className="text-accent-text">.</span>
        </SectionLink>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <SectionLink
                key={link.href}
                href={link.href}
                className="group flex items-baseline gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-accent-text"
              >
                <span className="text-xs text-accent-text">{link.num}</span>
                {link.label}
              </SectionLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <SettingsMenu />

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={open}
              className="flex size-11 shrink-0 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-accent-text lg:hidden"
            >
              <Menu className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}