import { FloatingOrnaments } from './FloatingOrnaments';
import type { PortfolioProfile } from '../models/portfolio';
import { useTypewriter } from '../hooks/useTypewriter';

type HeroProps = {
  profile: PortfolioProfile;
};

export function Hero({ profile }: HeroProps) {
  const typedText = useTypewriter(profile.details.keywords, 80, 1100);

  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden bg-ivory pt-32">
      <FloatingOrnaments />
      <div className="container relative z-10 grid min-h-[calc(100vh-8rem)] items-center gap-12 pb-20 lg:grid-cols-[1fr_0.92fr]">
        <div data-reveal>
          <span className="inline-flex rounded-full border border-gold/30 bg-white/70 px-4 py-2 font-label text-xs font-bold uppercase tracking-[0.24em] text-gold shadow-sm backdrop-blur">
            Work-ready professional portfolio
          </span>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.95] text-midnight md:text-7xl lg:text-8xl">
            Hi, I’m <span className="text-gold">{profile.details.shortName}</span>.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink/75 md:text-xl">{profile.details.tagline}</p>
          <div className="mt-6 min-h-8 font-label text-sm font-bold uppercase tracking-[0.22em] text-denim">
            <span>{typedText}</span>
            <span className="ml-1 animate-pulse text-gold">|</span>
          </div>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#projects" className="btn btn-gold">View case study</a>
            <a href="#certificates" className="btn btn-ghost">View credentials</a>
          </div>
          <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
            {profile.details.stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-sm backdrop-blur">
                <strong className="font-display text-4xl text-midnight">{stat.value}</strong>
                <p className="mt-1 font-label text-xs font-bold uppercase tracking-[0.18em] text-ink/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative" data-reveal>
          <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-gold/30 via-blush to-denim/20 blur-2xl" />
          <div className="portrait-card relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/55 p-3 shadow-glass backdrop-blur-xl">
            <img src={profile.details.heroImage} alt={`${profile.details.displayName} portrait`} className="h-[680px] w-full rounded-[2rem] object-cover object-top" />
            <div className="absolute bottom-6 left-6 right-6 rounded-[1.75rem] border border-white/50 bg-midnight/82 p-5 text-white shadow-glow backdrop-blur-xl">
              <p className="font-label text-xs font-bold uppercase tracking-[0.22em] text-gold">{profile.details.role}</p>
              <p className="mt-2 text-sm text-white/70">{profile.highlightLine}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
