// src/types/indra.d.ts
export interface IndraHero extends Omit<Headline, 'classes'>, Widget {
  tagline?: string;
  showTagline?: boolean;
  showBreadcrumb?: boolean;
  breadcrumbItems?: Array<{ text: string; href?: string }>;
  backgroundImage?: string;
  ctaPrimary?: CallToAction;
  ctaSecondary?: CallToAction;
}

export interface IndraContent extends Omit<Headline, 'classes'>, Widget {
  content?: string;
  image?: string | unknown;
  items?: Array<Item>;
  columns?: number;
  isReversed?: boolean;
  isAfterContent?: boolean;
  showImpactBadge?: boolean;
  impactTitle?: string;
  impactDescription?: string;
  callToAction?: CallToAction;
}

export interface IndraServices extends Omit<Headline, 'classes'>, Widget {
  services: Array<{
    title: string;
    description: string;
    icon: string;
    href: string;
  }>;
  columns?: number;
}

export interface IndraVisualHero extends Omit<Headline, 'classes'>, Widget {
  backgroundImage?: string;
  ctaPrimary?: CallToAction;
  ctaSecondary?: CallToAction;
  alignment?: 'left' | 'center' | 'right';
  showScrollIndicator?: boolean;
  overlayGradient?: string;
  transparentHeader?: boolean;
}