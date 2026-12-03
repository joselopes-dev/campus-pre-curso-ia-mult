import { Course, Module, Discipline } from '../types/index.ts';

export const TOURISM_COURSE_ID = 'curso-turismo';
export const TOURISM_DISCIPLINE_HOURS = 10;

export const TOURISM_COURSE: Course = {
  id: TOURISM_COURSE_ID,
  slug: 'turismo',
  title: 'CURSO TÉCNICO DE NÍVEL MÉDIO EM TURISMO — PRÉ-CURSO CAMPUS IA',
  shortTitle: 'Técnico em Turismo',
  badge: 'TUR',
  description:
    'Pré-curso preparatório estruturado conforme a matriz curricular CETAM (Módulos I, II e III), com 15 componentes curriculares de 10 horas cada, totalizando 150 horas.',
  accentColor: 'sky',
  officialMatrixReference:
    'Matriz Curricular CETAM — Curso Técnico de Nível Médio em Turismo (referência documental com Saída Intermediária: Agente de Informações Turísticas após o Módulo I, Saída Intermediária: Monitor de Turismo após o Módulo II e formação técnica completa após o Módulo III; carga horária do pré-curso padronizada em 10h por componente curricular, sem emissão de certificação oficial CETAM pela plataforma).',
  disciplineHours: TOURISM_DISCIPLINE_HOURS,
  isActive: true,
  order: 4,
};

export const TOURISM_MODULES: Module[] = [
  {
    id: 1,
    courseId: TOURISM_COURSE_ID,
    code: 'MOD-I-TUR',
    title: 'Módulo I',
    subtitle: 'Fundamentos do turismo, atendimento ao turista, geografia da Amazônia, inglês, patrimônio e sustentabilidade',
    total_hours: 60, // Calculado dinamicamente: 6 componentes x 10h
    description:
      '6 componentes curriculares (60h no pré-curso). Referência documental na matriz CETAM: Saída Intermediária: Agente de Informações Turísticas, após o Módulo I, mantendo na CAMPUS IA as regras independentes de aprovação e certificação do pré-curso.',
    order: 1,
    isSingleStage: false,
  },
  {
    id: 2,
    courseId: TOURISM_COURSE_ID,
    code: 'MOD-II-TUR',
    title: 'Módulo II',
    subtitle: 'Transporte e meios de hospedagens, roteiros turísticos, espanhol, metodologia técnica e prática I',
    total_hours: 50, // Calculado dinamicamente: 5 componentes x 10h
    description:
      '5 componentes curriculares (50h no pré-curso). Referência documental na matriz CETAM: Saída Intermediária: Monitor de Turismo, após o Módulo II, mantendo na CAMPUS IA as regras independentes de aprovação e certificação do pré-curso.',
    order: 2,
    isSingleStage: false,
  },
  {
    id: 3,
    courseId: TOURISM_COURSE_ID,
    code: 'MOD-III-TUR',
    title: 'Módulo III',
    subtitle: 'Libras aplicadas ao turismo, teoria e prática em guiamento, gestão e marketing turístico e prática II',
    total_hours: 40, // Calculado dinamicamente: 4 componentes x 10h
    description:
      '4 componentes curriculares (40h no pré-curso). Referência documental na matriz CETAM: Formação técnica completa após o Módulo III, mantendo na CAMPUS IA a certificação preparatória própria de 150h após conclusão integral.',
    order: 3,
    isSingleStage: false,
  },
];

export const TOURISM_DISCIPLINES: Discipline[] = [
  // =====================================================================
  // MÓDULO I (6 componentes curriculares x 10h = 60 horas)
  // =====================================================================
  {
    id: 'tur-disc-01',
    courseId: TOURISM_COURSE_ID,
    order: 1,
    code: 'TUR-101',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Fundamentos do Turismo',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Conceitos e evolução histórica do turismo, sistema turístico (SISTUR), cadeia produtiva, segmentos turísticos, políticas públicas, CADASTUR e papel do técnico em turismo.',
    competencies: [
      'Compreender o sistema turístico, seus atores e impactos socioeconômicos e culturais',
      'Identificar os principais segmentos de mercado e tipologias da demanda turística',
      'Reconhecer marcos regulatórios, políticas nacionais de turismo e atuação profissional ética',
    ],
    localMaterialPath: '/cursos/turismo/modulo-1/01-fundamentos-turismo',
    totalLessons: 1,
  },
  {
    id: 'tur-disc-02',
    courseId: TOURISM_COURSE_ID,
    order: 2,
    code: 'TUR-102',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Relações Interpessoais e Atendimento ao Turista',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Hospitalidade e acolhimento, comunicação assertiva e intercultural, postura profissional, protocolo de informações turísticas, gestão de demandas e tratamento de reclamações.',
    competencies: [
      'Praticar atendimento humanizado, empático e acolhedor em postos de informação e serviços turísticos',
      'Adaptar a comunicação às diferenças culturais e necessidades de acessibilidade do visitante',
      'Conduzir situações críticas e feedbacks de turistas com profissionalismo e agilidade',
    ],
    localMaterialPath: '/cursos/turismo/modulo-1/02-relacoes-atendimento-turista',
    totalLessons: 1,
  },
  {
    id: 'tur-disc-03',
    courseId: TOURISM_COURSE_ID,
    order: 3,
    code: 'TUR-103',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Geografia da Amazônia Aplicada ao Turismo',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Bioma amazônico, bacias hidrográficas, regimes de cheia e vazante, unidades de conservação, polos ecoturísticos regionais, logística fluvial/aérea e ordenamento territorial turístico.',
    competencies: [
      'Interpretar características fisiográficas, climáticas e hidrológicas da Amazônia relevantes à operação turística',
      'Mapear polos, atrativos naturais e rotas logísticas regionais respeitando a sazonalidade',
      'Relacionar potencialidades geográficas amazônicas com segurança e planejamento de visitantes',
    ],
    localMaterialPath: '/cursos/turismo/modulo-1/03-geografia-amazonia-turismo',
    totalLessons: 1,
  },
  {
    id: 'tur-disc-04',
    courseId: TOURISM_COURSE_ID,
    order: 4,
    code: 'TUR-104',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Noções de Inglês Aplicado ao Turismo',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Vocabulário essencial e estruturas funcionais em língua inglesa para recepção, check-in/check-out, orientações geográficas, reservas, alimentação, emergências e interpretação turística básica.',
    competencies: [
      'Realizar saudações, acolhimento e fornecimento de informações turísticas básicas em inglês',
      'Empregar termos técnicos de hospedagem, transporte, roteiros e gastronomia em atendimento',
      'Compreender solicitações frequentes e orientar visitantes estrangeiros com clareza',
    ],
    localMaterialPath: '/cursos/turismo/modulo-1/04-ingles-aplicado-turismo',
    totalLessons: 1,
  },
  {
    id: 'tur-disc-05',
    courseId: TOURISM_COURSE_ID,
    order: 5,
    code: 'TUR-105',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Patrimônio Cultural e Histórico',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Patrimônio material e imaterial, bens tombados (IPHAN), história e memória regional, manifestações folclóricas e indígenas, museologia básica e valorização da identidade local no turismo.',
    competencies: [
      'Distinguir patrimônio cultural material, imaterial e natural em contextos turísticos',
      'Pesquisar e contextualizar marcos históricos e expressões culturais regionais com rigor documental',
      'Promover o respeito às comunidades tradicionais e à preservação de bens culturais',
    ],
    localMaterialPath: '/cursos/turismo/modulo-1/05-patrimonio-cultural-historico',
    totalLessons: 1,
  },
  {
    id: 'tur-disc-06',
    courseId: TOURISM_COURSE_ID,
    order: 6,
    code: 'TUR-106',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Turismo Sustentável e Mediação Cultural',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Princípios do desenvolvimento sustentável no turismo (ODS), turismo de base comunitária (TBC), capacidade de carga, educação ambiental, mínimo impacto e técnicas de interpretação/mediação cultural.',
    competencies: [
      'Aplicar critérios de sustentabilidade ambiental, sociocultural e econômica em atividades turísticas',
      'Mediar o encontro entre visitantes e comunidades locais valorizando saberes e protagonismo comunitário',
      'Orientar turistas quanto às normas de conservação e práticas de mínimo impacto',
    ],
    localMaterialPath: '/cursos/turismo/modulo-1/06-turismo-sustentavel-mediacao',
    totalLessons: 1,
  },

  // =====================================================================
  // MÓDULO II (5 componentes curriculares x 10h = 50 horas)
  // =====================================================================
  {
    id: 'tur-disc-07',
    courseId: TOURISM_COURSE_ID,
    order: 7,
    code: 'TUR-201',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Transporte e Meios de Hospedagens',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Modais de transporte turístico (aéreo, rodoviário, aquaviário e ferroviário), transfer e fretamento, tipologia e classificação dos meios de hospedagem (SBClass), reservas, governança e A&B.',
    competencies: [
      'Classificar modais de transporte turístico e avaliar adequação logística, conforto e segurança',
      'Compreender a estrutura operacional dos meios de hospedagem: reservas, recepção, governança e A&B',
      'Integrar serviços de transporte e hospedagem na operação de viagens e eventos',
    ],
    localMaterialPath: '/cursos/turismo/modulo-2/07-transporte-meios-hospedagens',
    totalLessons: 1,
  },
  {
    id: 'tur-disc-08',
    courseId: TOURISM_COURSE_ID,
    order: 8,
    code: 'TUR-202',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Elaboração de Roteiros Turísticos',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Inventário turístico, hierarquização de atrativos, definição de público-alvo, cálculo de tempos, distâncias e custos, precificação, análise de riscos e montagem de roteiros e pacotes turísticos.',
    competencies: [
      'Levantar atrativos, equipamentos e infraestrutura de apoio por meio de inventário turístico',
      'Estruturar cronogramas, logística operacional e planilhas de custos para roteiros turísticos',
      'Descrever itinerários claros, atrativos e seguros para diferentes perfis de viajantes',
    ],
    localMaterialPath: '/cursos/turismo/modulo-2/08-elaboracao-roteiros-turisticos',
    totalLessons: 1,
  },
  {
    id: 'tur-disc-09',
    courseId: TOURISM_COURSE_ID,
    order: 9,
    code: 'TUR-203',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Noções de Espanhol Aplicado ao Turismo',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Expressões comunicativas em língua espanhola voltadas ao atendimento turístico, orientações de deslocamento, hospedagem, gastronomia, roteiros culturais e resolução de imprevistos com visitantes hispanofalantes.',
    competencies: [
      'Comunicar informações essenciais de acolhimento, horários e serviços em espanhol',
      'Evitar falsos cognatos frequentes e empregar vocabulário específico de turismo e hotelaria',
      'Conduzir orientações básicas de embarque, hospedagem e atrativos a turistas hispanofalantes',
    ],
    localMaterialPath: '/cursos/turismo/modulo-2/09-espanhol-aplicado-turismo',
    totalLessons: 1,
  },
  {
    id: 'tur-disc-10',
    courseId: TOURISM_COURSE_ID,
    order: 10,
    code: 'TUR-204',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Metodologia para Elaboração de Produções Técnicas',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Métodos de pesquisa aplicada ao turismo, normas ABNT, estruturação de relatórios técnicos de inventário e diagnóstico turístico, projetos de intervenção e apresentação oral com evidências.',
    competencies: [
      'Aplicar normas técnicas (ABNT) na redação de diagnósticos, inventários e relatórios de turismo',
      'Formular objetivos, metodologia e análise de resultados em projetos técnicos do setor',
      'Comunicar propostas e produções técnicas com clareza visual e rigor documental',
    ],
    localMaterialPath: '/cursos/turismo/modulo-2/10-metodologia-producoes-tecnicas',
    totalLessons: 1,
  },
  {
    id: 'tur-disc-11',
    courseId: TOURISM_COURSE_ID,
    order: 11,
    code: 'TUR-205',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Prática Profissional Supervisionada I',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Integração prática dos conhecimentos dos Módulos I e II: atendimento ao turista em cenários simulados ou reais, apoio a informações turísticas, inventário de atrativos e construção assistida de roteiro regional.',
    competencies: [
      'Executar atendimento e orientação ao visitante aplicando postura ética e conhecimentos regionais',
      'Colaborar na organização logística de transporte, hospedagem e programação de atividades',
      'Registrar atividades e evidências em relatório técnico supervisionado',
    ],
    localMaterialPath: '/cursos/turismo/modulo-2/11-pratica-supervisionada-1',
    totalLessons: 1,
  },

  // =====================================================================
  // MÓDULO III (4 componentes curriculares x 10h = 40 horas)
  // =====================================================================
  {
    id: 'tur-disc-12',
    courseId: TOURISM_COURSE_ID,
    order: 12,
    code: 'TUR-301',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Noções de Libras Aplicadas ao Turismo',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Fundamentos da Língua Brasileira de Sinais (Libras), cultura surda, datilologia, vocabulário funcional para recepção, transporte, hospedagem, atrativos e acessibilidade comunicacional no turismo inclusivo.',
    competencies: [
      'Compreender princípios da acessibilidade comunicacional e respeito à cultura surda no turismo',
      'Utilizar cumprimentos, datilologia e sinais básicos de orientação em serviços turísticos',
      'Adequar materiais informativos e estratégias visuais para atendimento inclusivo a turistas surdos',
    ],
    localMaterialPath: '/cursos/turismo/modulo-3/12-libras-aplicadas-turismo',
    totalLessons: 1,
  },
  {
    id: 'tur-disc-13',
    courseId: TOURISM_COURSE_ID,
    order: 13,
    code: 'TUR-302',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Teoria e Prática em Guiamento',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Legislação e atribuições da condução e acompanhamento de grupos (Lei nº 8.623/1993), postura de liderança, oratória, interpretação ambiental e cultural, gestão de grupos e segurança/primeiros cuidados em campo.',
    competencies: [
      'Aplicar técnicas de condução de grupos, posicionamento, controle de fluxo e interpretação de atrativos',
      'Diferenciar atribuições legais e responsabilidades operacionais na condução de visitantes',
      'Gerenciar imprevistos, horários e protocolos básicos de segurança em passeios e excursões',
    ],
    localMaterialPath: '/cursos/turismo/modulo-3/13-teoria-pratica-guiamento',
    totalLessons: 1,
  },
  {
    id: 'tur-disc-14',
    courseId: TOURISM_COURSE_ID,
    order: 14,
    code: 'TUR-303',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Gestão e Marketing de Serviços Turísticos',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Planejamento e gestão de empreendimentos turísticos, mix de marketing para serviços, posicionamento de destinos, marketing digital e distribuição online (OTAs), qualidade percebida, pós-venda e LGPD.',
    competencies: [
      'Analisar o composto de marketing aplicado à intangibilidade e sazonalidade dos serviços turísticos',
      'Estruturar estratégias digitais de divulgação, relacionamento e fidelização de viajantes',
      'Avaliar indicadores de satisfação (NPS), custos e qualidade na prestação de serviços turísticos',
    ],
    localMaterialPath: '/cursos/turismo/modulo-3/14-gestao-marketing-turistico',
    totalLessons: 1,
  },
  {
    id: 'tur-disc-15',
    courseId: TOURISM_COURSE_ID,
    order: 15,
    code: 'TUR-304',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Prática Profissional Supervisionada II',
    hours: TOURISM_DISCIPLINE_HOURS,
    summary:
      'Projeto integrador final no pré-curso de Turismo: concepção, planejamento completo, acessibilidade (Libras/idiomas), estratégia de marketing, plano de segurança e apresentação de solução turística aplicada.',
    competencies: [
      'Integrar planejamento de roteiros, hospedagem, transporte, guiamento e marketing em projeto completo',
      'Incorporar sustentabilidade, acessibilidade comunicacional e conformidade regulatória ao produto turístico',
      'Elaborar documentação técnica final e defender proposta aplicável ao desenvolvimento turístico regional',
    ],
    localMaterialPath: '/cursos/turismo/modulo-3/15-pratica-supervisionada-2',
    totalLessons: 1,
  },
];
