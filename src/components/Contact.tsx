import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { Section } from './Sections';

const EMAIL = 'mateuscoelhosoporo@gmail.com';

export function Contact() {
  const { t } = useI18n();
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setToast(t('contact.copied'));
    } catch {
      setToast(EMAIL); // sem permissão de área de transferência: mostra o e-mail
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2200);
  };

  return (
    <>
      <Section id="contato" title={t('contact.title')}>
        <p className="max-w-xl text-lg text-muted">{t('contact.lead')}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button className="btn btn-solid" type="button" onClick={copy}>{t('contact.copy')}</button>
          <a className="btn btn-ghost" href={`mailto:${EMAIL}`}>{t('contact.mail')}</a>
          <a className="btn btn-ghost" href="https://www.linkedin.com/in/mateus-coelho-santos-a8574b233" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn btn-ghost" href="https://github.com/MateusCoelhoSantos" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </Section>
      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </>
  );
}
