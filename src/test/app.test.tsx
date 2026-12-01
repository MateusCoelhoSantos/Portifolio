import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { projects } from '../content';

const repoResponse = [
  { name: 'helpdesk-inteligente', pushed_at: '2026-11-20T10:00:00Z', stargazers_count: 3 },
  { name: 'WebAgenda', pushed_at: '2026-05-02T10:00:00Z', stargazers_count: 0 },
];

function mockGithub(impl: () => Promise<Response>) {
  const fetchMock = vi.fn(impl);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}
const ok = () => Promise.resolve(new Response(JSON.stringify(repoResponse), { status: 200 }));

beforeEach(() => {
  mockGithub(ok);
  Object.defineProperty(navigator, 'language', { value: 'pt-BR', configurable: true });
});

describe('conteúdo', () => {
  it('mostra nome, projetos e seções em português', async () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Mateus Coelho' })).toBeInTheDocument();
    for (const p of projects) expect(screen.getByRole('heading', { level: 3, name: p.name })).toBeInTheDocument();
    for (const name of ['Sobre', 'Experiência', 'Projetos', 'Arquitetura do HelpDesk Inteligente', 'Tecnologias', 'Contato']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument();
    }
  });

  it('o diagrama tem título e descrição acessíveis', () => {
    render(<App />);
    // há dois desenhos (largo e estreito); o CSS mostra um só, o jsdom não aplica CSS
    const svgs = screen.getAllByRole('img', { name: /arquitetura do helpdesk/i });
    expect(svgs).toHaveLength(2);
    for (const svg of svgs) {
      expect(svg.querySelector('title')).toHaveTextContent('Diagrama de arquitetura');
      expect(svg.querySelector('desc')?.textContent).toMatch(/Laravel/);
      for (const node of ['API Laravel', 'PostgreSQL', 'Ollama', 'Fila de jobs']) expect(within(svg as unknown as HTMLElement).getByText(node)).toBeInTheDocument();
    }
    expect(new Set(svgs.map((s) => s.id || s.getAttribute('aria-labelledby'))).size).toBe(2);
  });
});

describe('idioma', () => {
  it('troca para inglês, salva a escolha e atualiza <html lang> e o título', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /mudar idioma para inglês/i }));
    expect(screen.getByRole('heading', { level: 2, name: 'About' })).toBeInTheDocument();
    expect(localStorage.getItem('lang')).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toContain('Software developer');
  });

  it('usa o idioma salvo ao abrir', async () => {
    localStorage.setItem('lang', 'en');
    render(<App />);
    expect(await screen.findByRole('heading', { level: 2, name: 'About' })).toBeInTheDocument();
  });

  it('segue o idioma do navegador quando não há escolha salva', async () => {
    Object.defineProperty(navigator, 'language', { value: 'en-US', configurable: true });
    render(<App />);
    expect(await screen.findByRole('heading', { level: 2, name: 'About' })).toBeInTheDocument();
    expect(localStorage.getItem('lang')).toBeNull();
  });
});

describe('tema', () => {
  it('não grava nada na primeira visita e grava ao clicar', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(localStorage.getItem('theme')).toBeNull();
    await user.click(screen.getByRole('button', { name: /alternar tema/i }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    await user.click(screen.getByRole('button', { name: /alternar tema/i }));
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('respeita o tema escuro que já veio aplicado pelo <head>', () => {
    document.documentElement.dataset.theme = 'dark';
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBeNull();
  });
});

describe('menu no celular', () => {
  it('abre, fecha com Esc e fecha ao escolher um link', async () => {
    const user = userEvent.setup();
    render(<App />);
    const btn = screen.getByRole('button', { name: 'Abrir menu' });
    const nav = document.getElementById('mobile-nav')!;
    expect(nav).not.toBeVisible();
    await user.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    expect(nav).toBeVisible();
    await user.keyboard('{Escape}');
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    await user.click(btn);
    await user.click(within(nav).getByRole('link', { name: 'Projetos' }));
    expect(btn).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('copiar e-mail', () => {
  it('copia e avisa', async () => {
    const user = userEvent.setup();
    render(<App />);
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
    await user.click(screen.getByRole('button', { name: 'Copiar e-mail' }));
    expect(writeText).toHaveBeenCalledWith('mateuscoelhosoporo@gmail.com');
    expect(screen.getByRole('status')).toHaveTextContent('E-mail copiado');
  });

  it('mostra o endereço quando a área de transferência é negada', async () => {
    const user = userEvent.setup();
    render(<App />);
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('negado'));
    await user.click(screen.getByRole('button', { name: 'Copiar e-mail' }));
    expect(screen.getByRole('status')).toHaveTextContent('mateuscoelhosoporo@gmail.com');
  });
});

describe('dados do GitHub', () => {
  it('mostra a data de atualização e as estrelas quando a API responde', async () => {
    render(<App />);
    const article = screen.getByRole('heading', { level: 3, name: 'HelpDesk Inteligente' }).closest('article')!;
    await waitFor(() => expect(article).toHaveTextContent(/Atualizado em .*2026/));
    expect(within(article).getByLabelText('3 stars')).toBeInTheDocument();
    const agenda = screen.getByRole('heading', { level: 3, name: 'WebAgenda' }).closest('article')!;
    await waitFor(() => expect(agenda).toHaveTextContent(/Atualizado em/));
    expect(within(agenda).queryByLabelText(/stars/)).toBeNull();
  });

  it('guarda a resposta no cache da sessão e não busca de novo', async () => {
    const fetchMock = mockGithub(ok);
    const { unmount } = render(<App />);
    await waitFor(() => expect(sessionStorage.getItem('gh-repos-v1')).not.toBeNull());
    unmount();
    render(<App />);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['erro de rede', () => Promise.reject(new TypeError('offline'))],
    ['limite da API (403)', () => Promise.resolve(new Response('{}', { status: 403 }))],
    ['resposta fora do formato', () => Promise.resolve(new Response('{"message":"x"}', { status: 200 }))],
  ])('o site continua completo com %s', async (_nome, impl) => {
    const fetchMock = mockGithub(impl);
    render(<App />);
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(screen.getAllByRole('link', { name: /Ver no GitHub/ })).toHaveLength(projects.length);
    expect(screen.queryByText(/Atualizado em/)).toBeNull();
  });
});
