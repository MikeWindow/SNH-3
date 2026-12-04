import type { ReactNode } from 'react';
import { navigate } from '@/router';

type LinkProps = {
  to: string;
  className?: string;
  children: ReactNode;
};

export function Link({ to, className, children }: LinkProps) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = 'left',
}: {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: 'left' | 'center';
}) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className={`eyebrow ${dark ? 'text-cyan' : 'text-cobalt'}`}>
        <span className={`h-px w-8 ${dark ? 'bg-cyan' : 'bg-cobalt'}`} aria-hidden />
        {eyebrow}
      </p>
      <h2
        className={`section-title mt-4 text-balance ${
          dark ? 'text-white' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-[160%] sm:text-lg ${
            dark ? 'text-white/70' : 'text-charcoal/65'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="page-hero">
      <div className="absolute inset-0" aria-hidden>
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover opacity-25"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-charcoal/60" />
        <div className="absolute inset-0 diagonal-lines" />
      </div>
      <div className="container-x relative">
        <p className="eyebrow text-cyan">
          <span className="h-px w-8 bg-cyan" aria-hidden />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[115%] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-[160%] text-white/70">{description}</p>
        <p className="sr-only">{imageAlt}</p>
      </div>
    </section>
  );
}
