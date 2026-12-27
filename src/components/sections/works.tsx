"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { ArrowRight } from "lucide-react";
import { useStoryHeightChange } from "@/components/mascot/story";
import { Reveal } from "@/components/motion/reveal";
import { useSectionScroll } from "@/components/motion/use-section-scroll";
import { ProjectImage } from "@/components/sections/project-image";
import { WorkModal } from "@/components/sections/work-modal";
import { useWorksModal } from "@/components/sections/works-modal-context";
import { Pagination } from "@/components/ui/pagination";
import { projects, type Project } from "@/content/projects";
import { sectionLabel } from "@/content/site";

const PAGE_SIZE = 8;

function ProjectCard({ project }: { project: Project }) {
  const { open } = useWorksModal();
  const titleId = `${project.slug}-title`;
  const detailsId = `${project.slug}-details`;

  return (
    <article className="group relative flex flex-col border border-border bg-card transition-colors focus-within:border-primary hover:border-primary">
      <div className="relative aspect-16/10 overflow-hidden border-b border-border">
        <ProjectImage
          src={project.image}
          title={project.title}
          fallback="icon"
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 296px"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 id={titleId} className="text-lg font-bold leading-6 tracking-tight">
          {project.title}
        </h3>
        <p className="mt-1 truncate text-sm text-muted-foreground">{project.tagline}</p>
        <ul className="mb-3 mt-3 flex flex-wrap gap-1 font-mono text-xs text-muted-foreground">
          {project.stack.map((tech) => (
            <li key={tech} className="border border-border px-2 py-0.5">
              {tech}
            </li>
          ))}
        </ul>
        {/* after:inset-0 makes the whole card clickable */}
        <button
          type="button"
          id={detailsId}
          aria-haspopup="dialog"
          aria-labelledby={`${detailsId} ${titleId}`}
          onClick={(e) => open(project, e.currentTarget)}
          className="mt-auto flex cursor-pointer items-center gap-2 self-start font-mono text-sm text-accent-text after:absolute after:inset-0"
        >
          View details
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </button>
      </div>
    </article>
  );
}

export function Works() {
  const [page, setPage] = useState(1);
  const scrollToSection = useSectionScroll();
  const changeHeight = useStoryHeightChange();

  const pageCount = Math.ceil(projects.length / PAGE_SIZE);
  const visible = projects.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function changePage(next: number) {
    // The section can change height, so render the new page before scrolling.
    changeHeight(() => {
      flushSync(() => setPage(next));
      scrollToSection("work");
    });
  }

  return (
    <section id="work" className="relative border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-4 font-mono text-xs tracking-widest text-muted-foreground">
            {sectionLabel("work")}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mb-12 text-3xl font-bold tracking-tight sm:text-5xl">
            Selected Projects
          </h2>
        </Reveal>

        <Reveal>
          {/* The key restarts the fade when the page changes. */}
          <div
            key={page}
            data-work-grid
            className="grid grid-cols-1 gap-4 animate-in fade-in duration-200 motion-reduce:animate-none md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {visible.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Reveal>

        {pageCount > 1 && (
          <Pagination
            label="Projects"
            page={page}
            pageCount={pageCount}
            onChange={changePage}
            className="mt-12"
          />
        )}
      </div>

      <WorkModal />
    </section>
  );
}
