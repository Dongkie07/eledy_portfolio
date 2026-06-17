import type { PortfolioProfile } from '../models/portfolio';
import { SectionHeader } from './SectionHeader';

class EmailAction {
  constructor(private readonly recipientEmail: string) {}

  get mailtoLink() {
    const subject = encodeURIComponent('Work Opportunity / Portfolio Inquiry');
    const body = encodeURIComponent('Hello, I viewed your portfolio and would like to connect regarding a work opportunity, internship, collaboration, or project inquiry.');

    return `mailto:${this.recipientEmail}?subject=${subject}&body=${body}`;
  }
}

export function Contact({ profile }: { profile: PortfolioProfile }) {
  const emailAction = new EmailAction(profile.details.email);

  return (
    <section id="contact" className="section relative overflow-hidden bg-midnight text-white">
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/20 blur-3xl" />
      <div className="container relative grid gap-10 lg:grid-cols-[0.85fr_1fr]">
        <SectionHeader
          eyebrow="Contact"
          title="Open to opportunities and project inquiries."
          align="left"
          light
          description="For internships, entry-level opportunities, collaborations, or project-related inquiries, you can reach me directly through email."
        />

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-6 shadow-glow backdrop-blur-xl" data-reveal>
          <div className="rounded-[1.5rem] border border-gold/25 bg-white/[0.06] p-6">
            <p className="font-label text-xs font-bold uppercase tracking-[0.2em] text-gold">Send me an email</p>
            <h3 className="mt-3 font-display text-3xl font-semibold text-white">Ready to discuss an opportunity?</h3>
            <p className="mt-3 text-sm leading-7 text-white/68">
              Click the button below to open your email app and send a direct inquiry. I am open to learning-focused roles, project support, and technology-related opportunities.
            </p>

            <a className="btn btn-gold mt-6" href={emailAction.mailtoLink}>
              Send me email
            </a>
          </div>

          <div className="mt-8 grid gap-3 text-sm text-white/65">
            <p>Email: <a href={`mailto:${profile.details.email}`} className="text-gold">{profile.details.email}</a></p>
            <p>Phone: {profile.details.phone}</p>
            <p>Location: {profile.details.location}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {profile.details.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-4 py-2 font-label text-xs font-bold uppercase tracking-[0.16em] text-white/70 transition hover:border-gold hover:text-gold">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
