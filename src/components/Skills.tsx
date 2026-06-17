import { skills } from '../data/portfolioContent';
import { SectionHeader } from './SectionHeader';

export function Skills() {
  return (
    <section className="section relative overflow-hidden bg-blush/60">
      <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      <div className="absolute -right-20 bottom-20 h-72 w-72 rounded-full bg-denim/20 blur-3xl" />
      <div className="container relative">
        <SectionHeader eyebrow="Strengths" title="Core strengths for technology teams." description="Practical skills shaped by capstone development, documentation, presentation, and hands-on project coordination." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <article key={skill.name} className="skill-card" data-reveal>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold text-midnight">{skill.name}</h3>
                <span className="rounded-full bg-midnight px-3 py-1 font-label text-xs font-bold text-gold">{skill.level}%</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-ink/70">{skill.description}</p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-midnight/10">
                <span className="block h-full rounded-full bg-gradient-to-r from-gold to-rose" style={{ width: `${skill.level}%` }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
