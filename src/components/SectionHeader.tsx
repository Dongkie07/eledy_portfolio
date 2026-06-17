type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  align?: 'center' | 'left';
  light?: boolean;
  description?: string;
};

export function SectionHeader({ eyebrow, title, align = 'center', light = false, description }: SectionHeaderProps) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center';
  const titleColor = light ? 'text-white' : 'text-midnight';
  const descriptionColor = light ? 'text-white/70' : 'text-ink/70';

  return (
    <div className={`section-heading ${alignment}`} data-reveal>
      <span className="font-label text-xs font-bold uppercase tracking-[0.34em] text-gold">{eyebrow}</span>
      <h2 className={`mt-3 font-display text-4xl font-semibold leading-tight md:text-6xl ${titleColor}`}>{title}</h2>
      <div className="mt-5 flex items-center gap-4">
        <span className="h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <span className="text-gold">✦</span>
        <span className="h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>
      {description ? <p className={`mt-5 max-w-2xl text-base md:text-lg ${descriptionColor}`}>{description}</p> : null}
    </div>
  );
}
