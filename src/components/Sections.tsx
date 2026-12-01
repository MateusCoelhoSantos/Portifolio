import type { ReactNode } from 'react';
import { useI18n } from '../i18n';
import { experience, skills } from '../content';

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section wrap" aria-labelledby={`h-${id}`}>
      <div className="section-head"><h2 id={`h-${id}`}>{title}</h2></div>
      {children}
    </section>
  );
}

export function Hero() {
  const { t } = useI18n();
  return (
    <section id="top" className="hero wrap">
      <div className="hero-grid">
        <div className="flex flex-col gap-5">
          <h1 className="hero-item font-display font-bold tracking-tight">{t('hero.name')}</h1>
          <p className="hero-item font-display text-2xl text-accent md:text-3xl">{t('hero.role')}</p>
          <p className="hero-item max-w-2xl text-lg text-muted">{t('hero.lead')}</p>
          <div className="hero-item flex flex-wrap gap-3">
            <a className="btn btn-solid" href="#projetos">{t('hero.cta1')}</a>
            <a className="btn btn-ghost" href="#contato">{t('hero.cta2')}</a>
          </div>
        </div>
        <figure className="portrait">
          <picture>
            <source type="image/webp" srcSet="/img/mateus-640.webp 640w, /img/mateus-960.webp 960w" sizes="(min-width: 768px) 24rem, 9rem" />
            <img src="/img/mateus-640.jpg" srcSet="/img/mateus-640.jpg 640w, /img/mateus-960.jpg 960w" sizes="(min-width: 768px) 24rem, 9rem"
              width={640} height={800} alt={t('hero.photoAlt')} fetchPriority="high" decoding="async" />
          </picture>
        </figure>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useI18n();
  return (
    <Section id="sobre" title={t('about.title')}>
      <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
        <div className="space-y-5 text-lg">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
        </div>
        <dl className="space-y-5">
          <div><dt className="text-sm text-muted">{t('about.edu')}</dt><dd>{t('about.eduValue')}</dd></div>
          <div><dt className="text-sm text-muted">{t('about.lang')}</dt><dd>{t('about.langValue')}</dd></div>
          <div><dt className="text-sm text-muted">{t('about.where')}</dt><dd>Palhoça, SC</dd></div>
        </dl>
      </div>
    </Section>
  );
}

export function Experience() {
  const { lang, t } = useI18n();
  return (
    <Section id="experiencia" title={t('exp.title')}>
      <ol className="space-y-10">
        {experience.map((job) => (
          <li key={job.period.pt} className="job reveal">
            <p className="font-mono text-sm text-muted">{job.period[lang]}</p>
            <div>
              <h3>{job.role[lang]}</h3>
              <p className="text-accent">{job.company}</p>
              <ul>{job.points[lang].map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Skills() {
  const { lang, t } = useI18n();
  return (
    <Section id="tecnologias" title={t('stack.title')}>
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {skills.map((g) => (
          <div key={g.group.pt}>
            <h3 className="mb-3 text-sm text-muted">{g.group[lang]}</h3>
            <ul className="flex flex-wrap gap-2">{g.items.map((i) => <li key={i} className="tag !text-ink">{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
