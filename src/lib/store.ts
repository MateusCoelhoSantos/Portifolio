/* localStorage e sessionStorage podem falhar (aba anônima, bloqueio), então tudo passa por aqui */
const safe = (get: () => Storage) => ({
  get(key: string): string | null {
    try { return get().getItem(key); } catch { return null; }
  },
  set(key: string, value: string): void {
    try { get().setItem(key, value); } catch { /* ignora */ }
  },
});

export const local = safe(() => localStorage);
export const session = safe(() => sessionStorage);
