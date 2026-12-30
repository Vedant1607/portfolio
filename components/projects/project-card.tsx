import Image from "next/image";

import type { Project } from "@/data/projects";
import { ProjectVisual } from "@/components/projects/project-visual";

type ProjectCardProps = {
  project: Project;
  variant?: "featured" | "standard";
};

const categoryLabels = {
  "main-quest": "Main quest",
  "side-quest": "Side quest",
  experiment: "Experiment",
  archived: "Archived mission",
};

const statusLabels = {
  active: "Active",
  completed: "Completed",
  archived: "Archived",
  "in-progress": "In progress",
};

export function ProjectCard({ project, variant = "standard" }: ProjectCardProps) {
  const isFeatured = variant === "featured" || project.featured;

  return (
    <article
      aria-labelledby={`project-${project.id}-title`}
      className={`group relative h-full overflow-hidden border bg-white/[0.015] p-6 outline-none transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-cyan-300/45 hover:bg-white/[0.03] focus-within:border-cyan-300/60 focus-within:ring-2 focus-within:ring-cyan-300/70 focus-within:ring-offset-4 focus-within:ring-offset-[#07070b] motion-reduce:transition-none sm:p-7 ${
        isFeatured ? "border-violet-300/40 md:grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:p-0" : "border-white/10"
      }`}
    >
      {project.image && (
        <div className={`relative overflow-hidden border-white/10 ${isFeatured ? "min-h-64 border-b md:min-h-full md:border-b-0 md:border-r" : "mb-6 aspect-[16/9] border"}`}>
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={isFeatured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
            className="object-cover"
          />
        </div>
      )}
      {!project.image && isFeatured && (
        <ProjectVisual
          visual={project.visual}
          featured
          archived={project.status === "archived"}
        />
      )}
      <div className={isFeatured ? "p-6 sm:p-8" : ""}>
        {isFeatured ? (
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-violet-300">
              {categoryLabels[project.category]}
            </p>
            <span className="border border-cyan-300/30 px-2 py-1 font-mono text-[0.65rem] font-medium uppercase tracking-[0.12em] text-cyan-200">
              {statusLabels[project.status]}
            </span>
          </div>
        ) : (
          <div className="mb-5">
            <ProjectVisual
              visual={project.visual}
              archived={project.status === "archived"}
            />
            <div className="mt-5 flex min-h-7 flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <p className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.13em] text-violet-300">
                {categoryLabels[project.category]}
              </p>
              <span
                className={`border px-2 py-1 font-mono text-[0.6rem] font-medium uppercase tracking-[0.1em] ${
                  project.status === "archived"
                    ? "border-slate-400/25 text-slate-400"
                    : "border-cyan-300/30 text-cyan-200"
                }`}
              >
                {statusLabels[project.status]}
              </span>
            </div>
          </div>
        )}
        <h3 id={`project-${project.id}-title`} className={`font-semibold tracking-[-0.04em] text-slate-100 ${isFeatured ? "mt-6 text-3xl sm:text-4xl" : "text-2xl"}`}>
          {project.title}
        </h3>
        <p className="mt-4 leading-7 text-slate-400">{project.shortDescription}</p>
        {project.technologies.length > 0 && (
          <ul aria-label={`${project.title} technologies`} className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology} className="border border-white/10 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-slate-400">
                {technology}
              </li>
            ))}
          </ul>
        )}
        {(project.githubUrl || project.liveUrl) && (
          <nav aria-label={`${project.title} links`} className="mt-7 flex flex-wrap gap-3">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="border border-white/20 px-3 py-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-200 transition-colors hover:border-cyan-300 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                GitHub
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="border border-cyan-300 bg-cyan-300 px-3 py-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-950 transition-colors hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                Live demo
              </a>
            )}
          </nav>
        )}
        <details
          className={`mt-6 border border-white/10 bg-black/10 ${
            isFeatured ? "p-4 sm:mt-8 sm:p-5" : "p-3 sm:p-4"
          }`}
        >
          <summary className="flex cursor-pointer list-none items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-300 marker:hidden hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="text-cyan-300">
              ▸
            </span>
            View mission details
          </summary>
          <div className="mt-5 space-y-5 border-t border-white/10 pt-5 text-sm leading-6 text-slate-400">
            <section aria-labelledby={`project-${project.id}-brief`}>
              <h4
                id={`project-${project.id}-brief`}
                className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.14em] text-slate-300"
              >
                Mission brief
              </h4>
              <p className="mt-2">{project.description}</p>
            </section>
            <section aria-labelledby={`project-${project.id}-highlights`}>
              <h4
                id={`project-${project.id}-highlights`}
                className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.14em] text-slate-300"
              >
                Highlights
              </h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-cyan-300/70">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </section>
            <section aria-labelledby={`project-${project.id}-challenges`}>
              <h4
                id={`project-${project.id}-challenges`}
                className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.14em] text-slate-300"
              >
                Challenges
              </h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-violet-300/70">
                {project.challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            </section>
            <section aria-labelledby={`project-${project.id}-lessons`}>
              <h4
                id={`project-${project.id}-lessons`}
                className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.14em] text-slate-300"
              >
                What it taught me
              </h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-cyan-300/70">
                {project.lessonsLearned.map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ul>
            </section>
          </div>
        </details>
      </div>
    </article>
  );
}
