// Todo o texto do site fica aqui. Para mudar algo, edite este arquivo.
export const ui = {
  pt: {
    'nav.skip': 'Ir para o conteúdo',
    'nav.about': 'Sobre', 'nav.experience': 'Experiência', 'nav.projects': 'Projetos', 'nav.stack': 'Tecnologias', 'nav.contact': 'Contato',
    'hero.eyebrow': 'Palhoça, SC · Brasil',
    'hero.name': 'Mateus Coelho',
    'hero.role': 'Desenvolvedor de software',
    'hero.lead': 'Desenvolvo aplicações web e APIs com PHP, Laravel, JavaScript e PostgreSQL, incluindo recursos de IA local, e transformo necessidades do negócio em sistemas que funcionam.',
    'hero.cta1': 'Ver projetos', 'hero.cta2': 'Falar comigo',
    'hero.photoAlt': 'Retrato de Mateus Coelho',
    'about.title': 'Sobre',
    'about.p1': 'Sou bacharel em Sistemas de Informação e tenho experiência em desenvolvimento e manutenção de sistemas de gestão comercial (ERP) e em bancos de dados PostgreSQL.',
    'about.p2': 'Comecei no suporte técnico, atendendo usuários e investigando problemas, e depois passei a atuar como desenvolvedor. Tenho interesse em automação de processos e em soluções que atendam às necessidades do negócio.',
    'about.edu': 'Formação', 'about.eduValue': 'Bacharelado em Sistemas de Informação, Afya São Lucas Ji-Paraná (2022 a 2025)',
    'about.lang': 'Idiomas', 'about.langValue': 'Português (nativo), inglês (intermediário)',
    'about.where': 'Local',
    'exp.title': 'Experiência',
    'proj.title': 'Projetos',
    'stack.title': 'Tecnologias',
    'contact.title': 'Contato',
    'contact.lead': 'Quer conversar sobre uma vaga, um projeto ou uma ideia? Me escreva.',
    'contact.copy': 'Copiar e-mail', 'contact.mail': 'Enviar e-mail', 'contact.copied': 'E-mail copiado',
    'footer.built': 'Feito com JavaScript, Vite, Tailwind e GSAP',
    'project.view': 'Ver no GitHub',
    'meta.title': 'Mateus Coelho · Desenvolvedor de software',
    'meta.desc': 'Portfólio de Mateus Coelho, desenvolvedor de software em Palhoça, SC. PHP, Laravel, JavaScript e PostgreSQL.',
    'aria.langBtn': 'Change language to English', 'aria.theme': 'Alternar tema',
  },
  en: {
    'nav.skip': 'Skip to content',
    'nav.about': 'About', 'nav.experience': 'Experience', 'nav.projects': 'Projects', 'nav.stack': 'Stack', 'nav.contact': 'Contact',
    'hero.eyebrow': 'Palhoça, SC · Brazil',
    'hero.name': 'Mateus Coelho',
    'hero.role': 'Software developer',
    'hero.lead': 'I build web applications and APIs with PHP, Laravel, JavaScript and PostgreSQL, including local AI features, and turn business needs into systems that work.',
    'hero.cta1': 'See projects', 'hero.cta2': 'Get in touch',
    'hero.photoAlt': 'Portrait of Mateus Coelho',
    'about.title': 'About',
    'about.p1': 'I hold a bachelor\'s degree in Information Systems and have experience developing and maintaining business management systems (ERP) and working with PostgreSQL databases.',
    'about.p2': 'I started in technical support, helping users and investigating problems, and later moved into development. I am interested in process automation and in solutions that meet real business needs.',
    'about.edu': 'Education', 'about.eduValue': 'B.Sc. in Information Systems, Afya São Lucas Ji-Paraná (2022 to 2025)',
    'about.lang': 'Languages', 'about.langValue': 'Portuguese (native), English (intermediate)',
    'about.where': 'Location',
    'exp.title': 'Experience',
    'proj.title': 'Projects',
    'stack.title': 'Stack',
    'contact.title': 'Contact',
    'contact.lead': 'Want to talk about a job, a project or an idea? Write to me.',
    'contact.copy': 'Copy email', 'contact.mail': 'Send email', 'contact.copied': 'Email copied',
    'footer.built': 'Built with JavaScript, Vite, Tailwind and GSAP',
    'project.view': 'View on GitHub',
    'meta.title': 'Mateus Coelho · Software developer',
    'meta.desc': 'Portfolio of Mateus Coelho, software developer in Palhoça, Brazil. PHP, Laravel, JavaScript and PostgreSQL.',
    'aria.langBtn': 'Mudar idioma para português', 'aria.theme': 'Toggle theme',
  },
};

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

export const projects = [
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
      pt: 'Sistema web de agendamento para hotéis: clientes, quartos com imagens e reservas, além de login, perfil e recuperação de senha por e-mail.',
      en: 'Web booking system for hotels: guests, rooms with images and reservations, plus login, profile and password recovery by email.',
    },
    tags: ['PHP', 'MySQL', 'PHPMailer'],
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
  { group: { pt: 'Linguagens', en: 'Languages' }, items: ['Delphi', 'PHP', 'JavaScript', 'Python'] },
  { group: { pt: 'Frameworks e bibliotecas', en: 'Frameworks and libraries' }, items: ['Laravel', 'Vite', 'Tailwind CSS', 'GSAP'] },
  { group: { pt: 'Bancos de dados', en: 'Databases' }, items: ['PostgreSQL', 'MySQL', 'Firebird'] },
  { group: { pt: 'Ferramentas', en: 'Tools' }, items: ['Git', 'GitHub', 'Jira', 'Godot'] },
];
