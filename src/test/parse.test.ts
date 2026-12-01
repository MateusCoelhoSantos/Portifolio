import { describe, it, expect } from 'vitest';
import { parseRepos } from '../hooks/useGithubRepos';

describe('parseRepos', () => {
  it('indexa pelo nome em minúsculas', () => {
    const map = parseRepos([{ name: 'WebAgenda', pushed_at: '2026-01-01T00:00:00Z', stargazers_count: 2 }]);
    expect(map.webagenda).toEqual({ pushedAt: '2026-01-01T00:00:00Z', stars: 2 });
  });
  it('ignora entradas inválidas e formatos inesperados', () => {
    expect(parseRepos(null)).toEqual({});
    expect(parseRepos({ message: 'rate limit' })).toEqual({});
    expect(parseRepos([{ name: 1 }, null, { name: 'x' }])).toEqual({});
  });
  it('trata estrelas ausentes como zero', () => {
    expect(parseRepos([{ name: 'a', pushed_at: 'd' }]).a.stars).toBe(0);
  });
});
