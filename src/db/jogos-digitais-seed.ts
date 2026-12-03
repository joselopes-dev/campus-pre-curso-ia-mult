import { Course, Module, Discipline } from '../types/index.ts';

export const JOGOS_DIGITAIS_COURSE_ID = 'curso-jogos-digitais';
export const JOGOS_DIGITAIS_DISCIPLINE_HOURS = 10;

export const JOGOS_DIGITAIS_COURSE: Course = {
  id: JOGOS_DIGITAIS_COURSE_ID,
  slug: 'jogos-digitais',
  title: 'Curso Técnico de Nível Médio em Programação de Jogos Digitais — Pré-Curso CAMPUS IA',
  shortTitle: 'Programação de Jogos Digitais',
  badge: 'GAMES',
  description:
    'Pré-curso preparatório em 3 módulos com 19 componentes curriculares de 10 horas cada (190 horas na CAMPUS IA; referência curricular oficial de 1.000 horas), abrangendo lógica, matemática, design de jogos, POO, estruturas de dados, web, bancos de dados, testes, Unity 2D/3D, realidade virtual, mobile e IA para jogos.',
  accentColor: 'fuchsia',
  officialMatrixReference:
    'Matriz Curricular CETAM — Curso Técnico de Nível Médio em Programação de Jogos Digitais (1.000 horas totais na matriz oficial: 320h no Módulo I, 340h no Módulo II e 340h no Módulo III, preservadas exclusivamente como referência curricular; carga horária na CAMPUS IA padronizada em 10h por componente, totalizando 190 horas).',
  disciplineHours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
  isActive: true,
  order: 6,
};

export const JOGOS_DIGITAIS_MODULES: Module[] = [
  {
    id: 1,
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    code: 'MOD-I-JD',
    title: 'Módulo I',
    subtitle: 'Fundamentos de jogos, gamificação, lógica, matemática aplicada, game design, ferramentas gráficas e prática I',
    total_hours: 70, // Calculado dinamicamente: 7 componentes x 10h (referência oficial CETAM: 320h)
    description:
      '7 componentes curriculares (70h na CAMPUS IA; carga horária oficial na matriz CETAM: 320h como referência documental). Base em gamificação, algoritmos, matemática vetorial, design de jogos, arte digital básica, lógica de jogos eletrônicos e prática supervisionada I.',
    order: 1,
    isSingleStage: false,
  },
  {
    id: 2,
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    code: 'MOD-II-JD',
    title: 'Módulo II',
    subtitle: 'POO, estruturas de dados, programação Web (HTML5/CSS/JS), bancos de dados, UI/UX, testes e prática II',
    total_hours: 70, // Calculado dinamicamente: 7 componentes x 10h (referência oficial CETAM: 340h)
    description:
      '7 componentes curriculares (70h na CAMPUS IA; carga horária oficial na matriz CETAM: 340h como referência documental). Engenharia de código orientado a objetos, estruturas de dados, jogos web, persistência SQL/NoSQL, usabilidade/HUD, QA e otimização e prática supervisionada II.',
    order: 2,
    isSingleStage: false,
  },
  {
    id: 3,
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    code: 'MOD-III-JD',
    title: 'Módulo III',
    subtitle: 'Jogos 2D com Unity, Jogos 3D e Realidade Virtual, Dispositivos Móveis, IA para Jogos e Prática III',
    total_hours: 50, // Calculado dinamicamente: 5 componentes x 10h (referência oficial CETAM: 340h)
    description:
      '5 componentes curriculares (50h na CAMPUS IA; carga horária oficial na matriz CETAM: 340h como referência documental). Desenvolvimento multiplataforma em Unity 2D/3D/VR, jogos móveis Android/iOS, agentes inteligentes para jogos e prática supervisionada III.',
    order: 3,
    isSingleStage: false,
  },
];

export const JOGOS_DIGITAIS_DISCIPLINES: Discipline[] = [
  // =========================================================================
  // MÓDULO I (7 componentes x 10h = 70h CAMPUS IA | 320h ref. oficial CETAM)
  // =========================================================================
  {
    id: 'jd-disc-01',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 1,
    code: 'JD-101',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Fundamentos de Jogos Digitais e Gamificação',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'História e indústria dos jogos digitais, taxonomia de gêneros, elementos de jogos (MDA: Mecânica, Dinâmica e Estética), loops de engajamento e gamificação ética aplicada à educação e negócios. Referência oficial na matriz CETAM: 40h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Analisar gêneros, plataformas e ciclos de produção na indústria de jogos digitais',
      'Aplicar o framework MDA e técnicas de gamificação com foco em motivação intrínseca',
      'Distinguir mecânicas saudáveis de práticas manipulativas em sistemas gamificados',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-1/01-fundamentos-jogos-gamificacao',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-02',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 2,
    code: 'JD-102',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Lógica de Programação e Algoritmo',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Pensamento computacional, variáveis e tipos de estado, operadores booleanos para regras de jogo, desvios condicionais, laços de repetição, funções, matrizes de mapa e depuração passo a passo. Referência oficial na matriz CETAM: 60h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Traduzir regras de jogo em algoritmos determinísticos com fluxogramas e pseudocódigo',
      'Implementar condicionais, laços, funções e matrizes bidimensionais (grids/mapas)',
      'Realizar testes de mesa e rastreamento de estado para depuração lógica',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-1/02-logica-programacao-algoritmo',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-03',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 3,
    code: 'JD-103',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Matemática Aplicada à Programação',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Sistemas de coordenadas 2D/3D, álgebra vetorial (soma, normalização, produto escalar e vetorial), trigonometria para rotação e mira, matrizes de transformação e probabilidade para balanceamento. Referência oficial na matriz CETAM: 40h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Calcular deslocamentos, direções e velocidades utilizando vetores normalizados e deltaTime',
      'Aplicar trigonometria e produto escalar na detecção de campo de visão e trajetórias',
      'Modelar matrizes de transformação (translação, rotação, escala) e curvas de probabilidade',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-1/03-matematica-aplicada-programacao',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-04',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 4,
    code: 'JD-104',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Introdução ao Design de Jogos',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Elaboração de Game Design Document (GDD), core loop, curva de dificuldade e fluxo (Flow), design de níveis (level design), narrativa interativa, prototipagem em papel e playtesting. Referência oficial na matriz CETAM: 40h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Estruturar um Game Design Document (GDD) claro com escopo, pilares e público-alvo',
      'Projetar core loops equilibrados, progressão de desafio e mecânicas de feedback',
      'Conduzir sessões de playtest em protótipos de baixa fidelidade para validar diversão e clareza',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-1/04-introducao-design-jogos',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-05',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 5,
    code: 'JD-105',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Ferramentas Gráficas Básicas para Jogos',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Gráficos raster vs. vetoriais, pixel art, criação de spritesheets e tilesets, paletas de cores, resolução, formatos de exportação (PNG/SVG/Atlas) e princípios básicos de animação 2D e modelagem introdutória. Referência oficial na matriz CETAM: 40h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Produzir e organizar spritesheets, tilesets e camadas visuais coerentes com a direção de arte',
      'Aplicar teoria das cores, contraste figura-fundo e legibilidade visual em tempo real',
      'Exportar assets otimizados com canal alfa, dimensões potência-de-dois e nomenclatura padronizada',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-1/05-ferramentas-graficas-jogos',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-06',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 6,
    code: 'JD-106',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Programação de Jogos Eletrônicos',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Arquitetura do Game Loop (Input, Update, Render), independência de taxa de quadros com deltaTime, leitura de controles, máquina de estados básica do jogo, colisões AABB/Círculo e reprodução de áudio/efeitos. Referência oficial na matriz CETAM: 40h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Implementar um game loop estável com cálculo de deltaTime e gerenciamento de estados de cena',
      'Programar detecção e resposta a colisões 2D (AABB e círculos) e entrada de teclado/mouse/gamepad',
      'Integrar áudio espacial básico, pontuação e condições de vitória/derrota em protótipos jogáveis',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-1/06-programacao-jogos-eletronicos',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-07',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 7,
    code: 'JD-107',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Prática Profissional Supervisionada I',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Projeto integrador do Módulo I: concepção de GDD enxuto, produção de assets visuais 2D e implementação de protótipo jogável com movimentação vetorial, colisão e pontuação documentados. Referência oficial na matriz CETAM: 60h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Integrar game design, arte 2D básica, matemática vetorial e programação de game loop em um protótipo',
      'Versionar código e assets com organização de pastas e README técnico de execução',
      'Registrar evidências de playtest inicial e ajustes de jogabilidade realizados',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-1/07-pratica-supervisionada-1',
    totalLessons: 1,
  },

  // =========================================================================
  // MÓDULO II (7 componentes x 10h = 70h CAMPUS IA | 340h ref. oficial CETAM)
  // =========================================================================
  {
    id: 'jd-disc-08',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 8,
    code: 'JD-201',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Programação Orientada a Objetos',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Classes, objetos, encapsulamento, herança, polimorfismo, interfaces e composição aplicadas a entidades de jogos (Personagens, Armas, Inimigos, Itens), além de padrões Observer, State e Object Pool. Referência oficial na matriz CETAM: 60h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Modelar entidades de jogo com encapsulamento, interfaces e preferência por composição sobre herança profunda',
      'Aplicar padrões de projeto recorrentes em jogos como State, Observer e Factory',
      'Escrever código modular, reutilizável e desacoplado entre lógica de domínio e renderização',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-2/08-programacao-orientada-objetos',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-09',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 9,
    code: 'JD-202',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Estruturas de Dados Aplicadas',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Pilhas (undo/pilha de telas), filas (eventos/turnos), listas ligadas, tabelas hash (inventários e lookup O(1)), árvores e grafos (mapas de navegação e busca de caminhos) com análise de complexidade Big-O. Referência oficial na matriz CETAM: 40h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Selecionar estruturas de dados adequadas (pilhas, filas, mapas hash, grafos) para sistemas de jogo',
      'Modelar inventários, sistemas de diálogo e navegação espacial com grafos e árvores',
      'Avaliar custo computacional (tempo e memória) para preservar frame rate estável (60 FPS)',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-2/09-estruturas-dados-aplicadas',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-10',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 10,
    code: 'JD-203',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Programação para Web (HTML5, CSS, JavaScript)',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Desenvolvimento de jogos e interfaces interativas no navegador com HTML5 Canvas 2D, requestAnimationFrame, estilização responsiva em CSS3, eventos DOM, Web Audio API e consumo assíncrono de APIs em JavaScript. Referência oficial na matriz CETAM: 60h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Construir jogos 2D responsivos no navegador utilizando HTML5 Canvas e requestAnimationFrame',
      'Criar menus, HUDs e telas responsivas com HTML5 semântico e CSS3 moderno (Flexbox/Grid)',
      'Integrar áudio, armazenamento local e requisições Fetch/JSON para placares online',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-2/10-programacao-web-html5-css-js',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-11',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 11,
    code: 'JD-204',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Banco de Dados para Jogos Digitais',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Modelagem relacional e serialização JSON para persistência de progresso (save games), perfis de jogadores, inventários, rankings (leaderboards), telemetria de partidas, transações ACID e conformidade com a LGPD. Referência oficial na matriz CETAM: 40h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Modelar tabelas relacionais normalizadas para contas, progresso, inventários e rankings',
      'Escrever consultas SQL seguras com parâmetros preparados e transações atômicas para economia de jogo',
      'Aplicar boas práticas de privacidade (LGPD) e integridade contra manipulação de placares',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-2/11-banco-dados-jogos-digitais',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-12',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 12,
    code: 'JD-205',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Design de Interfaces e Usabilidade',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Princípios de UI/UX e heurísticas de usabilidade aplicadas a jogos, interfaces diegéticas vs. não diegéticas, projeto de HUD claro, feedback sensorial (game feel/juice), acessibilidade visual/motora e navegação multi-resolução. Referência oficial na matriz CETAM: 60h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Projetar HUDs, menus e fluxos de onboarding intuitivos com baixa carga cognitiva',
      'Incorporar recursos de acessibilidade em jogos (legendas, alto contraste, remapeamento de controles)',
      'Avaliar usabilidade com testes de observação de jogadores e ajustes iterativos de feedback',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-2/12-design-interfaces-usabilidade',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-13',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 13,
    code: 'JD-206',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Testes e Otimização de Jogos Digitais',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Qualidade de software para jogos (Game QA), planos de teste funcional e de regressão, testes unitários de regras de negócio, profiling de CPU/GPU/memória, draw calls, Object Pooling e prevenção de memory leaks. Referência oficial na matriz CETAM: 40h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Estruturar planos de QA, reporte reproduzível de bugs e testes automatizados para mecânicas críticas',
      'Identificar gargalos de frame time, garbage collection e draw calls com ferramentas de profiling',
      'Aplicar técnicas de otimização como Object Pooling, atlas de texturas e particionamento espacial',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-2/13-testes-otimizacao-jogos',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-14',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 14,
    code: 'JD-207',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Prática Profissional Supervisionada II',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Projeto integrador do Módulo II: construção de jogo web/modular orientado a objetos com estruturas de dados eficientes, HUD acessível, persistência de placar/save em banco de dados e relatório de QA e profiling. Referência oficial na matriz CETAM: 60h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Desenvolver um jogo completo orientado a objetos com persistência de dados e interface acessível',
      'Executar ciclo formal de testes, medição de desempenho (FPS/memória) e correção de defeitos',
      'Apresentar relatório técnico documentando arquitetura, modelo de dados e métricas de otimização',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-2/14-pratica-supervisionada-2',
    totalLessons: 1,
  },

  // =========================================================================
  // MÓDULO III (5 componentes x 10h = 50h CAMPUS IA | 340h ref. oficial CETAM)
  // =========================================================================
  {
    id: 'jd-disc-15',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 15,
    code: 'JD-301',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Desenvolvimento de Jogos 2D com Unity',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Arquitetura de cenas, GameObjects e componentes em Unity, scripting em C# (MonoBehaviour, eventos, ScriptableObjects), Física 2D (Rigidbody2D, Colliders, Raycast2D), Tilemaps, Animator 2D e UI Toolkit/Canvas. Referência oficial na matriz CETAM: 80h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Estruturar cenas, prefabs e scripts C# seguindo o ciclo de vida do Unity (Awake, Start, Update, FixedUpdate)',
      'Implementar movimentação, física 2D, tilemaps e máquinas de animação (Animator) para personagens 2D',
      'Organizar dados de itens e fases com ScriptableObjects mantendo código desacoplado',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-3/15-desenvolvimento-jogos-2d-unity',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-16',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 16,
    code: 'JD-302',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Desenvolvimento de Jogos 3D e Realidade Virtual',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Espaço tridimensional, quatérnions e transformações 3D, malhas, materiais PBR, iluminação e shaders, câmeras e Física 3D, além de fundamentos de Realidade Virtual (XR Interaction Toolkit, conforto de locomoção e 90 FPS). Referência oficial na matriz CETAM: 80h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Manipular coordenadas 3D, quatérnions, colisões 3D e câmeras em terceira/primeira pessoa',
      'Configurar materiais PBR, iluminação otimizada (baked/realtime) e pós-processamento básico',
      'Aplicar diretrizes de interação XR/VR e prevenção de motion sickness mantendo latência baixa',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-3/16-desenvolvimento-jogos-3d-rv',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-17',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 17,
    code: 'JD-303',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Programação para Dispositivos Móveis (Android/iOS)',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Particularidades do desenvolvimento mobile para jogos: entrada por toque e gestos, adaptação a múltiplos aspect ratios e notch, gerenciamento térmico e de bateria, otimização de build (APK/AAB/IPA) e diretrizes de publicação. Referência oficial na matriz CETAM: 80h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Projetar controles touch responsivos, joysticks virtuais e interfaces adaptáveis a diferentes telas',
      'Otimizar texturas, memória e consumo energético para dispositivos Android e iOS',
      'Preparar builds assinados, permissões mínimas e conformidade para publicação em lojas móveis',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-3/17-programacao-dispositivos-moveis',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-18',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 18,
    code: 'JD-304',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Inteligência Artificial Aplicada a Jogos',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Máquinas de Estados Finitos (FSM) e Behavior Trees para NPCs, comportamentos de direcionamento (Steering Behaviors), navegação em grafos/NavMesh com algoritmo A* (A-Star), percepção sensorial e geração procedural básica. Referência oficial na matriz CETAM: 40h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Implementar agentes autônomos com Máquinas de Estados Finitos (FSM) e Behavior Trees',
      'Aplicar algoritmos de pathfinding (A* / NavMesh) e Steering Behaviors (seek, flee, patrol)',
      'Ajustar dificuldade adaptativa e comportamentos de NPCs equilibrando desafio e previsibilidade',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-3/18-inteligencia-artificial-jogos',
    totalLessons: 1,
  },
  {
    id: 'jd-disc-19',
    courseId: JOGOS_DIGITAIS_COURSE_ID,
    order: 19,
    code: 'JD-305',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Prática Profissional Supervisionada III',
    hours: JOGOS_DIGITAIS_DISCIPLINE_HOURS,
    summary:
      'Projeto Técnico Integrador Final de Programação de Jogos Digitais: desenvolvimento e empacotamento de um jogo completo (2D/3D/Mobile/XR) com agentes de IA, HUD acessível, persistência, plano de QA e defesa técnica documentada. Referência oficial na matriz CETAM: 60h (padronizada em 10h no pré-curso CAMPUS IA).',
    competencies: [
      'Consolidar arquitetura completa de jogo digital com IA de NPCs, interface acessível e persistência',
      'Executar validação final de desempenho, empacotamento multiplataforma e checklist de lançamento',
      'Elaborar documentação técnica final, GDD atualizado e apresentação do projeto integrador',
    ],
    localMaterialPath: '/cursos/jogos-digitais/modulo-3/19-pratica-supervisionada-3',
    totalLessons: 1,
  },
];
