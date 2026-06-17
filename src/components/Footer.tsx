import type { PortfolioProfile } from '../models/portfolio';

export function Footer({ profile }: { profile: PortfolioProfile }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-midnight px-6 pb-10 text-center text-sm text-white/50">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/[0.05] p-6">
        <p>© {year} {profile.details.displayName}. Built with React, TypeScript, Tailwind CSS, and Vite for Vercel hosting.</p>
      </div>
    </footer>
  );
}
