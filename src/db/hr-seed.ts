import { Course, Module, Discipline } from '../types/index.ts';

export const HR_COURSE_ID = 'curso-recursos-humanos';
export const HR_DISCIPLINE_HOURS = 10;

export const HR_COURSE: Course = {
  id: HR_COURSE_ID,
  slug: 'recursos-humanos',
  title: 'CURSO TÉCNICO DE NÍVEL MÉDIO EM RECURSOS HUMANOS — PRÉ-CURSO CAMPUS IA',
  shortTitle: 'Técnico em Recursos Humanos',
  badge: 'RH',
  description:
    'Pré-curso preparatório estruturado conforme a matriz curricular CETAM (Módulos I, II e III), com 16 componentes curriculares de 10 horas cada, totalizando 160 horas.',
  accentColor: 'amber',
  officialMatrixReference:
    'Matriz Curricular CETAM — Curso Técnico de Nível Médio em Recursos Humanos (referência documental com qualificações intermediárias após os Módulos I e II e formação completa após o Módulo III; carga horária do pré-curso padronizada em 10h por componente curricular, sem emissão de certificação oficial CETAM pela plataforma).',
  disciplineHours: HR_DISCIPLINE_HOURS,
  isActive: true,
  order: 3,
};

export const HR_MODULES: Module[] = [
  {
    id: 1,
    courseId: HR_COURSE_ID,
    code: 'MOD-I-RH',
    title: 'Módulo I',
    subtitle: 'Fundamentos administrativos, comunicação, diversidade, legislação trabalhista, DP e informática em RH',
    total_hours: 60, // Calculado dinamicamente: 6 componentes x 10h
    description:
      '6 componentes curriculares (60h no pré-curso). Referência documental na matriz CETAM: qualificação intermediária após o Módulo I, mantendo na CAMPUS IA as regras independentes de aprovação e certificação do pré-curso.',
    order: 1,
    isSingleStage: false,
  },
  {
    id: 2,
    courseId: HR_COURSE_ID,
    code: 'MOD-II-RH',
    title: 'Módulo II',
    subtitle: 'Saúde ocupacional, recrutamento e seleção, desenvolvimento de pessoas, metodologia e prática I',
    total_hours: 50, // Calculado dinamicamente: 5 componentes x 10h
    description:
      '5 componentes curriculares (50h no pré-curso). Referência documental na matriz CETAM: qualificação intermediária após o Módulo II, mantendo na CAMPUS IA as regras independentes de aprovação e certificação do pré-curso.',
    order: 2,
    isSingleStage: false,
  },
  {
    id: 3,
    courseId: HR_COURSE_ID,
    code: 'MOD-III-RH',
    title: 'Módulo III',
    subtitle: 'Apoio contábil-financeiro, transformação digital, People Analytics, design thinking e prática II',
    total_hours: 50, // Calculado dinamicamente: 5 componentes x 10h
    description:
      '5 componentes curriculares (50h no pré-curso). Referência documental na matriz CETAM: formação técnica completa após o Módulo III, mantendo na CAMPUS IA a certificação preparatória própria de 160h após conclusão integral.',
    order: 3,
    isSingleStage: false,
  },
];

export const HR_DISCIPLINES: Discipline[] = [
  // =====================================================================
  // MÓDULO I (6 componentes curriculares x 10h = 60 horas)
  // =====================================================================
  {
    id: 'rh-disc-01',
    courseId: HR_COURSE_ID,
    order: 1,
    code: 'RH-101',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Fundamentos da Administração e Recursos Humanos',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Teorias administrativas clássicas e contemporâneas, planejamento estratégico, estrutura organizacional, papel estratégico da Gestão de Pessoas e subsistemas de Recursos Humanos.',
    competencies: [
      'Relacionar funções administrativas (planejar, organizar, dirigir e controlar) à rotina de RH',
      'Identificar os principais subsistemas de Recursos Humanos e suas interdependências organizacionais',
      'Compreender a evolução do departamento de pessoal tradicional para a gestão estratégica de pessoas',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-1/01-fundamentos-adm-rh',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-02',
    courseId: HR_COURSE_ID,
    order: 2,
    code: 'RH-102',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Comunicação e Gestão de Conflitos',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Comunicação organizacional interna e endomarketing, comunicação não violenta (CNV), escuta ativa, feedback construtivo, mediação, negociação e resolução ética de conflitos no trabalho.',
    competencies: [
      'Aplicar técnicas de comunicação assertiva, escuta ativa e feedback estruturado em equipes',
      'Diagnosticar causas de conflitos interpessoais e propor estratégias de mediação e consenso',
      'Elaborar comunicados internos claros e alinhados à cultura e objetivos da organização',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-1/02-comunicacao-conflitos',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-03',
    courseId: HR_COURSE_ID,
    order: 3,
    code: 'RH-103',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Diversidade, Equidade e Cultura Organizacional',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Elementos da cultura e clima organizacional, políticas de Diversidade, Equidade e Inclusão (DE&I), acessibilidade no trabalho, combate a vieses inconscientes e prevenção ao assédio moral e sexual.',
    competencies: [
      'Analisar traços da cultura organizacional e instrumentos de pesquisa de clima interno',
      'Apoiar programas de diversidade, inclusão de pessoas com deficiência (PcD) e equidade de oportunidades',
      'Reconhecer condutas preventivas contra discriminação e assédio no ambiente laboral',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-1/03-diversidade-equidade-cultura',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-04',
    courseId: HR_COURSE_ID,
    order: 4,
    code: 'RH-104',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Legislação Trabalhista e Relações Sindicais',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Consolidação das Leis do Trabalho (CLT), contrato individual de trabalho, jornada, banco de horas, férias, 13º salário, modalidades de rescisão, LGPD trabalhista e convenções/acordos coletivos sindicais.',
    competencies: [
      'Interpretar dispositivos essenciais da CLT referentes a jornada, remuneração, férias e rescisões',
      'Distinguir convenções coletivas, acordos coletivos e negociação sindical',
      'Aplicar cuidados de conformidade legal e proteção de dados pessoais (LGPD) em prontuários funcionais',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-1/04-legislacao-trabalhista',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-05',
    courseId: HR_COURSE_ID,
    order: 5,
    code: 'RH-105',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Processos Administrativos e Departamento Pessoal',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Rotinas operacionais de admissão e demissão, registro funcional, controle de ponto, folha de pagamento básica (proventos, descontos de INSS/IRRF/FGTS), eSocial e administração de benefícios.',
    competencies: [
      'Organizar fluxos documentais de admissão, registro digital e desligamento de colaboradores',
      'Conferir apontamentos de frequência, horas extras, adicionais e benefícios corporativos',
      'Compreender obrigações acessórias e eventos periódicos de folha no eSocial',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-1/05-departamento-pessoal',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-06',
    courseId: HR_COURSE_ID,
    order: 6,
    code: 'RH-106',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Informática Aplicada aos Recursos Humanos',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Planilhas eletrônicas para rotinas de RH (fórmulas condicionais, PROCV/PROCX, tabelas dinâmicas), edição profissional de documentos, formulários digitais e uso de sistemas integrados de gestão de pessoas (HRIS).',
    competencies: [
      'Estruturar planilhas automatizadas para controle de férias, absenteísmo e folha de benefícios',
      'Criar documentos padronizados, formulários de avaliação e apresentações gerenciais de RH',
      'Operar fluxos básicos em sistemas informatizados de gestão de pessoas com segurança da informação',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-1/06-informatica-rh',
    totalLessons: 1,
  },

  // =====================================================================
  // MÓDULO II (5 componentes curriculares x 10h = 50 horas)
  // =====================================================================
  {
    id: 'rh-disc-07',
    courseId: HR_COURSE_ID,
    order: 7,
    code: 'RH-201',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Saúde, Segurança e Bem-Estar no Trabalho',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Normas Regulamentadoras (NRs), PGR e PCMSO, exames ocupacionais (ASO), CIPA, prevenção de acidentes e doenças ocupacionais (CAT), ergonomia e programas de qualidade de vida e saúde mental no trabalho.',
    competencies: [
      'Controlar prazos e fluxos de exames ocupacionais (admissionais, periódicos e demissionais) junto ao SESMT',
      'Apoiar ações da CIPA, prevenção de riscos psicossociais e programas de bem-estar laboral',
      'Compreender procedimentos de registro de acidentes de trabalho (CAT) e afastamentos previdenciários',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-2/07-saude-seguranca-trabalho',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-08',
    courseId: HR_COURSE_ID,
    order: 8,
    code: 'RH-202',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Recrutamento e Seleção',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Levantamento de perfil e descrição de cargos, recrutamento interno, externo e digital, triagem curricular ética, entrevistas por competências, dinâmicas de grupo, testes situacionais e onboarding estruturado.',
    competencies: [
      'Elaborar descrições de vagas e definir critérios objetivos alinhados às competências do cargo',
      'Conduzir triagem estruturada e roteiros de entrevista comportamental por competências',
      'Planejar processos de integração (onboarding) e acompanhamento do período de experiência',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-2/08-recrutamento-selecao',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-09',
    courseId: HR_COURSE_ID,
    order: 9,
    code: 'RH-203',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Gestão de Talentos e Desenvolvimento de Pessoas',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Levantamento de Necessidades de Treinamento (LNT), trilhas de aprendizagem (T&D), avaliação de desempenho (90°, 180°, 360° e matriz Nine Box), Plano de Desenvolvimento Individual (PDI), planos de carreira e retenção.',
    competencies: [
      'Realizar Levantamento de Necessidades de Treinamento e estruturar ações de capacitação',
      'Apoiar ciclos de avaliação de desempenho, calibração e construção de PDIs',
      'Aplicar estratégias de engajamento, sucessão e retenção de talentos nas equipes',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-2/09-gestao-talentos',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-10',
    courseId: HR_COURSE_ID,
    order: 10,
    code: 'RH-204',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Metodologia para Elaboração de Produções Técnicas',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Normas técnicas ABNT aplicadas à produção documental e relatórios de RH, diagnóstico organizacional, levantamento de fontes confiáveis, estruturação metodológica de projetos de intervenção e apresentação executiva.',
    competencies: [
      'Planejar e redigir relatórios técnicos e projetos de melhoria em Gestão de Pessoas segundo normas ABNT',
      'Coletar e organizar evidências qualitativas e quantitativas para diagnósticos de RH',
      'Apresentar propostas técnicas com clareza argumentativa e ética profissional',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-2/10-metodologia-producoes-tecnicas',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-11',
    courseId: HR_COURSE_ID,
    order: 11,
    code: 'RH-205',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Prática Profissional Supervisionada I',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Projeto prático integrador dos Módulos I e II: simulação completa de processo de recrutamento e seleção por competências, rotina de admissão/DP, onboarding e plano inicial de saúde e desenvolvimento.',
    competencies: [
      'Integrar subsistemas de R&S, Departamento Pessoal e T&D em um estudo de caso organizacional realístico',
      'Produzir documentação técnica completa de processo seletivo, checklist admissional e plano de integração',
      'Avaliar conformidade trabalhista, inclusão e segurança ocupacional em cenários simulados',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-2/11-pratica-supervisionada-1',
    totalLessons: 1,
  },

  // =====================================================================
  // MÓDULO III (5 componentes curriculares x 10h = 50 horas)
  // =====================================================================
  {
    id: 'rh-disc-12',
    courseId: HR_COURSE_ID,
    order: 12,
    code: 'RH-301',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'RH no Apoio Contábil e Financeiro',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Orçamento de pessoal (headcount), encargos sociais e provisões trabalhistas (13º salário, férias e encargos), centros de custo, leitura de demonstrativos básicos e impacto financeiro das decisões de RH.',
    competencies: [
      'Calcular custos totais de contratação, encargos trabalhistas e provisões mensais de folha',
      'Apoiar a elaboração e o acompanhamento do orçamento anual de pessoal e benefícios',
      'Relacionar indicadores de rotatividade e absenteísmo ao impacto financeiro da organização',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-3/12-rh-apoio-contabil-financeiro',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-13',
    courseId: HR_COURSE_ID,
    order: 13,
    code: 'RH-302',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Transformação Digital e Indústria 4.0 na Gestão de Pessoas',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'RH 4.0, digitalização de processos de pessoas, automação de rotinas operacionais, plataformas ATS e LMS, trabalho híbrido/remoto, IA ética no RH e requalificação contínua (upskilling e reskilling).',
    competencies: [
      'Avaliar ferramentas digitais (ATS, ponto digital, plataformas de T&D e assinatura eletrônica) para RH',
      'Aplicar diretrizes éticas e de transparência ao uso de automação e inteligência artificial em seleção',
      'Apoiar programas de gestão da mudança e desenvolvimento de competências digitais',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-3/13-transformacao-digital-rh-4-0',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-14',
    courseId: HR_COURSE_ID,
    order: 14,
    code: 'RH-303',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Inteligência Analítica e Indicadores de RH',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'People Analytics e tomada de decisão orientada a dados: cálculo e interpretação de KPIs de RH (turnover, absenteísmo, eNPS, tempo médio de contratação, ROI de treinamento) e painéis gerenciais.',
    competencies: [
      'Calcular e interpretar indicadores-chave de desempenho em Gestão de Pessoas (turnover, absenteísmo, eNPS)',
      'Estruturar painéis visuais de acompanhamento estratégico com proteção e anonimização de dados',
      'Formular recomendações gerenciais fundamentadas em evidências quantitativas de RH',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-3/14-indicadores-people-analytics',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-15',
    courseId: HR_COURSE_ID,
    order: 15,
    code: 'RH-304',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Design Thinking e Prototipagem de Soluções em RH',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Abordagem centrada no colaborador (Employee Experience - EX): etapas do Design Thinking (empatia, definição, ideação, prototipagem e teste), mapeamento da jornada do colaborador e inovação em serviços de RH.',
    competencies: [
      'Mapear a jornada do colaborador identificando pontos de atrito e oportunidades de melhoria',
      'Aplicar ferramentas de Design Thinking para cocriar soluções em onboarding, clima e comunicação interna',
      'Construir e validar protótipos rápidos de processos e serviços internos de Recursos Humanos',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-3/15-design-thinking-rh',
    totalLessons: 1,
  },
  {
    id: 'rh-disc-16',
    courseId: HR_COURSE_ID,
    order: 16,
    code: 'RH-305',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Prática Profissional Supervisionada II',
    hours: HR_DISCIPLINE_HOURS,
    summary:
      'Projeto integrador final do pré-curso de Recursos Humanos: diagnóstico estratégico com People Analytics, projeção orçamentária de pessoal, prototipagem de solução em Employee Experience e plano de implementação.',
    competencies: [
      'Consolidar análise de indicadores de RH, impacto financeiro e transformação digital em um projeto aplicado',
      'Propor e prototipar solução estruturada de Gestão de Pessoas com foco em viabilidade e conformidade legal',
      'Apresentar relatório técnico conclusivo integrando as competências dos Módulos I, II e III',
    ],
    localMaterialPath: '/cursos/recursos-humanos/modulo-3/16-pratica-supervisionada-2',
    totalLessons: 1,
  },
];
