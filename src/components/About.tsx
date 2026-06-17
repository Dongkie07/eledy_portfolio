import { timeline } from '../data/portfolioContent';
import type { PortfolioProfile } from '../models/portfolio';
import { SectionHeader } from './SectionHeader';

export function About({ profile }: { profile: PortfolioProfile }) {
  return (
    <section id="about" className="section bg-white">
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1fr]">
        <SectionHeader
          eyebrow="About me"
          title="Professional profile with proof of work."
          align="left"
          description="A concise overview of my technical growth, project experience, and readiness for internship, entry-level, or junior technology roles."
        />
        <div className="grid gap-6">
          <div className="rounded-[2rem] border border-midnight/10 bg-ivory p-7 shadow-sm" data-reveal>
            <p className="text-lg leading-8 text-ink/75">{profile.details.introduction}</p>
          </div>
          <div className="grid gap-4">
            {timeline.map((item) => (
              <article key={item.title} className="timeline-item" data-reveal>
                <span className="timeline-date">{item.date}</span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-midnight">{item.title}</h3>
                  <p className="mt-2 text-ink/68">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
