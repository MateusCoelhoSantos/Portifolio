import { useEffect, useState } from 'react';
import { session } from '../lib/store';

export interface RepoInfo { pushedAt: string; stars: number }
export type RepoMap = Record<string, RepoInfo>;

const USER = 'MateusCoelhoSantos';
const CACHE_KEY = 'gh-repos-v1';
const TTL = 10 * 60 * 1000;

interface ApiRepo { name: string; pushed_at: string; stargazers_count: number }

export function parseRepos(data: unknown): RepoMap {
  const map: RepoMap = {};
  if (!Array.isArray(data)) return map;
  for (const r of data as ApiRepo[]) {
    if (typeof r?.name === 'string' && typeof r.pushed_at === 'string') {
      map[r.name.toLowerCase()] = { pushedAt: r.pushed_at, stars: Number(r.stargazers_count) || 0 };
    }
  }
  return map;
}

function readCache(): RepoMap | null {
  const raw = session.get(CACHE_KEY);
  if (!raw) return null;
  try {
    const { at, repos } = JSON.parse(raw) as { at: number; repos: RepoMap };
    return Date.now() - at < TTL ? repos : null;
  } catch { return null; }
}

/**
 * Busca dados vivos dos repositórios (data da última atualização e estrelas).
 * A lista de projetos é escrita à mão; se a API falhar ou atingir o limite,
 * o site continua completo, só sem essas informações extras.
 */
export function useGithubRepos(): RepoMap {
  const [repos, setRepos] = useState<RepoMap>({});

  useEffect(() => {
    const cached = readCache();
    if (cached) { setRepos(cached); return; }

    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, {
      signal: ctrl.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data) => {
        const map = parseRepos(data);
        session.set(CACHE_KEY, JSON.stringify({ at: Date.now(), repos: map }));
        setRepos(map);
      })
      .catch(() => { /* sem dados extras */ });

    return () => ctrl.abort();
  }, []);

  return repos;
}
