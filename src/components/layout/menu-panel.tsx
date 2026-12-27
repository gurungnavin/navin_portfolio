"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { useLenisLock } from "@/components/motion/use-lenis-lock";
import { useSectionScroll } from "@/components/motion/use-section-scroll";
import { useMenu } from "@/components/layout/menu-provider";
import { navLinks, siteConfig } from "@/content/site";

const MotionLink = motion.create(Link);

export function MenuPanel() {
  const { open, setOpen, triggerRef } = useMenu();
  const pathname = usePathname();
  const scrollToSection = useSectionScroll();
  const pendingSection = useRef<string | null>(null);
  useLenisLock(open);

  function handleLinkClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      pendingSection.current = href.slice(2);
    }
    setOpen(false);
  }

  // Scroll only after closing: releasing the scroll lock can restore the old position.
  function handleOpenChangeComplete(isOpen: boolean) {
    if (isOpen || !pendingSection.current) return;
    scrollToSection(pendingSection.current);
    pendingSection.current = null;
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => setOpen(next)}
      onOpenChangeComplete={handleOpenChangeComplete}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          finalFocus={triggerRef}
          data-lenis-prevent
          className="fixed right-0 top-0 z-50 flex h-dvh w-full flex-col overflow-y-auto border-l border-border bg-card p-8 outline-none transition duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:translate-none motion-reduce:transition-opacity motion-reduce:data-ending-style:opacity-0 motion-reduce:data-starting-style:opacity-0 sm:w-[400px]"
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-mono text-xs font-normal tracking-widest text-muted-foreground">
              <span aria-hidden>{"// "}</span>MENU
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close menu"
              className="flex size-11 items-center justify-center border border-border transition-colors hover:border-primary hover:text-accent-text"
            >
              <X className="size-4" />
            </Dialog.Close>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-2 py-8">
            {navLinks.map((link, i) => (
              <MotionLink
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: i * 0.025,
                  duration: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex items-baseline gap-4 border-b border-border py-3 transition-colors hover:border-primary"
              >
                <span className="font-mono text-xs text-muted-foreground group-hover:text-accent-text">
                  {link.num}
                </span>
                <span className="text-3xl font-bold tracking-tight transition-colors group-hover:text-accent-text">
                  {link.label}
                </span>
              </MotionLink>
            ))}
          </nav>

          <div className="font-mono text-xs text-muted-foreground">
            {siteConfig.name} · {siteConfig.role}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
