import { Course, Module, Discipline, Lesson, FinalExamQuestion } from '../types/index.ts';
import {
  CLINICAL_COURSE_ID,
  CLINICAL_COURSE,
  CLINICAL_MODULES,
  CLINICAL_DISCIPLINES,
} from './clinical-analysis-seed.ts';
import {
  HR_COURSE_ID,
  HR_COURSE,
  HR_MODULES,
  HR_DISCIPLINES,
} from './hr-seed.ts';
import {
  TOURISM_COURSE_ID,
  TOURISM_COURSE,
  TOURISM_MODULES,
  TOURISM_DISCIPLINES,
} from './tourism-seed.ts';
import {
  INFORMATICA_COURSE_ID,
  INFORMATICA_COURSE,
  INFORMATICA_MODULES,
  INFORMATICA_DISCIPLINES,
} from './informatica-seed.ts';
import {
  JOGOS_DIGITAIS_COURSE_ID,
  JOGOS_DIGITAIS_COURSE,
  JOGOS_DIGITAIS_MODULES,
  JOGOS_DIGITAIS_DISCIPLINES,
} from './jogos-digitais-seed.ts';

export const PRE_COURSE_DISCIPLINE_HOURS = 10;
export const AI_COURSE_ID = 'curso-ia';

export const AI_COURSE: Course = {
  id: AI_COURSE_ID,
  slug: 'inteligencia-artificial',
  title: 'Pré-Curso de Inteligência Artificial — CAMPUS IA',
  shortTitle: 'Inteligência Artificial',
  badge: 'IA',
  description:
    'Formação preparatória intensiva de 200 horas cobrindo fundamentos de computação, Python, Ciência de Dados, Machine Learning, Deep Learning, MLOps, LLMs e LGPD.',
  accentColor: 'indigo',
  officialMatrixReference:
    'Matriz Curricular CETAM — Pré-Curso de Inteligência Artificial (20 disciplinas de 10h cada).',
  disciplineHours: PRE_COURSE_DISCIPLINE_HOURS,
  isActive: true,
  order: 1,
};

export const MODULES: Module[] = [
  {
    id: 1,
    courseId: AI_COURSE_ID,
    code: 'MOD-I-IA',
    title: 'Módulo I — Fundamentos de Computação e Matemática para IA',
    subtitle: 'Nivelamento técnico, pensamento computacional e introdução à inteligência artificial',
    total_hours: 60,
    description: 'Bases sólidas de sistemas, programação em Python, dados e ferramentas matemáticas essenciais.',
    order: 1,
    isSingleStage: false,
  },
  {
    id: 2,
    courseId: AI_COURSE_ID,
    code: 'MOD-II-IA',
    title: 'Módulo II — Aprendizado de Máquina, Deep Learning e PLN',
    subtitle: 'Modelagem preditiva, redes neurais e processamento de linguagem natural',
    total_hours: 60,
    description: 'Aprofundamento prático em algoritmos de Machine Learning, Deep Learning, Visão e PLN.',
    order: 2,
    isSingleStage: false,
  },
  {
    id: 3,
    courseId: AI_COURSE_ID,
    code: 'MOD-III-IA',
    title: 'Módulo III — MLOps, LLMs, Governança e Aplicações Avançadas',
    subtitle: 'Engenharia de modelos, implantação em produção, segurança e projetos práticos',
    total_hours: 80,
    description: 'Ciclo de vida de IA em produção, grandes modelos de linguagem, ética, LGPD e projeto final.',
    order: 3,
    isSingleStage: false,
  },
];

export const DISCIPLINES: Discipline[] = [
  // MÓDULO I (60h - 6 disciplinas de 10h)
  {
    id: 'disc-01',
    order: 1,
    code: 'INF-101',
    moduleId: 1,
    title: 'Fundamentos de Informática, Sistemas Operacionais e Ferramentas de Programação',
    hours: 10,
    summary: 'Arquitetura básica de computadores, ecossistema Linux/CLI, Git/GitHub, ambientes virtuais e ferramentas do desenvolvedor moderno.',
    competencies: [
      'Operar sistemas operacionais Linux via linha de comando',
      'Configurar ambientes de desenvolvimento e controle de versão Git',
      'Compreender fundamentos de arquitetura de hardware para aceleração computacional',
    ],
    localMaterialPath: '/cursos/modulo-1/01-fundamentos',
    totalLessons: 1,
  },
  {
    id: 'disc-02',
    order: 2,
    code: 'LOG-102',
    moduleId: 1,
    title: 'Lógica de Programação e Algoritmos',
    hours: 10,
    summary: 'Construção de pensamento algorítmico, estruturas condicionais e de repetição, vetores, matrizes, funções e modularização.',
    competencies: [
      'Construir algoritmos estruturados para resolução de problemas reais',
      'Dominar estruturas de controle e manipulação de conjuntos de dados',
      'Calcular complexidade assintótica básica de algoritmos',
    ],
    localMaterialPath: '/cursos/modulo-1/02-logica',
    totalLessons: 1,
  },
  {
    id: 'disc-03',
    order: 3,
    code: 'PYT-103',
    moduleId: 1,
    title: 'Programação em Python',
    hours: 10,
    summary: 'Sintaxe fundamental de Python, tipos de dados avançados, manipulação de arquivos, orientação a objetos e boas práticas de código.',
    competencies: [
      'Desenvolver scripts e programas modulares em Python 3',
      'Trabalhar com Programação Orientada a Objetos e tratamento de exceções',
      'Manipular estruturas de dados eficientes (listas, dicionários, tuplas, conjuntos)',
    ],
    localMaterialPath: '/cursos/modulo-1/03-python',
    totalLessons: 1,
  },
  {
    id: 'disc-04',
    order: 4,
    code: 'BD-104',
    moduleId: 1,
    title: 'Banco de Dados e Big Data',
    hours: 10,
    summary: 'Modelagem relacional, consultas SQL avançadas em PostgreSQL, introdução a bancos NoSQL e conceitos fundamentais de Big Data.',
    competencies: [
      'Projetar esquemas relacionais normalizados no PostgreSQL',
      'Elaborar consultas analíticas complexas com joins, agregações e subqueries',
      'Compreender o ecossistema e pipelines de processamento de Big Data',
    ],
    localMaterialPath: '/cursos/modulo-1/04-banco-dados',
    totalLessons: 1,
  },
  {
    id: 'disc-05',
    order: 5,
    code: 'MAT-105',
    moduleId: 1,
    title: 'Matemática e Estatística Aplicada à IA',
    hours: 10,
    summary: 'Álgebra linear (vetores e matrizes), cálculo diferencial básico para gradiente descendente, probabilidade e inferência estatística.',
    competencies: [
      'Operar matrizes e transformações lineares para representação vetorial',
      'Aplicar derivadas e gradientes no contexto de otimização de funções',
      'Realizar análise exploratória de dados e testes estatísticos descritivos',
    ],
    localMaterialPath: '/cursos/modulo-1/05-matematica-estatistica',
    totalLessons: 1,
  },
  {
    id: 'disc-06',
    order: 6,
    code: 'FIA-106',
    moduleId: 1,
    title: 'Fundamentos de IA e Aprendizado de Máquina',
    hours: 10,
    summary: 'História e taxonomia da inteligência artificial, agentes inteligentes, paradigmas de aprendizado (supervisionado, não-supervisionado e por reforço).',
    competencies: [
      'Classificar os diferentes paradigmas e arquiteturas de sistemas de IA',
      'Distinguir tarefas de regressão, classificação e agrupamento',
      'Avaliar métricas de desempenho (acurácia, precisão, recall, F1-score)',
    ],
    localMaterialPath: '/cursos/modulo-1/06-fundamentos-ia',
    totalLessons: 1,
  },

  // MÓDULO II (60h - 6 disciplinas de 10h)
  {
    id: 'disc-07',
    order: 7,
    code: 'CD-201',
    moduleId: 2,
    title: 'Python para Ciência de Dados',
    hours: 10,
    summary: 'Manipulação e análise de dados tabulares com NumPy e Pandas; visualização técnica com Matplotlib e Seaborn; pré-processamento de datasets.',
    competencies: [
      'Limpar, transformar e tratar dados ausentes ou inconsistentes',
      'Criar visualizações gráficas explicativas para tomada de decisão',
      'Construir pipelines automatizados de preparação de features',
    ],
    localMaterialPath: '/cursos/modulo-2/07-python-ciencia-dados',
    totalLessons: 1,
  },
  {
    id: 'disc-08',
    order: 8,
    code: 'MLA-202',
    moduleId: 2,
    title: 'Machine Learning Aplicado',
    hours: 10,
    summary: 'Algoritmos clássicos com Scikit-Learn: regressão linear/logística, árvores de decisão, florestas aleatórias, SVM, KNN, K-Means e PCA.',
    competencies: [
      'Treinar e validar modelos preditivos supervisionados e não-supervisionados',
      'Aplicar validação cruzada, ajuste de hiperparâmetros e prevenção de overfitting',
      'Interpretar a importância de atributos e curvas ROC/AUC',
    ],
    localMaterialPath: '/cursos/modulo-2/08-ml-aplicado',
    totalLessons: 1,
  },
  {
    id: 'disc-09',
    order: 9,
    code: 'DL-203',
    moduleId: 2,
    title: 'Redes Neurais Artificiais e Deep Learning',
    hours: 10,
    summary: 'Perceptrons, backpropagation, redes neurais densas (MLP), convolucionais (CNN) e recorrentes (RNN/LSTM) com PyTorch/TensorFlow.',
    competencies: [
      'Construir e treinar arquiteturas de redes neurais profundas',
      'Configurar funções de perda, otimizadores (Adam, SGD) e regularização',
      'Aplicar técnicas de Transfer Learning com modelos pré-treinados',
    ],
    localMaterialPath: '/cursos/modulo-2/09-deep-learning',
    totalLessons: 1,
  },
  {
    id: 'disc-10',
    order: 10,
    code: 'PLN-204',
    moduleId: 2,
    title: 'Processamento de Linguagem Natural (PLN) Chatbots',
    hours: 10,
    summary: 'Tokenização, lematização, embeddings de texto (Word2Vec, GloVe), análise de sentimentos e construção de agentes conversacionais.',
    competencies: [
      'Processar e normalizar textos para pipelines de PLN',
      'Treinar classificadores de intenções e entidades para chatbots',
      'Implementar interfaces conversacionais interativas',
    ],
    localMaterialPath: '/cursos/modulo-2/10-pln-chatbots',
    totalLessons: 1,
  },
  {
    id: 'disc-11',
    order: 11,
    code: 'MET-205',
    moduleId: 2,
    title: 'Metodologia para Elaboração de Produções Técnicas',
    hours: 10,
    summary: 'Normas técnicas da ABNT, elaboração de relatórios técnicos de IA, documentação de experimentos, reprodutibilidade científica e apresentação.',
    competencies: [
      'Redigir relatórios técnicos e científicos com rigor metodológico',
      'Garantir documentação reprodutível de experimentos de aprendizado de máquina',
      'Comunicar resultados complexos para stakeholders técnicos e não-técnicos',
    ],
    localMaterialPath: '/cursos/modulo-2/11-metodologia',
    totalLessons: 1,
  },
  {
    id: 'disc-12',
    order: 12,
    code: 'PPS-206',
    moduleId: 2,
    title: 'Prática Profissional Supervisionada I',
    hours: 10,
    summary: 'Desenvolvimento de projeto prático integrador aplicando ciência de dados e machine learning para resolução de um problema comunitário ou industrial.',
    competencies: [
      'Conceber e executar um projeto aplicado de ponta a ponta',
      'Integrar técnicas de coleta, tratamento e modelagem preditiva',
      'Apresentar produto técnico funcional com documentação completa',
    ],
    localMaterialPath: '/cursos/modulo-2/12-pratica-supervisionada-1',
    totalLessons: 1,
  },

  // MÓDULO III (80h - 8 disciplinas de 10h)
  {
    id: 'disc-13',
    order: 13,
    code: 'SEG-301',
    moduleId: 3,
    title: 'Noções de Segurança, Governança de Dados LGPD Aplicada a Dados',
    hours: 10,
    summary: 'Lei Geral de Proteção de Dados (LGPD), anonimização de dados, viés algorítmico, ética em IA, cibersegurança e governança corporativa.',
    competencies: [
      'Identificar requisitos da LGPD em pipelines de coleta e treino de modelos',
      'Detectar e mitigar vieses discriminatórios em conjuntos de dados e modelos',
      'Aplicar práticas de segurança da informação em infraestruturas de dados',
    ],
    localMaterialPath: '/cursos/modulo-3/13-seguranca-lgpd',
    totalLessons: 1,
  },
  {
    id: 'disc-14',
    order: 14,
    code: 'ES-302',
    moduleId: 3,
    title: 'Engenharia de Software para IA',
    hours: 10,
    summary: 'Padrões de projeto para sistemas inteligentes, desenvolvimento orientado a testes (TDD), APIs RESTful para modelos, microsserviços e Docker.',
    competencies: [
      'Empacotar modelos de IA em contêineres Docker reutilizáveis',
      'Construir APIs performáticas para servir inferências com baixa latência',
      'Escrever testes automatizados de regressão para dados e modelos',
    ],
    localMaterialPath: '/cursos/modulo-3/14-engenharia-software-ia',
    totalLessons: 1,
  },
  {
    id: 'disc-15',
    order: 15,
    code: 'MLO-303',
    moduleId: 3,
    title: 'MLOPS e Deploy',
    hours: 10,
    summary: 'Integração contínua e entrega contínua (CI/CD) para modelos, rastreamento de experimentos com MLflow, monitoramento de data drift e deploy no Render/Cloud.',
    competencies: [
      'Implementar pipelines de CI/CD para retreinamento automático de modelos',
      'Monitorar degradação de acurácia e desvio de dados (drift) em produção',
      'Executar deploy em ambientes escaláveis de computação em nuvem (Render, GCP)',
    ],
    localMaterialPath: '/cursos/modulo-3/15-mlops-deploy',
    totalLessons: 1,
  },
  {
    id: 'disc-16',
    order: 16,
    code: 'ASS-304',
    moduleId: 3,
    title: 'Planejamento de Assistentes em Inteligência Artificial',
    hours: 10,
    summary: 'Arquitetura de agentes autônomos, chamadas de ferramentas (Function Calling), orquestração de diálogos multi-etapas e design instrucional centrado no usuário.',
    competencies: [
      'Projetar fluxos de conversação complexos e resolução autônoma de tarefas',
      'Conectar assistentes a bancos de dados externos e ferramentas via APIs',
      'Garantir barreiras de segurança (guardrails) e alinhamento do assistente',
    ],
    localMaterialPath: '/cursos/modulo-3/16-assistentes-ia',
    totalLessons: 1,
  },
  {
    id: 'disc-17',
    order: 17,
    code: 'LLM-305',
    moduleId: 3,
    title: 'LLMs e Inteligência Artificial',
    hours: 10,
    summary: 'Fundamentos de Transformers, atenção multi-cabeça, Prompt Engineering avançado, RAG (Retrieval-Augmented Generation), fine-tuning e modelos Gemini.',
    competencies: [
      'Arquitetar sistemas RAG com bancos de dados vetoriais e embeddings',
      'Aplicar técnicas modernas de engenharia de prompts estruturados',
      'Utilizar o SDK @google/genai com streaming e tratamento robusto de erros',
    ],
    localMaterialPath: '/cursos/modulo-3/17-llms-ia',
    totalLessons: 1,
  },
  {
    id: 'disc-18',
    order: 18,
    code: 'VIS-306',
    moduleId: 3,
    title: 'Visão Computacional Aplicada',
    hours: 10,
    summary: 'Processamento de imagens com OpenCV, detecção de objetos (YOLO), segmentação semântica, reconhecimento facial e aplicações industriais.',
    competencies: [
      'Pré-processar imagens e vídeos com transformações geométricas e filtros',
      'Treinar e inferir modelos de detecção de objetos em tempo real',
      'Integrar visão computacional com sistemas de automação e controle',
    ],
    localMaterialPath: '/cursos/modulo-3/18-visao-computacional',
    totalLessons: 1,
  },
  {
    id: 'disc-19',
    order: 19,
    code: 'GP-307',
    moduleId: 3,
    title: 'Gestão de Projetos em Inteligência Artificial',
    hours: 10,
    summary: 'Metodologias ágeis (Scrum, Kanban) aplicadas ao ciclo de vida de dados (CRISP-DM), estimativa de incerteza, KPIs de negócio e governança de entregas.',
    competencies: [
      'Gerenciar ciclos de sprints de experimentação e entrega em equipes de IA',
      'Alinhar métricas técnicas (F1, MSE) a objetivos estratégicos de negócio',
      'Mapear riscos técnicos, prazos e custos computacionais de modelos',
    ],
    localMaterialPath: '/cursos/modulo-3/19-gestao-projetos-ia',
    totalLessons: 1,
  },
  {
    id: 'disc-20',
    order: 20,
    code: 'PPS-308',
    moduleId: 3,
    title: 'Prática Profissional Supervisionada II',
    hours: 10,
    summary: 'Trabalho de Conclusão de Curso (TCC) aplicado: desenvolvimento, implantação em produção e defesa de uma solução tecnológica completa em IA.',
    competencies: [
      'Desenvolver uma solução full-stack com agente ou modelo de IA em produção',
      'Defender o projeto perante banca avaliadora com demonstração ao vivo',
      'Elaborar documentação técnica final e repositório de código aberto',
    ],
    localMaterialPath: '/cursos/modulo-3/20-pratica-supervisionada-2',
    totalLessons: 1,
  },
];

export const COURSES: Course[] = [
  AI_COURSE,
  CLINICAL_COURSE,
  HR_COURSE,
  TOURISM_COURSE,
  INFORMATICA_COURSE,
  JOGOS_DIGITAIS_COURSE,
];

export const ALL_MODULES: Module[] = [
  ...MODULES,
  ...CLINICAL_MODULES,
  ...HR_MODULES,
  ...TOURISM_MODULES,
  ...INFORMATICA_MODULES,
  ...JOGOS_DIGITAIS_MODULES,
];

export const ALL_DISCIPLINES: Discipline[] = [
  ...DISCIPLINES.map((d) => ({ ...d, courseId: d.courseId || AI_COURSE_ID, hours: PRE_COURSE_DISCIPLINE_HOURS })),
  ...CLINICAL_DISCIPLINES.map((d) => ({ ...d, courseId: CLINICAL_COURSE_ID, hours: PRE_COURSE_DISCIPLINE_HOURS })),
  ...HR_DISCIPLINES.map((d) => ({ ...d, courseId: HR_COURSE_ID, hours: PRE_COURSE_DISCIPLINE_HOURS })),
  ...TOURISM_DISCIPLINES.map((d) => ({ ...d, courseId: TOURISM_COURSE_ID, hours: PRE_COURSE_DISCIPLINE_HOURS })),
  ...INFORMATICA_DISCIPLINES.map((d) => ({ ...d, courseId: INFORMATICA_COURSE_ID, hours: PRE_COURSE_DISCIPLINE_HOURS })),
  ...JOGOS_DIGITAIS_DISCIPLINES.map((d) => ({ ...d, courseId: JOGOS_DIGITAIS_COURSE_ID, hours: PRE_COURSE_DISCIPLINE_HOURS })),
];

export function calculatePreCourseHours(disciplinesCount: number): number {
  return Math.max(0, disciplinesCount) * PRE_COURSE_DISCIPLINE_HOURS;
}

export function getCourseById(courseId?: string): Course {
  if (!courseId) return AI_COURSE;
  return COURSES.find((c) => c.id === courseId || c.slug === courseId) || AI_COURSE;
}

export function getCourseDisciplines(courseId: string = AI_COURSE_ID): Discipline[] {
  const targetCourseId = getCourseById(courseId).id;
  return ALL_DISCIPLINES.filter((d) => (d.courseId || AI_COURSE_ID) === targetCourseId)
    .sort((a, b) => a.order - b.order);
}

export function getCourseModules(courseId: string = AI_COURSE_ID): Module[] {
  const targetCourseId = getCourseById(courseId).id;
  const courseDisciplines = getCourseDisciplines(targetCourseId);
  return ALL_MODULES.filter((m) => (m.courseId || AI_COURSE_ID) === targetCourseId)
    .sort((a, b) => a.order - b.order)
    .map((mod) => {
      const modDisciplines = courseDisciplines.filter((d) => d.moduleId === mod.id);
      return {
        ...mod,
        courseId: targetCourseId,
        disciplinesCount: modDisciplines.length,
        total_hours: calculatePreCourseHours(modDisciplines.length),
      };
    });
}

export function getCoursesWithCalculatedMetrics(): Course[] {
  return COURSES.slice()
    .sort((a, b) => a.order - b.order)
    .map((course) => {
      const disciplines = getCourseDisciplines(course.id);
      const modules = getCourseModules(course.id);
      return {
        ...course,
        disciplineHours: PRE_COURSE_DISCIPLINE_HOURS,
        totalDisciplines: disciplines.length,
        totalModules: modules.length,
        totalHours: calculatePreCourseHours(disciplines.length),
      };
    });
}

export function findDisciplineByIdOrSlug(idOrCode: string): Discipline | undefined {
  if (!idOrCode) return undefined;
  const key = idOrCode.trim().toLowerCase();
  return ALL_DISCIPLINES.find(
    (d) =>
      d.id.toLowerCase() === key ||
      d.code.toLowerCase() === key ||
      d.localMaterialPath.toLowerCase().endsWith(`/${key}`)
  );
}

export function getDisciplineLessons(disciplineId: string): Lesson[] {
  const discipline = findDisciplineByIdOrSlug(disciplineId);
  if (!discipline) return [];

  const discNum = String(discipline.order || 1).padStart(2, '0');
  const count = 1; // Apenas a primeira aula de cada disciplina
  const lessons: Lesson[] = [];
  const isClinical = (discipline.courseId || AI_COURSE_ID) === CLINICAL_COURSE_ID;
  const isHR = (discipline.courseId || AI_COURSE_ID) === HR_COURSE_ID;
  const isTourism = (discipline.courseId || AI_COURSE_ID) === TOURISM_COURSE_ID;
  const isInformatica = (discipline.courseId || AI_COURSE_ID) === INFORMATICA_COURSE_ID;
  const isJogosDigitais = (discipline.courseId || AI_COURSE_ID) === JOGOS_DIGITAIS_COURSE_ID;

  for (let i = 1; i <= count; i++) {
    lessons.push({
      id: `${discipline.id}-aula-${i}`,
      disciplineId: discipline.id,
      order: i,
      title: `Aula 0${i}: ${getLessonTitle(discipline.code, i, discipline.title)}`,
      summary: `Estudo guiado dos conceitos fundamentais, laboratório prático e avaliação de fixação da Aula 0${i}.`,
      steps: [
        {
          stepNumber: 1,
          type: 'video',
          title: 'Vídeo-Aula Explicativa',
          description: isClinical
            ? 'Apresentação expositiva conceitual da unidade curricular de Análises Clínicas (em gravação institucional; conteúdo integral disponível na apostila técnica e slides).'
            : isHR
              ? 'Apresentação expositiva conceitual do componente curricular de Recursos Humanos (em gravação institucional; conteúdo integral disponível na apostila técnica e slides).'
              : isTourism
                ? 'Apresentação expositiva conceitual do componente curricular de Turismo (em gravação institucional; conteúdo integral disponível na apostila técnica e slides).'
                : isInformatica
                  ? 'Apresentação expositiva conceitual do componente curricular de Informática (em gravação institucional; conteúdo integral disponível na apostila técnica e slides).'
                  : isJogosDigitais
                    ? 'Apresentação expositiva conceitual do componente curricular de Programação de Jogos Digitais (em gravação institucional; conteúdo integral disponível na apostila técnica e slides).'
                    : 'Apresentação expositiva conceitual (Material audiovisual em gravação pelo estúdio institucional; conteúdo coberto na apostila técnica).',
          requiredTimeMinutes: 25,
          assetUrl: `${discipline.localMaterialPath}/video-aula-${discNum}.mp4`,
          isAvailable: false,
        },
        {
          stepNumber: 2,
          type: 'slides',
          title: 'Slides de Apresentação',
          description: 'Lâminas didáticas sintetizadas em PDF disponíveis fisicamente no acervo local da disciplina.',
          requiredTimeMinutes: 15,
          assetUrl: `${discipline.localMaterialPath}/slides-aula-${discNum}.pdf`,
          isAvailable: true,
        },
        {
          stepNumber: 3,
          type: 'pdf',
          title: 'Material Didático em PDF',
          description: 'Apostila técnica completa em PDF (Material didático oficial disponível no acervo local).',
          requiredTimeMinutes: 30,
          assetUrl: `${discipline.localMaterialPath}/apostila-aula-${discNum}.pdf`,
          isAvailable: true,
        },
        {
          stepNumber: 4,
          type: 'quiz',
          title: 'Teste de Fixação',
          description: 'Avaliação conceitual objetiva com nota mínima 7.0 para validação do aprendizado.',
          requiredTimeMinutes: 10,
          isAvailable: true,
        },
        {
          stepNumber: 5,
          type: 'next_unlock',
          title: 'Conclusão da Aula e Liberação da Avaliação Final',
          description: 'Conclusão formal registrada no banco de dados e desbloqueio da Avaliação Final da disciplina.',
          isAvailable: true,
        },
      ],
    });
  }

  return lessons;
}

function getLessonTitle(code: string, lessonNumber: number, fallbackTitle?: string): string {
  const titles: Record<string, string[]> = {
    'INF-101': [
      'Introdução à Arquitetura de Computadores e Sistemas Operacionais',
      'Dominando o Terminal Linux e Comandos Essenciais',
      'Controle de Versão com Git e Fluxos no GitHub',
      'Gerenciamento de Pacotes e Ambientes Virtuais',
    ],
    'LOG-102': [
      'Fundamentos de Raciocínio Algorítmico e Pseudocódigo',
      'Estruturas de Decisão Condicional e Operadores Lógicos',
      'Laços de Repetição e Eficiência de Algoritmos',
      'Vetores, Matrizes e Modularização com Funções',
    ],
    'PYT-103': [
      'Sintaxe Python Moderna, Variáveis e Tipagem Dinâmica',
      'Estruturas de Dados Nativas: Listas, Dicionários e Sets',
      'Funções, Parâmetros Arbitrários e Lambdas',
      'Programação Orientada a Objetos: Classes, Objetos e Métodos',
      'Manipulação de Arquivos, JSON e Tratamento de Exceções',
    ],
    'AC-101': ['Leitura Técnica, POPs e Terminologia em Análises Clínicas'],
    'AC-102': ['Ética Profissional, Sigilo Diagnóstico e Humanização em Saúde'],
    'AC-103': ['Estrutura e Redação de Relatórios Técnicos Laboratoriais'],
    'AC-104': ['Soluções, Diluições, pH e Tampões em Laboratório Clínico'],
    'AC-105': ['Anatomia e Fisiologia Aplicadas à Coleta e Diagnóstico'],
    'AC-106': ['Educação em Saúde, Prevenção e Primeiros Socorros na Coleta'],
    'AC-107': ['Gestão da Qualidade, Fluxo Operacional e Controle de Estoque'],
    'AC-108': ['Biossegurança, NR-32, EPI/EPC, PGRSS e Segurança do Paciente'],
    'AC-109': ['Organização Celular, Organelas e Microscopia Óptica'],
    'AC-110': ['Correlação Clínico-Laboratorial e Fases do Exame Diagnóstico'],
    'AC-111': ['Flebotomia, Tubos a Vácuo, Anticoagulantes e Triagem de Amostras'],
    'AC-112': ['Hematopoiese, Hemograma Automatizado e Hematoscopia'],
    'AC-201': ['Reações Antígeno-Anticorpo, ELISA e Testes Imunocromatográficos'],
    'AC-202': ['Exame Qualitativo de Urina (EAS): Físico, Químico e Sedimentoscopia'],
    'AC-203': ['Espectrofotometria, Perfil Glicídico, Lipídico, Renal e Hepático'],
    'AC-204': ['Métodos Coproparasitológicos e Diagnóstico de Hemoparasitas'],
    'AC-301': ['Bacteriologia Clínica, Coloração de Gram e Cultivo Bacteriano'],
    'AC-302': ['Antibiograma, Micologia Clínica e Controle de Resistência'],
    'AC-303': ['PCR, Eletroforese, Citometria de Fluxo e Automação Laboratorial'],
    'AC-401': ['Integração Pré-Curso e Protocolos Preparatórios de Estágio (Etapa Única)'],
    'RH-101': ['Teorias Administrativas, Subsistemas de RH e Alinhamento Estratégico'],
    'RH-102': ['Comunicação Organizacional, Feedback Estruturado e Mediação de Conflitos'],
    'RH-103': ['Diversidade, Equidade, Inclusão (DEI) e Clima Organizacional'],
    'RH-104': ['CLT, Contrato de Trabalho, Direitos Trabalhistas e Relações Sindicais'],
    'RH-105': ['Admissão, Registro Funcional, Ponto, Férias, Rescisão e eSocial'],
    'RH-106': ['Planilhas para RH, Sistemas ERP/RH e Proteção de Dados (LGPD)'],
    'RH-201': ['SST, Normas Regulamentadoras (NRs), CIPA e Bem-Estar no Trabalho'],
    'RH-202': ['Mapeamento de Perfil, Triagem Curricular e Entrevistas por Competências'],
    'RH-203': ['Treinamento e Desenvolvimento (T&D), PDI e Avaliação de Desempenho'],
    'RH-204': ['Normas ABNT, Estrutura de Produções Técnicas e Relatórios de RH'],
    'RH-205': ['Aplicação Supervisionada de Rotinas de Departamento Pessoal e R&S'],
    'RH-301': ['Folha de Pagamento, Encargos Sociais, Provisões e Orçamento de Pessoal'],
    'RH-302': ['Transformação Digital, Indústria 4.0 e Ferramentas Digitais em RH'],
    'RH-303': ['People Analytics, KPIs de RH, Turnover, Absenteísmo e Dashboards'],
    'RH-304': ['Design Thinking, Employee Experience e Prototipagem de Soluções em RH'],
    'RH-305': ['Projeto Integrador Final e Consolidação da Prática em Gestão de Pessoas'],
    'TUR-101': ['Sistema Turístico, Segmentos e Marcos Regulatórios'],
    'TUR-102': ['Hospitalidade, Comunicação Intercultural e Atendimento ao Turista'],
    'TUR-103': ['Fisiografia Amazônica, Sazonalidade Hidrológica e Polos Turísticos'],
    'TUR-104': ['Comunicação Funcional em Inglês para Atendimento Turístico'],
    'TUR-105': ['Patrimônio Material, Imaterial e Memória Regional no Turismo'],
    'TUR-106': ['Turismo Sustentável, Capacidade de Carga e Mediação Cultural'],
    'TUR-201': ['Modais de Transporte e Operação de Meios de Hospedagens'],
    'TUR-202': ['Inventário Turístico, Logística e Elaboração de Roteiros'],
    'TUR-203': ['Comunicação Funcional em Espanhol para Atendimento Turístico'],
    'TUR-204': ['Metodologia Científica, Normas ABNT e Relatórios Técnicos em Turismo'],
    'TUR-205': ['Prática Supervisionada I — Atendimento, Inventário e Roteirização'],
    'TUR-301': ['Libras Aplicadas ao Turismo e Acessibilidade Comunicacional'],
    'TUR-302': ['Técnicas de Guiamento, Interpretação e Segurança de Grupos'],
    'TUR-303': ['Gestão, Mix de Marketing e Canais Digitais no Turismo'],
    'TUR-304': ['Prática Supervisionada II — Projeto Integrador em Turismo'],
    'TI-101': ['Arquitetura de Computadores, Hardware, Software e Representação Digital'],
    'TI-102': ['Comunicação Profissional, Trabalho em Equipe, Ética Digital e LGPD'],
    'TI-103': ['Kernel, Gerenciamento de Processos, Arquivos e Terminal Linux/Windows'],
    'TI-104': ['Algoritmos, Estruturas Condicionais, Laços, Vetores e Funções'],
    'TI-105': ['Diagnóstico de Hardware, Montagem, ESD, BIOS/UEFI e Manutenção Preventiva'],
    'TI-106': ['Metodologia de Projetos Técnicos, Cronogramas, Documentação e ABNT'],
    'TI-107': ['Prática Supervisionada I — Suporte, SOs e Montagem em Laboratório'],
    'TI-201': ['Programação Estruturada, Estruturas de Dados, Funções e Módulos em Python'],
    'TI-202': ['Modelagem ER, Normalização (1FN-3FN) e Fundamentos de SQL DDL/DML'],
    'TI-203': ['Topologias, Switches, Roteadores, Cabeamento Estruturado e Segurança em Redes'],
    'TI-204': ['Modelo OSI, Arquitetura TCP/IP, Endereçamento IPv4/CIDR e Roteamento'],
    'TI-205': ['Implementação e Administração de DNS, DHCP, HTTP/HTTPS, SSH e Firewalls'],
    'TI-206': ['Prática Supervisionada II — Aplicação Integrada de Python, SQL e Redes'],
    'TI-301': ['Central de Serviços ITIL, Níveis N1/N2/N3, SLAs e Base de Conhecimento'],
    'TI-302': ['IA Aplicada à Triagem de Chamados, Geração de Código, Logs e Automação'],
    'TI-303': ['Joins Avançados, Índices, Views, Triggers, Transações ACID e Backup'],
    'TI-304': ['HTML5 Semântico, CSS3 Responsivo, JavaScript/TypeScript e APIs REST'],
    'TI-305': ['Pirâmide de Testes, Testes Unitários, Integração, E2E e Revisão de Código'],
    'TI-306': ['Microcontroladores, Sensores, Atuadores, Protocolo MQTT e Telemetria IoT'],
    'TI-307': ['Prática Supervisionada III — Projeto Técnico Integrador Full-Stack em Informática'],
    'JD-101': ['Fundamentos de Jogos Digitais, MDA e Gamificação Ética'],
    'JD-102': ['Algoritmos, Operadores Lógicos, Matrizes e Modularização'],
    'JD-103': ['Vetores, Trigonometria e Transformações para Jogos'],
    'JD-104': ['GDD, Core Loop, Flow e Prototipagem em Game Design'],
    'JD-105': ['Spritesheets, Tilesets, Cores e Assets Visuais 2D'],
    'JD-106': ['Game Loop, deltaTime, Colisões 2D e Estados de Cena'],
    'JD-107': ['Prática Profissional Supervisionada I — Protótipo 2D Integrado'],
    'JD-201': ['Programação Orientada a Objetos e Padrões para Jogos'],
    'JD-202': ['Pilhas, Filas, Tabelas Hash e Grafos em Jogos'],
    'JD-203': ['HTML5 Canvas, CSS3 Responsivo e JavaScript para Jogos Web'],
    'JD-204': ['Persistência de Saves, Inventários, Rankings e LGPD em Jogos'],
    'JD-205': ['UI/UX para Jogos, HUD, Game Feel e Acessibilidade'],
    'JD-206': ['Game QA, Profiling, Object Pooling e Otimização de FPS'],
    'JD-207': ['Prática Profissional Supervisionada II — Jogo Modular e QA'],
    'JD-301': ['Unity 2D, C#, Física 2D, Tilemaps e ScriptableObjects'],
    'JD-302': ['Jogos 3D, Quatérnions, Iluminação e Realidade Virtual (XR)'],
    'JD-303': ['Jogos Mobile Android/iOS, Touch, Energia e Publicação'],
    'JD-304': ['FSM, Behavior Trees, Steering Behaviors e Pathfinding A*'],
    'JD-305': ['Prática Profissional Supervisionada III — Projeto Final e Empacotamento'],
  };

  const defaultTitles = [
    fallbackTitle ? `Fundamentos e Prática em ${fallbackTitle}` : 'Conceitos Teóricos e Fundamentos Metodológicos',
    'Laboratório Prático e Implementação Técnica',
    'Estudo de Casos Reais e Resolução de Problemas',
    'Tópicos Avançados e Integração de Ferramentas',
    'Síntese Curricular e Avaliação de Competências',
  ];

  if (titles[code] && titles[code][lessonNumber - 1]) {
    return titles[code][lessonNumber - 1];
  }
  return defaultTitles[lessonNumber - 1] || `Tópico Temático da Aula 0${lessonNumber}`;
}

export function calculateTotalHours(courseId: string = AI_COURSE_ID): number {
  return calculatePreCourseHours(getCourseDisciplines(courseId).length);
}

export function getDisciplineFinalExam(disciplineId: string): FinalExamQuestion[] {
  const discipline = findDisciplineByIdOrSlug(disciplineId) || DISCIPLINES[0];
  const questions: FinalExamQuestion[] = [];
  const isClinical = (discipline.courseId || AI_COURSE_ID) === CLINICAL_COURSE_ID;
  const isHR = (discipline.courseId || AI_COURSE_ID) === HR_COURSE_ID;
  const isTourism = (discipline.courseId || AI_COURSE_ID) === TOURISM_COURSE_ID;
  const isInformatica = (discipline.courseId || AI_COURSE_ID) === INFORMATICA_COURSE_ID;
  const isJogosDigitais = (discipline.courseId || AI_COURSE_ID) === JOGOS_DIGITAIS_COURSE_ID;

  const jogosDigitaisTemplates = [
    {
      q: `Em ${discipline.title} (${discipline.code}), qual prática assegura código limpo, desempenho estável e experiência fluida para o jogador?`,
      opts: [
        'Desacoplar lógica de domínio, interface e dados, usar deltaTime no loop e validar estados críticos com testes.',
        'Concentrar física, renderização e banco de dados em um único laço bloqueante sem controle de quadros.',
        'Ignorar falhas de colisão e vazamentos de memória durante a produção.',
      ],
    },
    {
      q: `Considerando as competências de Programação de Jogos Digitais em ${discipline.title}, qual abordagem reduz travamentos e bugs em produção?`,
      opts: [
        'Versionar projeto e assets em Git, reutilizar objetos (Object Pooling) quando necessário e executar profiling antes de otimizar.',
        'Instanciar e destruir milhares de texturas do disco a cada quadro sem cache.',
        'Alterar parâmetros de física diretamente em build final sem playtest nem registro.',
      ],
    },
    {
      q: `No contexto de ${discipline.title}, como devem ser tratados dados de jogadores, rankings online e compras em jogo?`,
      opts: [
        'Com validação no servidor, queries parametrizadas, transações íntegras (ACID) e conformidade com a LGPD.',
        'Confiando exclusivamente em variáveis modificáveis no navegador/dispositivo do cliente.',
        'Expondo e-mails e dados pessoais de todos os usuários no placar público.',
      ],
    },
    {
      q: `Ao planejar interface, acessibilidade e feedback sensorial relacionados a ${discipline.code}, qual diretriz fortalece a usabilidade?`,
      opts: [
        'HUD enxuto, contraste legível, legendas/sinais redundantes além da cor e opções de remapeamento de controles.',
        'Sobrecarregar a tela com dezenas de painéis piscantes e fontes sem contraste.',
        'Impor controles rígidos incompatíveis com diferentes tamanhos de tela ou dispositivos.',
      ],
    },
    {
      q: `Sobre os fundamentos de ${discipline.summary.slice(0, 60)}..., qual alternativa reflete boas práticas da engenharia de jogos?`,
      opts: [
        'Modularidade, prototipagem iterativa com playtesting, clareza de arquitetura e métricas de desempenho (FPS/latência).',
        'Produção sem Game Design Document nem validação jogável das mecânicas.',
        'Dependência de variáveis globais não tipadas espalhadas por toda a cena.',
      ],
    },
    {
      q: `Em matemática, estruturas de dados ou inteligência artificial aplicadas a ${discipline.code}, qual decisão técnica é correta?`,
      opts: [
        'Normalizar vetores de direção, escolher estruturas adequadas (Hash/Grafos) e aplicar busca heurística A* com orçamento de CPU.',
        'Permitir velocidade diagonal 41% maior por falta de normalização vetorial.',
        'Executar busca exaustiva sem heurística em grafos gigantes a cada quadro.',
      ],
    },
    {
      q: `No desenvolvimento em motores como Unity 2D/3D, Web Canvas ou Mobile ligado a ${discipline.title}, qual cuidado preserva estabilidade multiplataforma?`,
      opts: [
        'Separar FixedUpdate para física, respeitar Safe Area em telas móveis, comprimir texturas e manter alto FPS estável em VR/mobile.',
        'Executar física pesada fora de passo fixo e ignorar aquecimento/bateria em smartphones.',
        'Empacotar o build sem testar fluxo Menu → Gameplay → Pausa → Salvamento.',
      ],
    },
    {
      q: `Ao elaborar protótipos, GDDs ou entregas de Prática Supervisionada em ${discipline.title}, qual critério comprova rigor técnico?`,
      opts: [
        'Repositório organizado, build executável validado, checklist de QA reproduzível e documentação clara dos requisitos.',
        'Entrega de capturas de tela isoladas sem projeto executável nem registro de testes.',
        'Cópia de assets sem licença ou sem atribuição técnica adequada.',
      ],
    },
    {
      q: `Qual é a regra de carga horária e organização documental aplicada a este componente (${discipline.code}) no Pré-Curso CAMPUS IA?`,
      opts: [
        'Carga horária padronizada de 10 horas no pré-curso preparatório (19 componentes = 190h), preservando a matriz CETAM de 1.000 horas apenas como referência documental.',
        'Carga horária oficial completa de 1.000h aplicada diretamente em um único módulo sem avaliação.',
        'Componente opcional sem nota mínima nem registro no histórico acadêmico.',
      ],
    },
    {
      q: `Qual critério acadêmico é obrigatório para aprovação na Avaliação Final do componente ${discipline.code}?`,
      opts: [
        'Obtenção de nota igual ou superior a 7,0 (70% de aproveitamento) calculada pelo sistema no backend.',
        'Apenas abrir a tela do componente sem responder às questões.',
        'Acertar somente 1 das 10 questões apresentadas.',
      ],
    },
  ];

  const informaticaTemplates = [
    {
      q: `Em ${discipline.title} (${discipline.code}), qual conduta assegura confiabilidade técnica, segurança da informação e conformidade com a LGPD?`,
      opts: [
        'Aplicar controle de acesso com menor privilégio, manter logs auditáveis, validar entradas e proteger dados pessoais conforme a LGPD.',
        'Compartilhar senhas administrativas em grupos abertos para agilizar atendimentos.',
        'Desativar firewalls e validações de entrada em sistemas de produção.',
        'Executar alterações em produção sem registro de mudança ou backup prévio.',
      ],
    },
    {
      q: `Considerando as competências do técnico em Informática em ${discipline.title}, qual prática reduz falhas operacionais e retrabalho?`,
      opts: [
        'Padronizar procedimentos operacionais, versionar scripts/códigos em Git e documentar evidências técnicas de teste.',
        'Realizar ajustes diretos no ambiente de produção sem controle de versão.',
        'Ignorar mensagens de erro em logs de sistema até a parada total do serviço.',
        'Substituir backups periódicos por cópias manuais eventuais no mesmo disco.',
      ],
    },
    {
      q: `No contexto de ${discipline.title}, como devem ser diagnosticados e resolvidos incidentes de hardware, sistema ou software?`,
      opts: [
        'Seguindo método estruturado: reproduzir o sintoma, isolar camadas, consultar logs/métricas e validar a correção em checklist.',
        'Formatar ou reiniciar equipamentos aleatoriamente sem investigar a causa raiz.',
        'Alterar múltiplos parâmetros simultaneamente sem registrar o estado anterior.',
        'Encerrar chamados técnicos sem confirmar a solução com o usuário.',
      ],
    },
    {
      q: `Ao planejar ou configurar recursos ligados a ${discipline.code}, qual verificação técnica é obrigatória?`,
      opts: [
        'Checar requisitos de compatibilidade, integridade de dependências, segurança de rede/permissões e plano de reversão (rollback).',
        'Instalar pacotes de fontes não confiáveis com privilégios irrestritos de administrador.',
        'Manter credenciais e chaves secretas hardcoded no código-fonte público.',
        'Ignorar atualizações críticas de segurança em sistemas operacionais e serviços.',
      ],
    },
    {
      q: `Sobre os fundamentos de ${discipline.summary.slice(0, 60)}..., qual alternativa reflete boas práticas da área de TI?`,
      opts: [
        'Modularizar soluções, automatizar verificações repetitivas, validar dados e garantir rastreabilidade técnica.',
        'Concentrar toda a lógica de sistema e dados em um único arquivo monolítico sem testes.',
        'Dispensar diagramas, modelagem ou documentação de arquitetura.',
        'Priorizar soluções improvisadas sem considerar escalabilidade ou manutenção.',
      ],
    },
    {
      q: `Em suporte técnico, redes, bancos de dados ou desenvolvimento aplicados a ${discipline.code}, qual postura fortalece a qualidade do serviço?`,
      opts: [
        'Comunicação clara com o usuário, registro objetivo no sistema de chamados/repositório e cumprimento de SLAs e normas éticas.',
        'Uso de jargões incompreensíveis para encerrar rapidamente o atendimento.',
        'Priorização arbitrária de demandas sem critérios de impacto e urgência.',
        'Omissão de incidentes de segurança identificados durante a manutenção.',
      ],
    },
    {
      q: `Na operação segura de infraestrutura, dados ou aplicações web/IoT ligadas a ${discipline.title}, como prevenir perda de dados e indisponibilidade?`,
      opts: [
        'Mantendo rotina testada de backups, transações íntegras (ACID), monitoramento proativo e testes automatizados.',
        'Armazenando cópias de segurança exclusivamente na mesma partição do servidor principal.',
        'Executando comandos destrutivos sem filtros nem validação em banco de dados.',
        'Liberando portas e serviços administrativos sem criptografia para a internet pública.',
      ],
    },
    {
      q: `Ao elaborar projetos técnicos, protótipos ou relatórios práticos em ${discipline.title}, qual critério assegura rigor metodológico?`,
      opts: [
        'Especificação clara de requisitos, diagramas/modelagem, critérios de aceite, testes reproduzíveis e conformidade com normas técnicas (ABNT).',
        'Entrega de código sem instruções de execução nem validação dos requisitos.',
        'Cópia de trechos sem compreensão do funcionamento ou licenciamento.',
        'Ausência de cronograma, análise de riscos e evidências de funcionamento.',
      ],
    },
    {
      q: `Qual é a regra de carga horária e organização documental aplicada a este componente (${discipline.code}) no Pré-Curso CAMPUS IA?`,
      opts: [
        'Carga horária oficial completa de 1.200h aplicada diretamente sem distinção.',
        'Carga horária padronizada de 10 horas no pré-curso preparatório, preservando a matriz oficial de 1.200 horas apenas como referência curricular.',
        'Carga horária aleatória sem vínculo com os 20 componentes curriculares.',
        'Componente facultativo sem avaliação final ou registro acadêmico.',
      ],
    },
    {
      q: `Qual critério acadêmico é obrigatório para aprovação na Avaliação Final do componente ${discipline.code}?`,
      opts: [
        'Obtenção de nota igual ou superior a 7,0 (70% de aproveitamento) calculada pelo sistema no backend.',
        'Apenas abrir a tela da disciplina sem responder às questões objetivas.',
        'Acertar somente 1 das 10 questões apresentadas.',
        'Solicitar dispensa informal sem concluir as etapas obrigatórias.',
      ],
    },
  ];

  const tourismTemplates = [
    {
      q: `Em ${discipline.title} (${discipline.code}), qual postura garante segurança, ética e qualidade na experiência do visitante?`,
      opts: [
        'Prestar informações fidedignas, observar o CADASTUR, protocolos de segurança e respeitar comunidades locais e dados pessoais (LGPD).',
        'Omitir custos e restrições de acesso até o momento do embarque.',
        'Operar roteiros sem checagem prévia de horários, clima ou capacidade de carga.',
        'Compartilhar dados cadastrais de passageiros e hóspedes em canais abertos.',
      ],
    },
    {
      q: `Considerando as competências do técnico em Turismo em ${discipline.title}, qual prática fortalece a sustentabilidade dos destinos amazônicos?`,
      opts: [
        'Respeitar a sazonalidade hidrológica, capacidade de carga, unidades de conservação e protagonismo das comunidades locais.',
        'Ampliar o fluxo de visitantes sem limite técnico em áreas ambientalmente sensíveis.',
        'Substituir saberes e tradições locais por narrativas fictícias sem base documental.',
        'Descartar resíduos sólidos ao longo das trilhas e margens fluviais.',
      ],
    },
    {
      q: `No atendimento ao turista e hospitalidade aplicados a ${discipline.title}, qual abordagem é recomendada?`,
      opts: [
        'Acolhimento empático, escuta ativa, sensibilidade intercultural e comunicação clara inclusive com recursos de acessibilidade.',
        'Atendimento apressado e padronizado sem considerar necessidades específicas do visitante.',
        'Desconsiderar reclamações e sugestões registradas durante a viagem.',
        'Recusar orientação a visitantes com deficiência auditiva ou barreira idiomática.',
      ],
    },
    {
      q: `Ao planejar ou operar serviços ligados a ${discipline.code}, qual verificação técnica é obrigatória?`,
      opts: [
        'Inventário atualizado, conferência de regularidade dos transportes e hospedagens, tempos logísticos realistas e plano de contingência.',
        'Estimar custos e deslocamentos informalmente sem planilha ou confirmação.',
        'Ignorar normas de segurança aquaviária, rodoviária e prevenção de riscos.',
        'Deixar o cronograma sem intervalos para alimentação, hidratação e acessibilidade.',
      ],
    },
    {
      q: `Sobre os fundamentos de ${discipline.summary.slice(0, 60)}..., qual alternativa reflete boas práticas profissionais?`,
      opts: [
        'Integrar rigor documental, interpretação patrimonial responsável, qualidade percebida e conformidade regulatória.',
        'Executar serviços turísticos de forma improvisada sem registro nem avaliação.',
        'Priorizar apenas volume de vendas sem acompanhar indicadores de satisfação.',
        'Desconsiderar recomendações de órgãos como IPHAN, ICMBio e Ministério do Turismo.',
      ],
    },
    {
      q: `Em comunicação aplicada e acessibilidade no contexto de ${discipline.code}, qual conduta promove inclusão turística?`,
      opts: [
        'Empregar vocabulário cortês em idiomas estrangeiros, noções de Libras, sinalização visual clara e respeito à diversidade.',
        'Restringir informações essenciais apenas a textos complexos sem apoio visual.',
        'Falar de costas para visitantes surdos em ambientes mal iluminados.',
        'Cobrar taxas extras por adaptações básicas de acessibilidade comunicacional.',
      ],
    },
    {
      q: `Na gestão e marketing de serviços turísticos relacionados a ${discipline.title}, como lidar com sazonalidade e perecibilidade?`,
      opts: [
        'Planejando segmentação de público, canais digitais éticos, qualidade no pós-venda (NPS) e diversificação sustentável de experiências.',
        'Estocando diárias e assentos não vendidos para a temporada seguinte.',
        'Publicando ofertas enganosas fora da realidade operacional do destino.',
        'Ignorando avaliações e feedbacks dos viajantes nas plataformas digitais.',
      ],
    },
    {
      q: `Ao elaborar produções técnicas, roteiros ou relatórios de prática em ${discipline.title}, qual critério assegura qualidade metodológica?`,
      opts: [
        'Estruturação lógica conforme normas técnicas (ABNT), citação confiável de fontes, diagnóstico de campo e viabilidade operacional.',
        'Reprodução de roteiros genéricos sem levantamento prévio da oferta local.',
        'Ausência de metas, orçamento, cronograma ou análise de riscos.',
        'Apresentação de propostas sem evidências documentais nem verificação em campo.',
      ],
    },
    {
      q: `Qual é a regra de carga horária e organização documental aplicada a este componente (${discipline.code}) no Pré-Curso CAMPUS IA?`,
      opts: [
        'Carga horária oficial completa da matriz CETAM aplicada diretamente sem distinção.',
        'Carga horária padronizada de 10 horas no pré-curso preparatório, preservando a matriz CETAM e saídas intermediárias apenas como referência documental.',
        'Carga horária variável sem relação com o número de componentes curriculares.',
        'Componente opcional sem avaliação final ou registro no histórico acadêmico.',
      ],
    },
    {
      q: `Qual critério acadêmico é obrigatório para aprovação na Avaliação Final do componente ${discipline.code}?`,
      opts: [
        'Obtenção de nota igual ou superior a 7,0 (70% de aproveitamento) calculada pelo sistema no backend.',
        'Apenas acessar a página inicial da disciplina sem responder às questões.',
        'Acertar somente 1 das 10 questões objetivas apresentadas.',
        'Solicitar aprovação informal sem conclusão das etapas de estudo.',
      ],
    },
  ];

  const hrTemplates = [
    {
      q: `Em ${discipline.title} (${discipline.code}), qual postura garante conformidade legal, ética e rastreabilidade nas rotinas de Recursos Humanos?`,
      opts: [
        'Formalizar registros em sistema de RH, observar a CLT e proteger dados pessoais sensíveis conforme a LGPD.',
        'Manter controles trabalhistas apenas em anotações informais sem assinatura ou histórico.',
        'Compartilhar dados cadastrais e salariais de colaboradores em canais abertos sem autorização.',
        'Alterar prazos legais de documentação trabalhista conforme conveniência momentânea.',
      ],
    },
    {
      q: `Considerando as atribuições do técnico em Recursos Humanos em ${discipline.title}, qual prática fortalece a gestão estratégica de pessoas?`,
      opts: [
        'Alinhar processos de RH aos objetivos organizacionais com indicadores confiáveis e comunicação transparente.',
        'Isolar o setor de RH das demais áreas sem ouvir lideranças nem colaboradores.',
        'Tomar decisões de recrutamento e promoção exclusivamente por impressões subjetivas.',
        'Ignorar feedbacks de pesquisa de clima e entrevistas de desligamento.',
      ],
    },
    {
      q: `No contexto de ${discipline.title}, como devem ser tratados os processos administrativos e documentais de Departamento Pessoal?`,
      opts: [
        'Com conferência rigorosa de prazos, vínculos, eventos de eSocial, jornada e encargos aplicáveis.',
        'Apenas após notificações ou autuações de fiscalização trabalhista.',
        'Sem verificação de documentos obrigatórios na admissão ou rescisão contratual.',
        'Substituindo guias e obrigações acessórias por estimativas manuais sem conferência.',
      ],
    },
    {
      q: `Em ${discipline.code}, qual conduta favorece um ambiente de trabalho saudável, diverso, ético e seguro?`,
      opts: [
        'Promover equidade, diálogo respeitoso, prevenção de riscos ocupacionais (NRs/CIPA) e combate a assédios.',
        'Tolerações a situações de discriminação para evitar conflitos imediatos com gestores.',
        'Redução de treinamentos obrigatórios de saúde e segurança para economizar horas.',
        'Centralização de denúncias sem sigilo nem protocolo de apuração imparcial.',
      ],
    },
    {
      q: `Sobre os conceitos fundamentais de ${discipline.summary.slice(0, 60)}..., qual alternativa reflete boas práticas profissionais?`,
      opts: [
        'Documentar critérios objetivos, utilizar ferramentas digitais adequadas e acompanhar indicadores de resultado.',
        'Desconsiderar procedimentos padronizados quando houver aumento pontual de demanda.',
        'Executar rotinas críticas sem validação documental ou aprovação formal.',
        'Recusar atualizações tecnológicas e métricas de People Analytics na tomada de decisão.',
      ],
    },
    {
      q: `Em processos de comunicação organizacional e gestão de conflitos relacionados a ${discipline.code}, qual abordagem é recomendada?`,
      opts: [
        'Escuta ativa, comunicação não violenta, feedback baseado em fatos e mediação imparcial orientada a soluções.',
        'Exposição pública do colaborador envolvido para servir de exemplo à equipe.',
        'Ignorar conflitos recorrentes até que resultem em desligamentos em massa.',
        'Responder a divergências operacionais com comunicações ambíguas e informais.',
      ],
    },
    {
      q: `Na análise de indicadores e transformação digital em ${discipline.title}, como os dados apoiam a área de Gestão de Pessoas?`,
      opts: [
        'Identificando causas de turnover, absenteísmo, lacunas de competências e oportunidades de melhoria contínua.',
        'Substituindo completamente o julgamento humano e o acolhimento no relacionamento com pessoas.',
        'Coletando informações pessoais excessivas sem finalidade legítima ou base legal.',
        'Produzindo relatórios visuais desconectados da estratégia e sem plano de ação.',
      ],
    },
    {
      q: `Ao elaborar produções técnicas ou prototipar soluções em ${discipline.title}, qual critério assegura qualidade metodológica?`,
      opts: [
        'Estruturação lógica, normas técnicas (ABNT quando aplicável), foco na experiência do colaborador e validação prática.',
        'Copia de modelos genéricos sem diagnóstico da realidade da organização.',
        'Ausência de objetivos claros, cronograma ou critérios de avaliação de impacto.',
        'Apresentação de propostas sem evidências, dados ou viabilidade operacional.',
      ],
    },
    {
      q: `Qual é a regra de carga horária e organização documental aplicada a este componente (${discipline.code}) no Pré-Curso CAMPUS IA?`,
      opts: [
        'Carga horária oficial completa da matriz CETAM aplicada diretamente sem distinção.',
        'Carga horária padronizada de 10 horas no pré-curso preparatório, preservando a matriz CETAM e qualificações intermediárias apenas como referência documental.',
        'Carga horária variável sem relação com o número de componentes curriculares.',
        'Componente opcional sem avaliação final ou registro no histórico acadêmico.',
      ],
    },
    {
      q: `Qual critério acadêmico é obrigatório para aprovação na Avaliação Final do componente ${discipline.code}?`,
      opts: [
        'Obtenção de nota igual ou superior a 7,0 (70% de aproveitamento) calculada pelo sistema no backend.',
        'Apenas acessar a página inicial da disciplina sem responder às questões.',
        'Acertar somente 1 das 10 questões objetivas apresentadas.',
        'Solicitar aprovação informal sem conclusão das etapas de estudo.',
      ],
    },
  ];

  const clinicalTemplates = [
    {
      q: `Em ${discipline.title} (${discipline.code}), qual conduta garante a rastreabilidade e a segurança do paciente desde a fase pré-analítica?`,
      opts: [
        'Identificar tubos somente após a centrifugação, usando abreviações informais.',
        'Conferir dois identificadores do paciente à beira do leito/box, rotular na presença do paciente e registrar horário e coletador.',
        'Compartilhar amostras de pacientes diferentes em um único tubo para economizar insumos.',
        'Dispensar o registro de não conformidades quando houver hemólise discreta.',
      ],
    },
    {
      q: `Considerando as normas de biossegurança aplicadas a ${discipline.title}, qual procedimento está correto no manejo de materiais perfurocortantes e biológicos?`,
      opts: [
        'Reencapar agulhas manualmente após a punção venosa antes do descarte.',
        'Descartar perfurocortantes imediatamente em coletor rígido identificado até o limite indicado, sem reencapar agulhas, utilizando EPIs.',
        'Descartar tubos com sangue total diretamente no lixo reciclável comum.',
        'Realizar pipetagem por sucção oral quando o micropipetador estiver descalibrado.',
      ],
    },
    {
      q: `Na rotina técnica de ${discipline.title}, como devem ser seguidos os Procedimentos Operacionais Padrão (POPs)?`,
      opts: [
        'Como documentos padronizados e atualizados que asseguram reprodutibilidade analítica e conformidade regulatória (RDC ANVISA).',
        'Apenas como textos opcionais consultados em caso de auditoria externa.',
        'Substituindo as instruções do fabricante de reagentes por estimativas visuais.',
        'Alterando tempos de incubação livremente conforme o volume da demanda do dia.',
      ],
    },
    {
      q: `Durante o controle interno da qualidade (CIQ) relacionado a ${discipline.code}, qual é a ação imediata diante de violação de regra de controle (ex.: desvio sistemático)?`,
      opts: [
        'Liberar os laudos normalmente e investigar apenas no mês seguinte.',
        'Suspender a liberação da rotina afetada, investigar reagentes/calibração/equipamento e registrar ação corretiva.',
        'Apagar o ponto fora do gráfico de Levey-Jennings para manter a média.',
        'Repetir o controle sem verificar validade dos calibradores até passar por acaso.',
      ],
    },
    {
      q: `No contexto de ${discipline.summary.slice(0, 60)}..., qual cuidado preserva a integridade da amostra biológica?`,
      opts: [
        'Observar o anticoagulante correto, proporção sangue/aditivo, homogeneização suave por inversão e prazo/temperatura de transporte.',
        'Agitar vigorosamente os tubos com sangue total para acelerar a coagulação.',
        'Expor amostras sensíveis à luz diretamente ao sol antes da análise.',
        'Congelar sangue total em tubo com EDTA destinado à contagem hematológica.',
      ],
    },
    {
      q: `Em relação à ética profissional e proteção de dados clínicos (LGPD) em ${discipline.code}, qual postura é obrigatória para o técnico em Análises Clínicas?`,
      opts: [
        'Comentar resultados de exames positivos em áreas comuns do laboratório ou redes sociais.',
        'Manter sigilo absoluto sobre resultados, diagnósticos e dados pessoais sensíveis, restringindo o acesso ao sistema autorizado.',
        'Entregar laudos impressos a terceiros sem documento de autorização ou conferência.',
        'Compartilhar senha pessoal de acesso ao LIS com estagiários recém-chegados.',
      ],
    },
    {
      q: `Sobre a calibração, manutenção preventiva e verificação de equipamentos em ${discipline.title}, qual afirmação é verdadeira?`,
      opts: [
        'Centrífugas, micropipetas e analisadores devem possuir registros periódicos de calibração e verificação funcional rastreáveis.',
        'Equipamentos automatizados dispensam qualquer verificação diária ou controle de qualidade.',
        'A limpeza de bancadas pode ser feita apenas com água destilada após derramamento biológico.',
        'Termômetros de geladeiras de reagentes não precisam de registro diário de temperatura mínima e máxima.',
      ],
    },
    {
      q: `Qual indicador evidencia integração adequada entre as fases pré-analítica, analítica e pós-analítica em ${discipline.title}?`,
      opts: [
        'Amostra corretamente coletada e conservada, ensaio validado por controles de qualidade e laudo emitido sem erros de transcrição.',
        'Redução do tempo de centrifugação pela metade sem validação técnica.',
        'Liberação automática de valores críticos sem notificação imediata à equipe médica.',
        'Reaproveitamento de ponteiras descartáveis em ensaios sorológicos distintos.',
      ],
    },
    {
      q: `Qual é a regra de carga horária e organização documental aplicada a este componente (${discipline.code}) no Pré-Curso CAMPUS IA?`,
      opts: [
        'Carga horária oficial completa da matriz CETAM aplicada diretamente sem distinção.',
        'Carga horária padronizada de 10 horas no pré-curso preparatório, preservando a matriz CETAM apenas como referência documental.',
        'Carga horária variável sem relação com o número de disciplinas.',
        'Componente opcional sem avaliação final ou registro no histórico.',
      ],
    },
    {
      q: `Qual critério acadêmico é obrigatório para aprovação na Avaliação Final do componente ${discipline.code}?`,
      opts: [
        'Obtenção de nota igual ou superior a 7,0 (70% de aproveitamento) calculada pelo sistema no backend.',
        'Apenas acessar a página inicial da disciplina sem responder às questões.',
        'Acertar somente 1 das 10 questões objetivas apresentadas.',
        'Solicitar aprovação informal sem conclusão das etapas de estudo.',
      ],
    },
  ];

  const aiTemplates = [
    {
      q: `Em ${discipline.title}, qual é o princípio orientador fundamental para assegurar a reprodutibilidade dos experimentos?`,
      opts: [
        'Execução em notebooks locais sem controle de versão ou dependências.',
        'Versionamento estrito do código, sementes aleatórias (seeds), dados e ambientes de execução isolados.',
        'Armazenamento dos modelos apenas na memória RAM sem serialização.',
        'Utilização exclusiva de bibliotecas sem documentação técnica.',
      ],
    },
    {
      q: `Considerando as competências de ${discipline.code}, como a validação cruzada contribui para a robustez de modelos?`,
      opts: [
        'Aumenta o risco de vazamento de dados (data leakage) em todas as partições.',
        'Garante que os hiperparâmetros sejam selecionados aleatoriamente em produção.',
        'Permite estimar a capacidade de generalização do modelo e mitigar o sobreajuste (overfitting).',
        'Substitui a necessidade de métricas de avaliação quantitativas.',
      ],
    },
    {
      q: `Na arquitetura de software e dados para ${discipline.title}, qual é o papel das restrições de integridade referencial?`,
      opts: [
        'Garantir a consistência lógica entre entidades relacionadas, impedindo registros órfãos.',
        'Desabilitar índices de busca para acelerar comandos SELECT.',
        'Impedir que qualquer usuário autenticado leia os dados de suas próprias sessões.',
        'Executar migrações assíncronas sem transações ACID.',
      ],
    },
    {
      q: `No desenvolvimento com foco em ${discipline.summary.slice(0, 50)}..., qual prática de segurança deve ser observada?`,
      opts: [
        'Inserir chaves secretas de APIs nos arquivos JavaScript públicos do frontend.',
        'Isolar segredos em variáveis de ambiente acessíveis unicamente pelo backend e proteger endpoints com autenticação e rate limiting.',
        'Confiar exclusivamente no navegador do cliente para validar autorizações de acesso.',
        'Registrar senhas e tokens de autenticação em texto claro nos logs do sistema.',
      ],
    },
    {
      q: `Qual é o impacto ético e de governança mais relevante abordado no percurso formativo de ${discipline.code}?`,
      opts: [
        'A detecção e mitigação de vieses algorítmicos em conjuntos de dados e a conformidade com a LGPD.',
        'A priorização da velocidade de inferência sobre qualquer consideração de privacidade.',
        'A eliminação de auditorias humanas em decisões críticas de sistemas de IA.',
        'A recusa em documentar limitações ou margens de erro de modelos automatizados.',
      ],
    },
    {
      q: `Durante o ciclo de vida de modelos em ${discipline.title}, o que caracteriza o fenômeno de data drift?`,
      opts: [
        'A alteração da distribuição estatística dos dados de entrada em produção em relação aos dados de treino.',
        'A perda física de conexão de rede com o banco de dados relacional.',
        'O aumento instantâneo do tamanho do arquivo de pesos da rede neural.',
        'O cancelamento automático de assinaturas de cookies de sessão.',
      ],
    },
    {
      q: `No contexto de ${discipline.title}, qual estratégia técnica otimiza o tempo de resposta em consultas complexas?`,
      opts: [
        'Criação de índices B-tree nos campos frequentemente filtrados e análise de planos de execução (EXPLAIN).',
        'Remoção de todas as chaves primárias e chaves estrangeiras da base de dados.',
        'Execução de varredura completa da tabela (Seq Scan) para todas as requisições.',
        'Transferência de toda a lógica relacional para o frontend.',
      ],
    },
    {
      q: `Ao projetar pipelines de dados e IA em ${discipline.code}, qual é a finalidade de contêineres e imagens Docker?`,
      opts: [
        'Empacotar aplicação, bibliotecas e dependências de sistema em um ambiente padronizado e portável.',
        'Substituir completamente o banco de dados PostgreSQL em produção.',
        'Aumentar o acoplamento do sistema ao hardware específico da máquina de desenvolvimento.',
        'Eliminar a necessidade de testes de unidade e integração.',
      ],
    },
    {
      q: `Em ambientes de produção no Render.com, como deve ser gerenciada a persistência de arquivos gerados pela aplicação?`,
      opts: [
        'Gravando diretamente no sistema de arquivos local da instância efêmera sem volumes.',
        'Utilizando discos persistentes montados (Render Persistent Disk) ou Object Storage (S3/GCS/R2) com URLs controladas.',
        'Armazenando arquivos binários pesados como strings no localStorage do navegador.',
        'Descartando qualquer arquivo ao término de cada requisição HTTP.',
      ],
    },
    {
      q: `Qual critério acadêmico é obrigatório para aprovação nesta Avaliação Final do componente ${discipline.code}?`,
      opts: [
        'Obtenção de nota igual ou superior a 7,0 (70% de aproveitamento) calculada estritamente pelo backend.',
        'Apenas visualização das questões sem submissão de respostas.',
        'Acerto de pelo menos 1 questão das 10 apresentadas.',
        'Solicitação verbal ao assistente de inteligência artificial.',
      ],
    },
  ];

  const questionTemplates = isClinical
    ? clinicalTemplates
    : isHR
      ? hrTemplates
      : isTourism
        ? tourismTemplates
        : isInformatica
          ? informaticaTemplates
          : isJogosDigitais
            ? jogosDigitaisTemplates
            : aiTemplates;

  for (let i = 0; i < 10; i++) {
    const item = questionTemplates[i];
    questions.push({
      id: `${discipline.id}-final-q${i + 1}`,
      disciplineId: discipline.id,
      questionNumber: i + 1,
      question: `${i + 1}. ${item.q}`,
      options: item.opts,
    });
  }

  return questions;
}
