"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X, ExternalLink, Code2, Lock } from "lucide-react";
import { useLenisLock } from "@/components/motion/use-lenis-lock";
import { useWorksModal } from "@/components/sections/works-modal-context";
import { ProjectImage } from "@/components/sections/project-image";

const SOURCE_LABEL: Record<string, string> = {
  private: "SOURCE — PRIVATE",
  "no-code": "NO-CODE BUILD",
  contributed: "CONTRIBUTED — CLOSED SOURCE",
};

export function WorkModal() {
  const { active, isOpen, close, triggerRef } = useWorksModal();
  useLenisLock(isOpen);

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && close()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-80 bg-black/70 backdrop-blur-sm transition-opacity duration-250 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Viewport className="fixed inset-0 z-80 flex items-center justify-center p-4 sm:p-6">
          {active && (
            <Dialog.Popup
              finalFocus={triggerRef}
              data-lenis-prevent
              className="no-scrollbar relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-border bg-card outline-none transition duration-250 ease-out data-ending-style:translate-y-2.5 data-ending-style:scale-96 data-ending-style:opacity-0 data-starting-style:translate-y-5 data-starting-style:scale-94 data-starting-style:opacity-0 motion-reduce:transition-opacity motion-reduce:scale-none motion-reduce:translate-none"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card/95 px-6 py-2 backdrop-blur">
                <span className="font-mono text-xs tracking-widest text-muted-foreground">
                  {active.category} · {active.year}
                </span>
                <Dialog.Close
                  aria-label="Close"
                  className="flex size-11 items-center justify-center border border-border transition-colors hover:border-primary hover:text-accent-text"
                >
                  <X className="size-4" />
                </Dialog.Close>
              </div>

              <div className="relative aspect-video w-full overflow-hidden border-b border-border">
                <ProjectImage
                  key={active.slug}
                  src={active.image}
                  title={active.title}
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>

              <div className="space-y-6 p-6">
                <div>
                  <Dialog.Title className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {active.title}
                  </Dialog.Title>
                  <p className="mt-1 font-mono text-sm text-muted-foreground">
                    {active.tagline}
                  </p>
                </div>

                <p className="text-muted-foreground">{active.description}</p>

                <dl className="grid grid-cols-2 gap-px border border-border bg-border font-mono text-xs sm:grid-cols-3">
                  <div className="bg-card p-4">
                    <dt className="text-muted-foreground">ROLE</dt>
                    <dd className="mt-1">{active.role}</dd>
                  </div>
                  <div className="bg-card p-4">
                    <dt className="text-muted-foreground">YEAR</dt>
                    <dd className="mt-1">{active.year}</dd>
                  </div>
                  <div className="bg-card p-4">
                    <dt className="text-muted-foreground">CATEGORY</dt>
                    <dd className="mt-1">{active.category}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-2">
                  {active.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-border px-2 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-border pt-6">
                  {active.liveUrl && (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 bg-primary px-4 py-2 font-mono text-xs text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <ExternalLink className="size-3.5" />
                      View Live
                    </a>
                  )}

                  {active.codeUrl ? (
                    <a
                      href={active.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 border border-border px-4 py-2 font-mono text-xs transition-colors hover:border-primary hover:text-accent-text"
                    >
                      <Code2 className="size-3.5" />
                      View Code
                    </a>
                  ) : (
                    active.sourceStatus && (
                      <span className="flex items-center gap-2 border border-dashed border-border px-4 py-2 font-mono text-xs text-muted-foreground">
                        <Lock className="size-3.5" />
                        {SOURCE_LABEL[active.sourceStatus]}
                      </span>
                    )
                  )}
                </div>
              </div>
            </Dialog.Popup>
          )}
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
