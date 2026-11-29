# Portfólio · Mateus Coelho

Landing page pessoal feita para praticar frontend com JavaScript puro.

## O que usa

| Ferramenta | Para quê |
| --- | --- |
| **Vite** | Servidor de desenvolvimento e build |
| **Tailwind CSS 4** | Estilos com classes utilitárias e variáveis de tema |
| **GSAP + ScrollTrigger** | Animação de entrada e de rolagem |
| **JavaScript (módulos)** | Tema claro/escuro, português/inglês, listas renderizadas por dados e botão de copiar e-mail |

Também respeita `prefers-reduced-motion`, funciona só com teclado e tem tema e idioma salvos no navegador.

## Como rodar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera a pasta dist
npm run preview  # testa a versão de produção
```

## Onde editar

- `src/content.js`: todos os textos (português e inglês), experiência, projetos e tecnologias
- `src/main.js`: comportamento (idioma, tema, animações)
- `src/style.css`: cores, fontes e componentes
- `index.html`: estrutura da página
