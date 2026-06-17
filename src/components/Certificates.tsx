import { useMemo, useState } from 'react';
import { certificateCollection } from '../data/portfolioContent';
import { SectionHeader } from './SectionHeader';

export function Certificates() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = certificateCollection.categories;
  const certificates = useMemo(() => certificateCollection.filterByCategory(activeCategory), [activeCategory]);

  return (
    <section id="certificates" className="section bg-ivory">
      <div className="container">
        <SectionHeader
          eyebrow="Credentials"
          title="Certificates and recognitions."
          description="A filterable record of capstone work, recognitions, training, seminars, and supporting documents that strengthen my professional profile."
        />

        <div className="mb-8 flex flex-wrap justify-center gap-3" data-reveal>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${activeCategory === category ? 'filter-pill-active' : ''}`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        {certificates.length > 0 ? (
          <div key={activeCategory} className="certificate-grid grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate) => (
              <article key={certificate.title} className="certificate-card group">
                <div className="relative overflow-hidden rounded-[1.5rem] bg-champagne">
                  <img src={certificate.image} alt={certificate.title} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                </div>
                <div className="mt-5">
                  <span className="font-label text-xs font-bold uppercase tracking-[0.18em] text-gold">{certificate.category} · {certificate.year}</span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-midnight">{certificate.title}</h3>
                  <p className="mt-1 text-sm text-ink/60">{certificate.issuer}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href={certificate.image} target="_blank" rel="noreferrer" className="mini-link">View image</a>
                    {certificate.file ? <a href={certificate.file} target="_blank" rel="noreferrer" className="mini-link">Open PDF</a> : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-midnight/10 bg-white p-6 text-center text-ink/70 shadow-sm">
            No certificates are available for this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
