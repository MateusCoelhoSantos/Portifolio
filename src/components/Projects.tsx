import { useI18n } from '../i18n';
import { projects } from '../content';
import type { RepoMap } from '../hooks/useGithubRepos';
import { Section } from './Sections';

const arrow = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
);
const star = (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z" /></svg>
);

export function Projects({ repos }: { repos: RepoMap }) {
  const { lang, t } = useI18n();
  const month = new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en', { month: 'short', year: 'numeric' });

  return (
    <Section id="projetos" title={t('proj.title')}>
      <div>
        {projects.map((p) => {
          const info = repos[p.url.split('/').pop()!.toLowerCase()];
          return (
            <article key={p.url} className="project reveal">
              <h3>{p.name}</h3>
              <div className="space-y-4">
                <p className="text-muted">{p.desc[lang]}</p>
                <ul className="tags">{p.tags.map((tag) => <li key={tag} className="tag">{tag}</li>)}</ul>
                <div className="project-foot">
                  <a className="project-link" href={p.url} target="_blank" rel="noopener noreferrer">{t('project.view')} {arrow}</a>
                  {info && (
                    <span className="project-meta">
                      {t('project.updated')} {month.format(new Date(info.pushedAt))}
                      {info.stars > 0 && <span className="stars" aria-label={`${info.stars} stars`}>{star}{info.stars}</span>}
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
