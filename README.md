# Portfólio · Mateus Coelho

Site pessoal com experiência, projetos e contato, em português e inglês, com tema claro e escuro.

**Online:** https://mateus-coelho.vercel.app/

## O que usa

| Ferramenta | Para quê |
| --- | --- |
| **React 19 + TypeScript** | Componentes, estado (idioma, tema, menu) e tipos para os dados |
| **Vite** | Servidor de desenvolvimento e build |
| **Tailwind CSS 4** | Estilos com classes utilitárias e variáveis de tema |
| **GSAP + ScrollTrigger** | Animação de abertura e de rolagem |
| **Vitest + Testing Library** | Testes dos componentes |
| **API do GitHub** | Data da última atualização e estrelas de cada projeto |

## Como funciona

- **HTML pré-gerado.** No build, o React roda no servidor (`scripts/prerender.mjs`) e grava o HTML pronto em `dist/index.html`. O conteúdo aparece mesmo sem JavaScript e os buscadores o leem. No navegador, o React só "hidrata" a página.
- **Textos em um só lugar.** `src/content.ts` guarda todos os textos em português e inglês, a experiência, os projetos e as tecnologias. O título e a descrição da página também saem dali.
- **Projetos com dados vivos.** A lista é escrita à mão. A API do GitHub só acrescenta a data de atualização e as estrelas. Se a API falhar ou atingir o limite, o site continua completo.
- **Diagrama de arquitetura** do HelpDesk Inteligente em SVG, com um desenho para tela larga e outro para celular.
- **Rolagem animada.** Os links do menu levam à seção com uma rolagem suave (`useSmoothAnchors`), e o link da seção visível fica destacado (`useActiveSection`). As seções entram com uma animação leve ao aparecer na tela (`useMotion`).
- Respeita `prefers-reduced-motion`, funciona só com teclado, imprime com todo o conteúdo visível e guarda tema e idioma só quando a pessoa escolhe. Com a opção de reduzir animações ligada no sistema (no Windows, em Efeitos de animação), a rolagem e as entradas viram trocas instantâneas.
- **Acessibilidade verificada** com axe: contraste, nomes de botões e links, ordem do teclado e estrutura dos títulos.
- **Publicação na Vercel**, a cada envio para a branch `main`. O build roda `tsc`, o Vite e o pré-geramento do HTML.

## Como rodar

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5173
npm test           # testes
npm run typecheck  # checagem de tipos
npm run build      # confere os tipos, gera dist/ e pré-gera o HTML
npm run preview    # testa a versão de produção
```

## Onde editar

- `src/content.ts`: textos, experiência, projetos e tecnologias
- `src/components/`: seções da página e o diagrama (`Architecture.tsx`)
- `src/hooks/`: tema, animações e busca no GitHub
- `src/i18n.tsx`: troca de idioma
- `src/style.css`: cores, fontes e estilos
- `src/test/`: testes
- `scripts/prerender.mjs`: gera o HTML pronto no build
