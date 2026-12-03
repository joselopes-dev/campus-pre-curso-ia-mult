import { Course, Module, Discipline } from '../types/index.ts';

export const INFORMATICA_COURSE_ID = 'curso-informatica';
export const INFORMATICA_DISCIPLINE_HOURS = 10;

export const INFORMATICA_COURSE: Course = {
  id: INFORMATICA_COURSE_ID,
  slug: 'informatica',
  title: 'Técnico de Nível Médio em Informática — Pré-Curso CAMPUS IA',
  shortTitle: 'Técnico em Informática',
  badge: 'INFO',
  description:
    'Pré-curso preparatório em 3 módulos com 20 componentes curriculares de 10 horas cada (200 horas na CAMPUS IA; referência curricular oficial de 1.200 horas), abrangendo suporte, sistemas operacionais, lógica, Python, redes, bancos de dados, desenvolvimento web, testes, IoT e IA.',
  accentColor: 'violet',
  officialMatrixReference:
    'Matriz Curricular CETAM — Curso Técnico de Nível Médio em Informática (1.200 horas totais na matriz oficial: 400h no Módulo I, 400h no Módulo II e 400h no Módulo III, preservadas exclusivamente como referência curricular; carga horária na CAMPUS IA padronizada em 10h por componente, totalizando 200 horas).',
  disciplineHours: INFORMATICA_DISCIPLINE_HOURS,
  isActive: true,
  order: 5,
};

export const INFORMATICA_MODULES: Module[] = [
  {
    id: 1,
    courseId: INFORMATICA_COURSE_ID,
    code: 'MOD-I-INFO',
    title: 'Módulo I',
    subtitle: 'Fundamentos da informática, ética, sistemas operacionais, lógica, manutenção, metodologia e prática I',
    total_hours: 70, // Calculado dinamicamente: 7 componentes x 10h (referência oficial da matriz: 400h)
    description:
      '7 componentes curriculares (70h na CAMPUS IA; carga horária oficial da matriz: 400h como referência curricular). Base em arquitetura, sistemas operacionais, lógica de programação, suporte técnico e prática supervisionada I.',
    order: 1,
    isSingleStage: false,
  },
  {
    id: 2,
    courseId: INFORMATICA_COURSE_ID,
    code: 'MOD-II-INFO',
    title: 'Módulo II',
    subtitle: 'Python, Banco de Dados I, equipamentos/segurança de redes, protocolos, serviços em redes e prática II',
    total_hours: 60, // Calculado dinamicamente: 6 componentes x 10h (referência oficial da matriz: 400h)
    description:
      '6 componentes curriculares (60h na CAMPUS IA; carga horária oficial da matriz: 400h como referência curricular). Programação em Python, modelagem relacional/SQL, infraestrutura, protocolos, serviços de rede e prática supervisionada II.',
    order: 2,
    isSingleStage: false,
  },
  {
    id: 3,
    courseId: INFORMATICA_COURSE_ID,
    code: 'MOD-III-INFO',
    title: 'Módulo III',
    subtitle: 'Help-Desk/Service-Desk, IA aplicada, Banco de Dados II, Desenvolvimento Web, QA/Testes, IoT e prática III',
    total_hours: 70, // Calculado dinamicamente: 7 componentes x 10h (referência oficial da matriz: 400h)
    description:
      '7 componentes curriculares (70h na CAMPUS IA; carga horária oficial da matriz: 400h como referência curricular). Gestão de suporte, IA aplicada, bancos avançados, web full-stack, qualidade de software, IoT e prática supervisionada III.',
    order: 3,
    isSingleStage: false,
  },
];

export const INFORMATICA_DISCIPLINES: Discipline[] = [
  // =====================================================================
  // MÓDULO I (7 componentes curriculares x 10h = 70 horas | Matriz oficial: 400h)
  // =====================================================================
  {
    id: 'info-disc-01',
    courseId: INFORMATICA_COURSE_ID,
    order: 1,
    code: 'TI-101',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Fundamentos da Informática',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Evolução da computação, arquitetura de Von Neumann, representação binária e hexadecimal, hardware/software, sistemas de numeração, redes básicas, computação em nuvem e segurança digital.',
    competencies: [
      'Compreender a arquitetura funcional dos computadores (UCP, memória principal, armazenamento e E/S)',
      'Converter e interpretar representações binárias, octais, hexadecimais e unidades de medida de dados',
      'Diferenciar software básico, utilitário e aplicativo em contextos pessoais e corporativos',
    ],
    localMaterialPath: '/cursos/informatica/modulo-1/01-fundamentos-informatica',
    totalLessons: 1,
  },
  {
    id: 'info-disc-02',
    courseId: INFORMATICA_COURSE_ID,
    order: 2,
    code: 'TI-102',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Relações Interpessoais e Ética Profissional',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Comunicação assertiva em equipes de TI, trabalho colaborativo, postura ética diante de dados confidenciais, propriedade intelectual, LGPD aplicada à tecnologia e responsabilidade socioambiental.',
    competencies: [
      'Praticar comunicação empática, escuta ativa e colaboração com usuários e equipes técnicas',
      'Aplicar princípios éticos, sigilo de informações e conformidade com a LGPD no exercício profissional',
      'Gerenciar conflitos e demandas de atendimento com postura respeitosa e inclusiva',
    ],
    localMaterialPath: '/cursos/informatica/modulo-1/02-relacoes-etica-profissional',
    totalLessons: 1,
  },
  {
    id: 'info-disc-03',
    courseId: INFORMATICA_COURSE_ID,
    order: 3,
    code: 'TI-103',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Fundamentos de Sistemas Operacionais',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Funções do kernel, gerenciamento de processos e threads, escalonamento de CPU, memória virtual, sistemas de arquivos (NTFS, ext4), permissões, administração Windows/Linux via CLI e virtualização.',
    competencies: [
      'Explicar o papel do sistema operacional na gerência de CPU, memória, dispositivos e arquivos',
      'Operar comandos essenciais de terminal Linux e Windows PowerShell para inspeção e permissões',
      'Configurar máquinas virtuais e analisar consumo de processos e recursos do sistema',
    ],
    localMaterialPath: '/cursos/informatica/modulo-1/03-fundamentos-sistemas-operacionais',
    totalLessons: 1,
  },
  {
    id: 'info-disc-04',
    courseId: INFORMATICA_COURSE_ID,
    order: 4,
    code: 'TI-104',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Lógica de Programação e Algoritmos',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Pensamento computacional, fluxogramas e pseudocódigo, variáveis, operadores lógicos e relacionais, estruturas condicionais e de repetição, vetores, matrizes, funções e depuração passo a passo.',
    competencies: [
      'Construir algoritmos estruturados utilizando entrada, processamento e saída com teste de mesa',
      'Aplicar desvios condicionais, laços de repetição, vetores e matrizes na resolução de problemas',
      'Modularizar soluções em sub-rotinas e funções reutilizáveis com clareza lógica',
    ],
    localMaterialPath: '/cursos/informatica/modulo-1/04-logica-programacao-algoritmos',
    totalLessons: 1,
  },
  {
    id: 'info-disc-05',
    courseId: INFORMATICA_COURSE_ID,
    order: 5,
    code: 'TI-105',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Suporte e Manutenção de Computadores',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Componentes internos (placa-mãe, CPU, RAM, SSD/NVMe, fontes ATX), proteção contra ESD, montagem e desmontagem, BIOS/UEFI, diagnóstico de falhas (POST/bips), manutenção preventiva e corretiva.',
    competencies: [
      'Diagnosticar falhas de hardware e software aplicando testes sistemáticos e leitura de códigos POST',
      'Realizar montagem, limpeza técnica, troca de pasta térmica e upgrades com proteção antiestática (ESD)',
      'Executar instalação de sistemas operacionais, drivers, backup e rotinas de manutenção preventiva',
    ],
    localMaterialPath: '/cursos/informatica/modulo-1/05-suporte-manutencao-computadores',
    totalLessons: 1,
  },
  {
    id: 'info-disc-06',
    courseId: INFORMATICA_COURSE_ID,
    order: 6,
    code: 'TI-106',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Metodologia para Elaboração de Projetos Técnicos',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Planejamento e estruturação de projetos técnicos em TI, definição de escopo, justificativa e cronograma, normas ABNT, levantamento de requisitos, documentação técnica e apresentação de resultados.',
    competencies: [
      'Estruturar projetos técnicos com problema, objetivos, metodologia, cronograma e referências ABNT',
      'Documentar especificações técnicas, orçamentos de hardware/software e análise de viabilidade',
      'Comunicar soluções tecnológicas por meio de relatórios claros e apresentações estruturadas',
    ],
    localMaterialPath: '/cursos/informatica/modulo-1/06-metodologia-projetos-tecnicos',
    totalLessons: 1,
  },
  {
    id: 'info-disc-07',
    courseId: INFORMATICA_COURSE_ID,
    order: 7,
    code: 'TI-107',
    moduleId: 1,
    moduleTitle: 'Módulo I',
    title: 'Prática Profissional Supervisionada I',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Integração prática dos conteúdos do Módulo I: diagnóstico e manutenção de estações de trabalho, configuração de sistema operacional, atendimento técnico ético e entrega de relatório técnico documentado.',
    competencies: [
      'Executar procedimentos supervisionados de montagem, formatação, backup e validação de estações',
      'Aplicar algoritmos simples de automação e organização de ordens de serviço técnicas',
      'Registrar evidências, checklists e lições aprendidas em relatório técnico padronizado',
    ],
    localMaterialPath: '/cursos/informatica/modulo-1/07-pratica-supervisionada-1',
    totalLessons: 1,
  },

  // =====================================================================
  // MÓDULO II (6 componentes curriculares x 10h = 60 horas | Matriz oficial: 400h)
  // =====================================================================
  {
    id: 'info-disc-08',
    courseId: INFORMATICA_COURSE_ID,
    order: 8,
    code: 'TI-201',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Linguagem de Programação (Python)',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Sintaxe Python 3, tipagem dinâmica, listas, tuplas, conjuntos e dicionários, funções, módulos, manipulação de arquivos e JSON, tratamento de exceções e introdução à Programação Orientada a Objetos.',
    competencies: [
      'Desenvolver scripts e aplicações modulares em Python 3 utilizando estruturas nativas de dados',
      'Implementar leitura/escrita de arquivos CSV/JSON e tratamento seguro de exceções',
      'Aplicar classes, objetos e encapsulamento na resolução de problemas técnicos de informática',
    ],
    localMaterialPath: '/cursos/informatica/modulo-2/08-linguagem-programacao-python',
    totalLessons: 1,
  },
  {
    id: 'info-disc-09',
    courseId: INFORMATICA_COURSE_ID,
    order: 9,
    code: 'TI-202',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Banco de Dados I',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Conceitos de SGBD, modelagem conceitual (DER/MER), modelo relacional, normalização (1FN, 2FN, 3FN), chaves primárias e estrangeiras, e linguagem SQL fundamental (DDL e DML: CREATE, INSERT, SELECT, UPDATE, DELETE).',
    competencies: [
      'Elaborar diagramas Entidade-Relacionamento e convertê-los em tabelas relacionais normalizadas',
      'Definir restrições de integridade (PK, FK, NOT NULL, UNIQUE) via SQL DDL',
      'Construir consultas e manipulações de dados com filtros, ordenações e junções básicas (JOIN)',
    ],
    localMaterialPath: '/cursos/informatica/modulo-2/09-banco-dados-1',
    totalLessons: 1,
  },
  {
    id: 'info-disc-10',
    courseId: INFORMATICA_COURSE_ID,
    order: 10,
    code: 'TI-203',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Equipamentos, Padrões e Segurança de Redes de Computadores',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Meios físicos (UTP Cat5e/Cat6, fibra óptica, Wi-Fi), padrão TIA/EIA-568, switches, roteadores, access points, firewalls, VLANs, criptografia sem fio (WPA3), controle de acesso e políticas de segurança em redes.',
    competencies: [
      'Identificar funções de switches, roteadores, patch panels e padrões de cabeamento estruturado',
      'Aplicar boas práticas de segmentação de rede, segurança física/lógica e proteção contra ameaças comuns',
      'Diagnosticar enlaces físicos e parâmetros essenciais de conectividade segura em redes locais',
    ],
    localMaterialPath: '/cursos/informatica/modulo-2/10-equipamentos-padroes-seguranca-redes',
    totalLessons: 1,
  },
  {
    id: 'info-disc-11',
    courseId: INFORMATICA_COURSE_ID,
    order: 11,
    code: 'TI-204',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Protocolos de Redes de Computadores',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Modelos OSI e TCP/IP, encapsulamento, endereçamento IPv4 e IPv6, máscaras e sub-redes CIDR, ARP, ICMP, TCP versus UDP, portas lógicas e ferramentas de diagnóstico (ping, traceroute, ip/ss, nslookup).',
    competencies: [
      'Correlacionar camadas dos modelos OSI e TCP/IP aos respectivos protocolos e unidades de dados',
      'Calcular endereços de rede, broadcast e faixas de hosts em sub-redes IPv4 CIDR',
      'Utilizar utilitários de diagnóstico de rede para identificar falhas de roteamento e conectividade',
    ],
    localMaterialPath: '/cursos/informatica/modulo-2/11-protocolos-redes-computadores',
    totalLessons: 1,
  },
  {
    id: 'info-disc-12',
    courseId: INFORMATICA_COURSE_ID,
    order: 12,
    code: 'TI-205',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Serviços em Redes',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Configuração e funcionamento de serviços essenciais: DHCP, DNS, HTTP/HTTPS, SSH, FTP/SFTP, compartilhamento de arquivos (SMB/NFS), serviço de diretório e controle de logs em servidores Linux/Windows.',
    competencies: [
      'Configurar e testar serviços fundamentais de rede como DHCP (concessão IP) e DNS (resolução de nomes)',
      'Administrar acesso remoto seguro via SSH e publicação básica de serviços web HTTP/HTTPS',
      'Inspecionar registros de logs e verificar disponibilidade e portas de serviços em rede',
    ],
    localMaterialPath: '/cursos/informatica/modulo-2/12-servicos-em-redes',
    totalLessons: 1,
  },
  {
    id: 'info-disc-13',
    courseId: INFORMATICA_COURSE_ID,
    order: 13,
    code: 'TI-206',
    moduleId: 2,
    moduleTitle: 'Módulo II',
    title: 'Prática Profissional Supervisionada II',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Projeto prático integrador do Módulo II: modelagem e implementação de banco de dados relacional com scripts Python conectados à infraestrutura de rede local e serviços configurados com documentação.',
    competencies: [
      'Integrar aplicação Python com persistência relacional em ambiente de rede configurado',
      'Validar endereçamento IP, resolução DNS, segurança básica e acesso controlado aos serviços',
      'Produzir documentação técnica completa de topologia, esquema de dados e testes executados',
    ],
    localMaterialPath: '/cursos/informatica/modulo-2/13-pratica-supervisionada-2',
    totalLessons: 1,
  },

  // =====================================================================
  // MÓDULO III (7 componentes curriculares x 10h = 70 horas | Matriz oficial: 400h)
  // =====================================================================
  {
    id: 'info-disc-14',
    courseId: INFORMATICA_COURSE_ID,
    order: 14,
    code: 'TI-301',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Gestão de Help-Desk e Service-Desk',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Diferença entre Help-Desk e Service-Desk, boas práticas ITIL, ciclo de vida de incidentes e requisições, níveis de atendimento (N1/N2/N3), SLA, base de conhecimento e indicadores de suporte técnico.',
    competencies: [
      'Classificar, priorizar e escalonar chamados técnicos de acordo com impacto, urgência e SLA',
      'Diferenciar incidente, problema e requisição de serviço segundo práticas ITIL',
      'Elaborar artigos de base de conhecimento e analisar métricas como MTTR e satisfação do usuário',
    ],
    localMaterialPath: '/cursos/informatica/modulo-3/14-gestao-help-desk-service-desk',
    totalLessons: 1,
  },
  {
    id: 'info-disc-15',
    courseId: INFORMATICA_COURSE_ID,
    order: 15,
    code: 'TI-302',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'IA aplicada ao Suporte e Desenvolvimento',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Uso prático e responsável de IA generativa e assistentes de código no dia a dia de TI: engenharia de prompts técnicos, triagem assistida de chamados, geração de scripts, revisão de código, RAG e segurança/LGPD.',
    competencies: [
      'Formular prompts estruturados para diagnóstico técnico, documentação e geração assistida de código',
      'Aplicar técnicas de validação humana para evitar alucinações, falhas de segurança e vazamento de dados',
      'Compreender arquiteturas RAG na consulta a bases de conhecimento de suporte técnico',
    ],
    localMaterialPath: '/cursos/informatica/modulo-3/15-ia-suporte-desenvolvimento',
    totalLessons: 1,
  },
  {
    id: 'info-disc-16',
    courseId: INFORMATICA_COURSE_ID,
    order: 16,
    code: 'TI-303',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Banco de Dados II',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Consultas SQL avançadas (JOINs múltiplos, agregações, subqueries, CTEs), views, índices e planos de execução, transações ACID, procedimentos armazenados, triggers, backup/restore e introdução a NoSQL.',
    competencies: [
      'Escrever consultas analíticas com agregações, subconsultas e junções complexas com clareza',
      'Otimizar desempenho de consultas usando índices apropriados e análise de planos de execução',
      'Gerenciar transações ACID, rotinas de backup/restore e distinguir cenários relacionais e NoSQL',
    ],
    localMaterialPath: '/cursos/informatica/modulo-3/16-banco-dados-2',
    totalLessons: 1,
  },
  {
    id: 'info-disc-17',
    courseId: INFORMATICA_COURSE_ID,
    order: 17,
    code: 'TI-304',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Desenvolvimento Web',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Fundamentos da Web (HTTP, cliente-servidor), HTML5 semântico e acessível, CSS3 responsivo (Flexbox/Grid), JavaScript moderno (DOM, Fetch API), APIs REST em JSON, validação e boas práticas de segurança web.',
    competencies: [
      'Construir páginas responsivas e acessíveis utilizando HTML5 semântico e CSS3 moderno',
      'Implementar interatividade no frontend com JavaScript, manipulação do DOM e consumo de APIs REST',
      'Aplicar medidas essenciais de segurança web no tratamento de entradas e comunicação cliente-servidor',
    ],
    localMaterialPath: '/cursos/informatica/modulo-3/17-desenvolvimento-web',
    totalLessons: 1,
  },
  {
    id: 'info-disc-18',
    courseId: INFORMATICA_COURSE_ID,
    order: 18,
    code: 'TI-305',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Qualidade e Teste de Software',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Conceitos de qualidade de software, pirâmide de testes, testes unitários, de integração e de sistema, técnicas de caixa-preta e caixa-branca, casos de teste, reporte de bugs e automação com Python/pytest.',
    competencies: [
      'Elaborar planos e casos de teste funcionais (particionamento de equivalência e valores-limite)',
      'Implementar testes unitários automatizados e validar comportamentos esperados e casos de erro',
      'Registrar defeitos (bugs) com passos de reprodução, evidências, severidade e prioridade',
    ],
    localMaterialPath: '/cursos/informatica/modulo-3/18-qualidade-teste-software',
    totalLessons: 1,
  },
  {
    id: 'info-disc-19',
    courseId: INFORMATICA_COURSE_ID,
    order: 19,
    code: 'TI-306',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Introdução à Internet das Coisas (IoT)',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Arquitetura IoT (camadas de sensoriamento, rede, processamento e aplicação), microcontroladores (ESP32/Arduino), sensores e atuadores, protocolos leves (MQTT, HTTP), telemetria em nuvem e segurança em dispositivos IoT.',
    competencies: [
      'Compreender o fluxo ponta a ponta entre sensores, microcontroladores, rede e aplicações em nuvem',
      'Modelar comunicação publish/subscribe via protocolo MQTT para coleta de telemetria',
      'Identificar vulnerabilidades típicas em dispositivos IoT e aplicar medidas básicas de proteção',
    ],
    localMaterialPath: '/cursos/informatica/modulo-3/19-introducao-iot',
    totalLessons: 1,
  },
  {
    id: 'info-disc-20',
    courseId: INFORMATICA_COURSE_ID,
    order: 20,
    code: 'TI-307',
    moduleId: 3,
    moduleTitle: 'Módulo III',
    title: 'Prática Profissional Supervisionada III',
    hours: INFORMATICA_DISCIPLINE_HOURS,
    summary:
      'Projeto integrador final do pré-curso de Informática: concepção, desenvolvimento e testes de solução tecnológica completa integrando interface web, banco de dados, rede/IoT, apoio de IA e gestão de suporte.',
    competencies: [
      'Integrar desenvolvimento web, banco de dados, testes automatizados e conectividade em projeto aplicado',
      'Aplicar critérios de qualidade, segurança, acessibilidade e documentação técnica final',
      'Apresentar e defender a solução desenvolvida seguindo os padrões do pré-curso CAMPUS IA (200h)',
    ],
    localMaterialPath: '/cursos/informatica/modulo-3/20-pratica-supervisionada-3',
    totalLessons: 1,
  },
];
