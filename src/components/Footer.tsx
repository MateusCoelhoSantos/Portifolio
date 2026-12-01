import { useI18n } from '../i18n';

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-line py-8">
      <div className="wrap flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <span suppressHydrationWarning>© {new Date().getFullYear()} Mateus Coelho</span>
        <span>{t('footer.built')}</span>
      </div>
    </footer>
  );
}
