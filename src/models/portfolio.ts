export type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

export type SocialLinkDTO = {
  label: string;
  href: string;
};

export type StatDTO = {
  value: string;
  label: string;
};

export type CertificateDTO = {
  title: string;
  issuer: string;
  year: string;
  category: string;
  image: string;
  file?: string;
  featured?: boolean;
};

export type ProjectDTO = {
  title: string;
  eyebrow: string;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
  tags: string[];
  impact: string[];
};

export type SkillDTO = {
  name: string;
  level: number;
  description: string;
};

export type TimelineDTO = {
  date: string;
  title: string;
  description: string;
};

export type ProfileDTO = {
  displayName: string;
  shortName: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  heroImage: string;
  tagline: string;
  introduction: string;
  keywords: string[];
  socials: SocialLinkDTO[];
  stats: StatDTO[];
};

export class PortfolioProfile {
  private readonly profile: ProfileDTO;

  constructor(profile: ProfileDTO) {
    this.profile = profile;
  }

  get details(): ProfileDTO {
    return this.profile;
  }

  get initials(): string {
    return this.profile.displayName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  }

  get highlightLine(): string {
    return this.profile.keywords.join(' · ');
  }
}

export class CertificateCollection {
  private readonly certificateList: CertificateDTO[];

  constructor(certificateList: CertificateDTO[]) {
    this.certificateList = certificateList;
  }

  get all(): CertificateDTO[] {
    return this.certificateList;
  }

  get categories(): string[] {
    return ['All', ...Array.from(new Set(this.certificateList.map((certificate) => certificate.category)))];
  }

  get featured(): CertificateDTO[] {
    return this.certificateList.filter((certificate) => certificate.featured);
  }

  filterByCategory(category: string): CertificateDTO[] {
    if (category === 'All') {
      return this.certificateList;
    }

    return this.certificateList.filter((certificate) => certificate.category === category);
  }
}

export class ContactIntent {
  private readonly recipientEmail: string;

  constructor(recipientEmail: string) {
    this.recipientEmail = recipientEmail;
  }

  get email(): string {
    return this.recipientEmail;
  }

  isValid(payload: ContactPayload): boolean {
    const hasName = payload.name.trim().length >= 2;
    const hasMessage = payload.message.trim().length >= 10;
    const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim());

    return hasName && hasMessage && hasValidEmail;
  }

  buildMailto(payload: ContactPayload): string {
    const subject = encodeURIComponent(`Portfolio inquiry from ${payload.name.trim()}`);
    const body = encodeURIComponent(`${payload.message.trim()}\n\nFrom: ${payload.name.trim()}\nEmail: ${payload.email.trim()}`);

    return `mailto:${this.recipientEmail}?subject=${subject}&body=${body}`;
  }

  buildCopyText(payload: ContactPayload): string {
    return `Name: ${payload.name.trim()}\nEmail: ${payload.email.trim()}\nMessage: ${payload.message.trim()}`;
  }
}
