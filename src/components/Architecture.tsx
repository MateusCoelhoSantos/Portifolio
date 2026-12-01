import { useI18n } from '../i18n';
import { Section } from './Sections';
import type { Lang } from '../content';

/*
 * Diagrama de arquitetura do HelpDesk Inteligente (tipo Architecture, da skill diagram-design).
 * Grade de 4px, conectores ortogonais, rótulos fora do traço, cor de destaque em 2 nós.
 * As cores vêm das variáveis do site, então o diagrama acompanha o tema claro e escuro.
 * Há dois desenhos do mesmo diagrama: um largo (telas a partir de 800px) e um estreito, em duas
 * colunas, para o celular. O CSS mostra só um deles, assim o texto nunca fica pequeno demais.
 */

type Txt = string | Record<Lang, string>;
interface NodeDef { x: number; y: number; name: Record<Lang, string>; sub: Txt; focal?: boolean; dashed?: boolean }
interface ArrowDef { d: string; dashed?: boolean; label: { x: number; y: number; anchor?: 'middle' | 'start' | 'end'; text: Record<Lang, string> } }
interface Layout { id: string; className: string; box: [number, number]; w: number; h: number; nameSize: number; subSize: number; labelSize: number; nodes: NodeDef[]; arrows: ArrowDef[] }

const same = (s: string): Record<Lang, string> => ({ pt: s, en: s });
const N = {
  front: { name: { pt: 'Frontend React', en: 'React frontend' }, sub: 'TypeScript · Vite', dashed: true },
  api: { name: { pt: 'API Laravel', en: 'Laravel API' }, sub: 'REST · Sanctum', focal: true },
  db: { name: same('PostgreSQL'), sub: { pt: 'chamados · log IA', en: 'tickets · AI log' } },
  queue: { name: { pt: 'Fila de jobs', en: 'Job queue' }, sub: 'Laravel Queue', dashed: true },
  provider: { name: { pt: 'Provider de IA', en: 'AI provider' }, sub: 'interface AIProvider' },
  ollama: { name: same('Ollama'), sub: 'Qwen 2.5 · local', focal: true },
};
const L = {
  rest: same('REST · JSON'), orm: same('ELOQUENT'), dispatch: { pt: 'DISPARA JOB', en: 'DISPATCH' }, job: same('JOB'),
  local: { pt: 'HTTP LOCAL', en: 'LOCAL HTTP' }, history: { pt: 'HISTÓRICO IA', en: 'SAVES HISTORY' },
};

const wide: Layout = {
  id: 'arch-w', className: 'diagram-wide', box: [744, 472], w: 168, h: 72, nameSize: 14, subSize: 11, labelSize: 9,
  nodes: [
    { ...N.front, x: 24, y: 40 }, { ...N.api, x: 288, y: 40 }, { ...N.db, x: 552, y: 40 },
    { ...N.queue, x: 288, y: 200 }, { ...N.provider, x: 552, y: 200 }, { ...N.ollama, x: 552, y: 360 },
  ],
  arrows: [
    { d: 'M192 76 H286', dashed: true, label: { x: 240, y: 66, text: L.rest } },
    { d: 'M456 76 H550', label: { x: 504, y: 66, text: L.orm } },
    { d: 'M372 112 V198', dashed: true, label: { x: 382, y: 160, anchor: 'start', text: L.dispatch } },
    { d: 'M456 236 H550', dashed: true, label: { x: 504, y: 226, text: L.job } },
    { d: 'M636 272 V358', label: { x: 646, y: 320, anchor: 'start', text: L.local } },
    { d: 'M636 200 V114', label: { x: 646, y: 160, anchor: 'start', text: L.history } },
  ],
};

const narrow: Layout = {
  id: 'arch-n', className: 'diagram-narrow', box: [360, 504], w: 128, h: 72, nameSize: 14, subSize: 10, labelSize: 10,
  nodes: [
    { ...N.front, x: 16, y: 24 }, { ...N.api, x: 16, y: 152 }, { ...N.queue, x: 16, y: 280 },
    { ...N.db, x: 216, y: 152 }, { ...N.provider, x: 216, y: 280 }, { ...N.ollama, x: 216, y: 408 },
  ],
  arrows: [
    { d: 'M80 96 V150', dashed: true, label: { x: 90, y: 128, anchor: 'start', text: L.rest } },
    { d: 'M144 188 H214', label: { x: 179, y: 180, text: L.orm } },
    { d: 'M80 224 V278', dashed: true, label: { x: 90, y: 256, anchor: 'start', text: L.dispatch } },
    { d: 'M144 316 H214', dashed: true, label: { x: 179, y: 308, text: L.job } },
    { d: 'M280 352 V406', label: { x: 270, y: 384, anchor: 'end', text: L.local } },
    { d: 'M280 280 V226', label: { x: 270, y: 258, anchor: 'end', text: L.history } },
  ],
};

const stroke = 'var(--muted)';
const pick = (t: Txt, lang: Lang) => (typeof t === 'string' ? t : t[lang]);

function Diagram({ layout: g, lang, title, desc }: { layout: Layout; lang: Lang; title: string; desc: string }) {
  const [bw, bh] = g.box;
  return (
    <svg className={g.className} viewBox={`0 0 ${bw} ${bh}`} role="img" aria-labelledby={`${g.id}-title ${g.id}-desc`}>
      <title id={`${g.id}-title`}>{title}</title>
      <desc id={`${g.id}-desc`}>{desc}</desc>
      <defs>
        <marker id={`${g.id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1 9 5 1 9" fill="none" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* conectores primeiro, para ficarem atrás dos nós */}
      {g.arrows.map((a) => (
        <g key={a.d}>
          <path d={a.d} fill="none" stroke={stroke} strokeWidth={a.dashed ? 1 : 1.2} strokeDasharray={a.dashed ? '4 3' : undefined} markerEnd={`url(#${g.id}-arrow)`} />
          <text x={a.label.x} y={a.label.y} textAnchor={a.label.anchor ?? 'middle'} fontSize={g.labelSize} letterSpacing="0.08em" fill="var(--muted)" fontFamily="var(--font-mono)">{a.label.text[lang]}</text>
        </g>
      ))}

      {g.nodes.map((n) => (
        <g key={n.name.pt}>
          <rect x={n.x} y={n.y} width={g.w} height={g.h} rx="6" fill="var(--bg)" />
          <rect x={n.x} y={n.y} width={g.w} height={g.h} rx="6"
            fill={n.focal ? 'color-mix(in srgb, var(--accent) 12%, var(--surface))' : 'var(--surface)'}
            stroke={n.focal ? 'var(--accent)' : 'var(--line)'} strokeWidth={n.focal ? 1.5 : 1} strokeDasharray={n.dashed ? '5 4' : undefined} />
          <text x={n.x + g.w / 2} y={n.y + 32} textAnchor="middle" fontSize={g.nameSize} fontWeight="600" fill="var(--ink)" fontFamily="var(--font-body)">{n.name[lang]}</text>
          <text x={n.x + g.w / 2} y={n.y + 52} textAnchor="middle" fontSize={g.subSize} fill="var(--muted)" fontFamily="var(--font-mono)">{pick(n.sub, lang)}</text>
        </g>
      ))}
    </svg>
  );
}

export function Architecture() {
  const { lang, t } = useI18n();
  const props = { lang, title: t('arch.alt'), desc: t('arch.desc') };
  return (
    <Section id="arquitetura" title={t('arch.title')}>
      <p className="max-w-2xl text-lg text-muted">{t('arch.lead')}</p>
      <figure className="diagram reveal">
        <div className="diagram-frame">
          <Diagram layout={wide} {...props} />
          <Diagram layout={narrow} {...props} />
        </div>
        <figcaption className="mt-4 text-sm text-muted">{t('arch.caption')}</figcaption>
      </figure>
    </Section>
  );
}
