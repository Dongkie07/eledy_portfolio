import { useMemo, useState } from 'react';
import { projects } from '../data/portfolioContent';
import type { ProjectDTO } from '../models/portfolio';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './TiltCard';

function ProjectDialog({ project, onClose }: { project: ProjectDTO | null; onClose: () => void }) {
  if (!project) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-midnight/80 p-4 backdrop-blur-md" role="dialog" aria-modal="true">
      <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] border border-white/20 bg-ivory p-5 shadow-glow">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-label text-xs font-bold uppercase tracking-[0.24em] text-gold">{project.eyebrow}</span>
            <h3 className="mt-2 font-display text-4xl font-semibold text-midnight">{project.title}</h3>
          </div>
          <button className="grid h-11 w-11 place-items-center rounded-full bg-midnight text-white transition hover:bg-ink" onClick={onClose} aria-label="Close project details">
            ×
          </button>
        </div>
        <p className="mt-5 text-ink/75">{project.description}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {project.gallery.map((image) => (
            <img key={image} src={image} alt={`${project.title} gallery item`} className="h-64 w-full rounded-3xl object-cover shadow-sm" />
          ))}
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {project.impact.map((line) => (
            <p key={line} className="rounded-2xl bg-white p-4 text-sm text-ink/70 shadow-sm">✦ {line}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectDTO | null>(null);
  const featuredProject = useMemo(() => projects[0], []);

  return (
    <section id="projects" className="section bg-midnight text-white">
      <div className="container">
        <SectionHeader eyebrow="Featured work" title="Selected work and case studies." light description="A professional view of my capstone system, supporting project assets, and the impact of my work." />
        {featuredProject ? (
          <div className="mb-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]" data-reveal>
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3 shadow-glow">
              <img src={featuredProject.image} alt="LabGuard interface preview" className="h-full min-h-[360px] w-full rounded-[1.5rem] object-cover object-left-top" />
            </div>
            <div className="flex flex-col justify-center rounded-[2rem] border border-white/10 bg-white/[0.07] p-8 backdrop-blur-xl">
              <span className="font-label text-xs font-bold uppercase tracking-[0.24em] text-gold">{featuredProject.eyebrow}</span>
              <h3 className="mt-3 font-display text-5xl font-semibold leading-tight">{featuredProject.title}</h3>
              <p className="mt-5 text-white/70">{featuredProject.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {featuredProject.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 font-label text-xs font-bold uppercase tracking-[0.14em] text-white/75">
                    {tag}
                  </span>
                ))}
              </div>
              <button className="btn btn-gold mt-8 w-fit" onClick={() => setActiveProject(featuredProject)}>View full case study</button>
            </div>
          </div>
        ) : null}

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <TiltCard key={project.title} className="project-card" data-reveal>
              <img src={project.image} alt={`${project.title} preview`} className="h-56 w-full rounded-[1.5rem] object-cover" />
              <div className="p-6">
                <span className="font-label text-xs font-bold uppercase tracking-[0.22em] text-gold">{project.eyebrow}</span>
                <h3 className="mt-2 font-display text-3xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">{project.summary}</p>
                <button className="mt-5 font-label text-xs font-bold uppercase tracking-[0.2em] text-gold transition hover:text-champagne" onClick={() => setActiveProject(project)}>
                  View details →
                </button>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
