import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
  document.documentElement.dataset.theme = 'light';
  vi.unstubAllGlobals();
});

// jsdom não tem matchMedia
if (!window.matchMedia) {
  window.matchMedia = (query: string) => ({
    matches: query.includes('reduce'), media: query, onchange: null,
    addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
  }) as MediaQueryList;
}

// jsdom não tem IntersectionObserver
if (!('IntersectionObserver' in window)) {
  class IO { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }
  (window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = IO;
}
