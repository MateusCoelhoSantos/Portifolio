// Todo o texto do site fica aqui. Para mudar algo, edite este arquivo.
export type Lang = 'pt' | 'en';
export type Localized = Record<Lang, string>;

const pt = {
    'nav.skip': 'Ir para o conteúdo',
    'nav.about': 'Sobre', 'nav.experience': 'Experiência', 'nav.projects': 'Projetos', 'nav.stack': 'Tecnologias', 'nav.contact': 'Contato',
    'hero.name': 'Mateus Coelho',
    'hero.role': 'Desenvolvedor de software',
    'hero.lead': 'Desenvolvo aplicações web e APIs com PHP, Laravel, JavaScript e PostgreSQL. Meu projeto mais recente, o HelpDesk Inteligente, usa IA local para classificar e resumir chamados.',
    'hero.cta1': 'Ver projetos', 'hero.cta2': 'Falar comigo',
    'hero.photoAlt': 'Retrato de Mateus Coelho',
    'about.title': 'Sobre',
    'about.p1': 'Sou bacharel em Sistemas de Informação e tenho experiência em desenvolvimento e manutenção de sistemas de gestão comercial (ERP) e em bancos de dados PostgreSQL.',
    'about.p2': 'Comecei no suporte técnico, atendendo usuários e investigando problemas, e depois passei a atuar como desenvolvedor. Me interesso por automação de processos.',
    'about.edu': 'Formação', 'about.eduValue': 'Bacharelado em Sistemas de Informação, Afya São Lucas Ji-Paraná (2022 a 2025)',
    'about.lang': 'Idiomas', 'about.langValue': 'Português (nativo), inglês (intermediário)',
    'about.where': 'Local',
    'exp.title': 'Experiência',
    'proj.title': 'Projetos',
    'stack.title': 'Tecnologias',
    'contact.title': 'Contato',
    'contact.lead': 'Quer conversar sobre uma vaga ou um projeto? Me escreva.',
    'contact.copy': 'Copiar e-mail', 'contact.mail': 'Enviar e-mail', 'contact.copied': 'E-mail copiado',
    'footer.built': 'Feito com React, TypeScript, Vite, Tailwind e GSAP',
    'project.updated': 'Atualizado em',
    'arch.title': 'Arquitetura do HelpDesk Inteligente',
    'arch.lead': 'Como o projeto se organiza: o frontend em React conversa com a API Laravel, e a IA local roda em segundo plano, numa fila, para não travar o atendimento.',
    'arch.caption': 'Linha tracejada: etapa assíncrona ou ainda em desenvolvimento.',
    'arch.alt': 'Diagrama de arquitetura do HelpDesk Inteligente',
    'arch.desc': 'O frontend React chama a API Laravel por REST. A API grava no PostgreSQL e envia jobs para uma fila. A fila chama um provider de IA, que usa o Ollama local e salva o histórico no PostgreSQL.',
    'project.view': 'Ver no GitHub',
    'meta.title': 'Mateus Coelho · Desenvolvedor de software',
    'meta.desc': 'Portfólio de Mateus Coelho, desenvolvedor de software em Palhoça, SC. PHP, Laravel, JavaScript e PostgreSQL.',
    'aria.langBtn': 'EN: mudar idioma para inglês', 'aria.theme': 'Alternar tema', 'aria.menu': 'Abrir menu', 'aria.menuClose': 'Fechar menu',
} as const;

const en: Record<keyof typeof pt, string> = {
    'nav.skip': 'Skip to content',
    'nav.about': 'About', 'nav.experience': 'Experience', 'nav.projects': 'Projects', 'nav.stack': 'Stack', 'nav.contact': 'Contact',
    'hero.name': 'Mateus Coelho',
    'hero.role': 'Software developer',
    'hero.lead': 'I build web applications and APIs with PHP, Laravel, JavaScript and PostgreSQL. My latest project, HelpDesk Inteligente, uses local AI to classify and summarize tickets.',
    'hero.cta1': 'See projects', 'hero.cta2': 'Get in touch',
    'hero.photoAlt': 'Portrait of Mateus Coelho',
    'about.title': 'About',
    'about.p1': 'I hold a bachelor\'s degree in Information Systems and have experience developing and maintaining business management systems (ERP) and working with PostgreSQL databases.',
    'about.p2': 'I started in technical support, helping users and investigating problems, and later moved into development. I am interested in process automation.',
    'about.edu': 'Education', 'about.eduValue': 'B.Sc. in Information Systems, Afya São Lucas Ji-Paraná (2022 to 2025)',
    'about.lang': 'Languages', 'about.langValue': 'Portuguese (native), English (intermediate)',
    'about.where': 'Location',
    'exp.title': 'Experience',
    'proj.title': 'Projects',
    'stack.title': 'Stack',
    'contact.title': 'Contact',
    'contact.lead': 'Want to talk about a job or a project? Write to me.',
    'contact.copy': 'Copy email', 'contact.mail': 'Send email', 'contact.copied': 'Email copied',
    'footer.built': 'Built with React, TypeScript, Vite, Tailwind and GSAP',
    'project.updated': 'Updated',
    'arch.title': 'HelpDesk Inteligente architecture',
    'arch.lead': 'How the project is organized: the React frontend talks to the Laravel API, and local AI runs in the background through a queue so it never blocks support work.',
    'arch.caption': 'Dashed line: asynchronous step or still in development.',
    'arch.alt': 'HelpDesk Inteligente architecture diagram',
    'arch.desc': 'The React frontend calls the Laravel API over REST. The API writes to PostgreSQL and dispatches jobs to a queue. The queue calls an AI provider that uses local Ollama and saves the history in PostgreSQL.',
    'project.view': 'View on GitHub',
    'meta.title': 'Mateus Coelho · Software developer',
    'meta.desc': 'Portfolio of Mateus Coelho, software developer in Palhoça, Brazil. PHP, Laravel, JavaScript and PostgreSQL.',
    'aria.langBtn': 'PT: switch language to Portuguese', 'aria.theme': 'Toggle theme', 'aria.menu': 'Open menu', 'aria.menuClose': 'Close menu',
};

export const ui: Record<Lang, Record<keyof typeof pt, string>> = { pt, en };

export const experience = [
  {
    period: { pt: '01/2024 a 03/2026', en: '01/2024 to 03/2026' },
    company: 'Evolução Desenvolvimento de Sistemas',
    role: { pt: 'Desenvolvedor Júnior', en: 'Junior Developer' },
    points: {
      pt: ['Desenvolvimento e manutenção de funcionalidades e regras de negócio em ERP, com Delphi e PostgreSQL', 'Análise e correção de bugs, testes e consultas SQL', 'Trabalho em projetos Scrum, com Git, GitHub e Jira'],
      en: ['Built and maintained features and business rules in an ERP, using Delphi and PostgreSQL', 'Bug analysis and fixing, testing and SQL queries', 'Worked on Scrum projects with Git, GitHub and Jira'],
    },
  },
  {
    period: { pt: '03/2022 a 01/2024', en: '03/2022 to 01/2024' },
    company: 'Evolução Desenvolvimento de Sistemas',
    role: { pt: 'Técnico de Suporte Help Desk', en: 'Help Desk Support Technician' },
    points: {
      pt: ['Atendimento e orientação a usuários do ERP', 'Diagnóstico de problemas com testes, configurações e consultas SQL', 'Acompanhamento de chamados e comunicação com as equipes responsáveis'],
      en: ['Supported and guided ERP users', 'Diagnosed problems through tests, configuration checks and SQL queries', 'Tracked tickets and coordinated with the responsible teams'],
    },
  },
];

export interface Project { name: string; url: string; desc: Localized; tags: string[] }

export const projects: Project[] = [
  {
    name: 'HelpDesk Inteligente',
    url: 'https://github.com/MateusCoelhoSantos/helpdesk-inteligente',
    desc: {
      pt: 'Plataforma de Service Desk com gestão de chamados, painel com indicadores de SLA e IA local para classificar e resumir atendimentos. Tem API REST documentada e testes automatizados. O frontend em React está em desenvolvimento.',
      en: 'Service Desk platform with ticket management, an SLA dashboard and local AI to classify and summarize tickets. It has a documented REST API and automated tests. The React frontend is in progress.',
    },
    tags: ['Laravel', 'PostgreSQL', 'Ollama', 'React', 'TypeScript'],
  },
  {
    name: 'WebAgenda',
    url: 'https://github.com/MateusCoelhoSantos/WebAgenda',
    desc: {
      pt: 'Sistema web de gestão de reservas para hotéis e pousadas: painel com ocupação, calendário, clientes, quartos com fotos e tema claro e escuro. Publicado em hospedagem compartilhada.',
      en: 'Web reservation system for hotels and guesthouses: occupancy dashboard, calendar, guests, rooms with photos and light and dark themes. Deployed on shared hosting.',
    },
    tags: ['PHP', 'MySQL', 'Bootstrap', 'FullCalendar'],
  },
  {
    name: 'Salve o Meio Ambiente',
    url: 'https://github.com/MateusCoelhoSantos/SalveOMeioAmbiente',
    desc: {
      pt: 'Jogo educacional 2D, em desenvolvimento, feito para a disciplina de Projeto de Extensão. Holly precisa coletar 25 lixos contra o tempo e depois separá-los para reciclagem.',
      en: 'A 2D educational game, still in development, made for a university extension project. Holly must collect 25 pieces of trash against the clock and then sort them for recycling.',
    },
    tags: ['Godot', 'GDScript'],
  },
  {
    name: 'Starfall Quest',
    url: 'https://github.com/MateusCoelhoSantos/StarfallQuest',
    desc: {
      pt: 'Jogo 2D de corrida sem fim: pule obstáculos, colete estrelas e bata o seu recorde, que fica salvo localmente. A velocidade aumenta durante a partida.',
      en: 'A 2D endless runner: jump over obstacles, collect stars and beat your high score, which is saved locally. The speed increases as you play.',
    },
    tags: ['Godot', 'GDScript'],
  },
];

export const skills = [
  { group: { pt: 'Linguagens', en: 'Languages' }, items: ['Delphi', 'PHP', 'JavaScript', 'TypeScript', 'Python'] },
  { group: { pt: 'Frameworks e bibliotecas', en: 'Frameworks and libraries' }, items: ['Laravel', 'React', 'Vite', 'Tailwind CSS', 'GSAP'] },
  { group: { pt: 'Bancos de dados', en: 'Databases' }, items: ['PostgreSQL', 'MySQL', 'Firebird'] },
  { group: { pt: 'Ferramentas', en: 'Tools' }, items: ['Git', 'GitHub', 'Jira', 'Godot'] },
];
