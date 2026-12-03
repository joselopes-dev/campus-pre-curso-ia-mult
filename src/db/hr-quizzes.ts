import type { FixationQuizData } from './fixation-quizzes.ts';

export const HR_FIXATION_QUIZZES: Record<string, FixationQuizData> = {
  'rh-disc-01': {
    disciplineId: 'rh-disc-01',
    disciplineCode: 'RH-101',
    lessonId: 'rh-disc-01-aula-1',
    lessonTitle: 'Aula 01: Fundamentos da Administração e Subsistemas de RH',
    questions: [
      {
        question: '1. Qual característica diferencia a Gestão Estratégica de Pessoas do modelo tradicional exclusivamente burocrático de Departamento Pessoal?',
        options: [
          'Atuar apenas no arquivamento de folhas de ponto sem diálogo com outras áreas.',
          'Alinhar políticas de recrutamento, desenvolvimento e retenção aos objetivos estratégicos da organização e ao bem-estar dos trabalhadores.',
          'Substituir o cumprimento da legislação trabalhista por decisões informais.',
        ],
      },
      {
        question: '2. Na administração organizacional, quais são as quatro funções clássicas do processo administrativo aplicadas também à gestão de RH?',
        options: [
          'Planejar, Organizar, Dirigir e Controlar.',
          'Contratar, Demitir, Arquivar e Imprimir.',
          'Improvisar, Isolar, Repetir e Ignorar.',
        ],
      },
      {
        question: '3. Qual subsistema de Recursos Humanos é responsável por integrar novos colaboradores e desenvolver competências alinhadas às metas?',
        options: [
          'Apenas o controle de portaria.',
          'Treinamento, Desenvolvimento e Gestão de Talentos.',
          'Exclusivamente a contabilidade fiscal.',
        ],
      },
    ],
    correctAnswers: [1, 0, 1],
    explanation: 'A Gestão de Pessoas integra as funções administrativas aos subsistemas estratégicos de RH, conectando metas organizacionais e desenvolvimento humano.',
  },
  'rh-disc-02': {
    disciplineId: 'rh-disc-02',
    disciplineCode: 'RH-102',
    lessonId: 'rh-disc-02-aula-1',
    lessonTitle: 'Aula 01: Comunicação Organizacional e Mediação de Conflitos',
    questions: [
      {
        question: '1. Na Comunicação Não Violenta (CNV) aplicada à gestão de conflitos no trabalho, qual é a postura recomendada ao dar feedback?',
        options: [
          'Rotular a personalidade do colega diante de toda a equipe.',
          'Descrever fatos observáveis, expressar impactos objetivos e pactuar encaminhamentos respeitosos.',
          'Evitar qualquer conversa e acumular tensões sem registro.',
        ],
      },
      {
        question: '2. O que caracteriza a escuta ativa durante uma mediação conduzida pelo profissional de RH?',
        options: [
          'Prestar atenção plena sem interrupções prematuras, validar a compreensão dos pontos e fazer perguntas esclarecedoras.',
          'Interromper o interlocutor antes de concluir sua fala para impor uma decisão imediata.',
          'Responder mensagens no celular enquanto o colaborador relata o problema.',
        ],
      },
      {
        question: '3. Qual é o benefício da comunicação interna transparente em processos de mudança organizacional?',
        options: [
          'Reduzir ruídos, boatos e insegurança, fortalecendo a confiança e o engajamento das equipes.',
          'Aumentar conflitos por falta de alinhamento de informações.',
          'Eliminar a necessidade de canais oficiais de comunicação.',
        ],
      },
    ],
    correctAnswers: [1, 0, 0],
    explanation: 'A comunicação assertiva baseada em fatos, escuta ativa e transparência reduz ruídos e transforma conflitos em oportunidades de melhoria.',
  },
  'rh-disc-03': {
    disciplineId: 'rh-disc-03',
    disciplineCode: 'RH-103',
    lessonId: 'rh-disc-03-aula-1',
    lessonTitle: 'Aula 01: Diversidade, Equidade e Cultura Organizacional',
    questions: [
      {
        question: '1. Como se diferenciam os conceitos de Diversidade, Equidade e Inclusão (DE&I) nas organizações?',
        options: [
          'Diversidade refere-se à pluralidade de perfis; equidade garante condições justas considerando barreiras distintas; inclusão promove pertencimento e respeito.',
          'Todos significam exatamente a mesma coisa e dispensam adaptações de acessibilidade.',
          'Equidade significa aplicar regras que favoreçam apenas um grupo específico sem critérios.',
        ],
      },
      {
        question: '2. Para que serve uma pesquisa de clima organizacional estruturada pelo setor de RH?',
        options: [
          'Para identificar percepções sobre ambiente de trabalho, liderança, comunicação e bem-estar, orientando planos de ação.',
          'Para punir colaboradores que registraram críticas construtivas.',
          'Para substituir o pagamento de salários.',
        ],
      },
      {
        question: '3. Qual conduta do RH contribui para prevenir assédio moral e discriminação no trabalho?',
        options: [
          'Manter canais de denúncia sigilosos, código de conduta claro, treinamentos contínuos e apuração imparcial.',
          'Ignorar relatos informais para evitar registros internos.',
          'Restringir oportunidades profissionais com base em estereótipos pessoais.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'Cultura saudável e políticas de DE&I combinam equidade de condições, escuta de clima organizacional e canais seguros de integridade.',
  },
  'rh-disc-04': {
    disciplineId: 'rh-disc-04',
    disciplineCode: 'RH-104',
    lessonId: 'rh-disc-04-aula-1',
    lessonTitle: 'Aula 01: Legislação Trabalhista e Relações Sindicais',
    questions: [
      {
        question: '1. Sobre a relação entre normas trabalhistas e acordos/convenções coletivas, é correto afirmar que:',
        options: [
          'Instrumentos coletivos firmados com participação sindical podem estabelecer condições específicas respeitando os limites constitucionais e legais.',
          'Acordos individuais dispensam totalmente a observância da CLT e da Constituição.',
          'Relações sindicais não possuem papel na negociação de jornada ou benefícios.',
        ],
      },
      {
        question: '2. Por que a Lei Geral de Proteção de Dados (LGPD) impacta diretamente as rotinas de RH e Departamento Pessoal?',
        options: [
          'Porque prontuários, atestados médicos, dados bancários e currículos contêm dados pessoais e sensíveis que exigem finalidade, segurança e sigilo.',
          'Porque apenas empresas de tecnologia precisam proteger dados de funcionários.',
          'Porque proíbe o registro legal de admissões no eSocial.',
        ],
      },
      {
        question: '3. Qual cuidado é essencial na gestão da jornada de trabalho e banco de horas?',
        options: [
          'Assegurar registro fidedigno de ponto, respeito aos intervalos legais e formalização prévia das regras de compensação.',
          'Permitir marcação retroativa arbitrária sem ciência do trabalhador.',
          'Suprimir intervalos intrajornada sem previsão legal ou compensação.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'A atuação conforme em legislação trabalhista exige respeito à CLT, aos instrumentos coletivos sindicais e à proteção de dados dos trabalhadores.',
  },
  'rh-disc-05': {
    disciplineId: 'rh-disc-05',
    disciplineCode: 'RH-105',
    lessonId: 'rh-disc-05-aula-1',
    lessonTitle: 'Aula 01: Processos Administrativos e Departamento Pessoal',
    questions: [
      {
        question: '1. Qual etapa deve ocorrer antes do início efetivo das atividades de um novo colaborador contratado pela CLT?',
        options: [
          'Conferência documental, realização do exame médico admissional (ASO) e envio do registro prévio ao eSocial.',
          'Aguardar três meses para solicitar os documentos admissionais.',
          'Realizar o pagamento do primeiro salário sem cadastro funcional.',
        ],
      },
      {
        question: '2. Na rotina de folha de pagamento, o que compõe a conferência básica antes do fechamento?',
        options: [
          'Validação de dias trabalhados, horas extras, faltas justificadas, adicionais, benefícios e incidências de INSS, IRRF e FGTS.',
          'Aplicação de descontos aleatórios sem base legal ou comprovante.',
          'Omissão de férias vencidas e rescisões programadas.',
        ],
      },
      {
        question: '3. Qual é a principal função do eSocial para o Departamento Pessoal?',
        options: [
          'Unificar e padronizar o envio digital das informações trabalhistas, previdenciárias e fiscais aos órgãos governamentais.',
          'Substituir o exame médico ocupacional presencial.',
          'Eliminar a necessidade de guarda organizada de comprovantes.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'Processos administrativos seguros no DP garantem registro prévio regular, conferência rigorosa da folha e conformidade no eSocial.',
  },
  'rh-disc-06': {
    disciplineId: 'rh-disc-06',
    disciplineCode: 'RH-106',
    lessonId: 'rh-disc-06-aula-1',
    lessonTitle: 'Aula 01: Informática Aplicada aos Recursos Humanos',
    questions: [
      {
        question: '1. Qual recurso de planilhas eletrônicas permite cruzar rapidamente a matrícula do colaborador com sua tabela salarial ou de benefícios?',
        options: [
          'Funções de busca como PROCV / PROCX combinadas com validação de dados e tabelas dinâmicas.',
          'Digitação manual repetitiva sem uso de fórmulas.',
          'Alteração da cor da fonte sem estruturar colunas.',
        ],
      },
      {
        question: '2. Ao compartilhar planilhas com informações salariais e cadastrais da empresa, qual boa prática de segurança é indispensável?',
        options: [
          'Controlar permissões de acesso, proteger arquivos sensíveis e evitar envio em canais públicos sem criptografia.',
          'Publicar a planilha completa em grupo aberto de mensagens.',
          'Remover senhas de todos os sistemas de RH.',
        ],
      },
      {
        question: '3. Para que servem os sistemas integrados de Gestão de Pessoas (HRIS)?',
        options: [
          'Centralizar cadastro funcional, ponto, férias, avaliações e relatórios gerenciais com maior rastreabilidade e menor erro manual.',
          'Impedir a integração entre recrutamento e departamento pessoal.',
          'Substituir a tomada de decisão ética humana sem supervisão.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'O domínio de planilhas avançadas, sistemas HRIS e segurança da informação torna o técnico de RH ágil e preciso.',
  },
  'rh-disc-07': {
    disciplineId: 'rh-disc-07',
    disciplineCode: 'RH-201',
    lessonId: 'rh-disc-07-aula-1',
    lessonTitle: 'Aula 01: Saúde, Segurança e Bem-Estar no Trabalho',
    questions: [
      {
        question: '1. Qual é o papel da CIPA e do Programa de Gerenciamento de Riscos (PGR) no ambiente organizacional?',
        options: [
          'Identificar perigos, prevenir acidentes e doenças relacionadas ao trabalho e promover ambientes seguros e saudáveis.',
          'Atuar somente após a ocorrência de afastamentos graves sem prevenção.',
          'Dispensar o uso de Equipamentos de Proteção Individual (EPIs).',
        ],
      },
      {
        question: '2. Quando ocorre um acidente típico de trabalho ou de trajeto envolvendo colaborador segurado, qual documento deve ser emitido?',
        options: [
          'Comunicação de Acidente de Trabalho (CAT) dentro do prazo legal.',
          'Apenas uma anotação informal sem registro oficial.',
          'Pedido de demissão automático do acidentado.',
        ],
      },
      {
        question: '3. Por que o RH atual inclui ergonomia e saúde mental nas ações de bem-estar laboral?',
        options: [
          'Porque fatores ergonômicos e riscos psicossociais impactam diretamente a saúde dos trabalhadores, o absenteísmo e a sustentabilidade das equipes.',
          'Porque apenas atividades físicas externas têm relação com o trabalho.',
          'Para substituir o PCMSO e os exames periódicos.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'Prevenção de riscos (PGR/PCMSO/CIPA), emissão correta de CAT e atenção à saúde física e mental sustentam ambientes laborais seguros.',
  },
  'rh-disc-08': {
    disciplineId: 'rh-disc-08',
    disciplineCode: 'RH-202',
    lessonId: 'rh-disc-08-aula-1',
    lessonTitle: 'Aula 01: Recrutamento e Seleção por Competências',
    questions: [
      {
        question: '1. Qual é a primeira etapa estruturada para iniciar um processo de recrutamento e seleção eficaz?',
        options: [
          'Alinhar com a área solicitante o perfil da vaga, responsabilidades e competências técnicas e comportamentais necessárias.',
          'Publicar anúncio genérico sem definir requisitos ou faixa de atuação.',
          'Entrevistar apenas conhecidos sem critério comparativo.',
        ],
      },
      {
        question: '2. Na entrevista por competências (técnica STAR), o entrevistador busca evidências de:',
        options: [
          'Situações reais vivenciadas pelo candidato, Tarefas assumidas, Ações executadas e Resultados alcançados.',
          'Opiniões hipotéticas desvinculadas da experiência ou habilidades do cargo.',
          'Informações pessoais protegidas ou discriminatórias sem relação com o trabalho.',
        ],
      },
      {
        question: '3. Qual é a importância do processo de onboarding após a contratação?',
        options: [
          'Acelerar a adaptação cultural e técnica do novo colaborador, reduzindo a rotatividade precoce.',
          'Deixar o recém-contratado sem orientações na primeira semana.',
          'Substituir o treinamento de segurança obrigatório.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'R&S estruturado une descrição clara de competências, entrevistas objetivas livres de vieses e onboarding acolhedor.',
  },
  'rh-disc-09': {
    disciplineId: 'rh-disc-09',
    disciplineCode: 'RH-203',
    lessonId: 'rh-disc-09-aula-1',
    lessonTitle: 'Aula 01: Gestão de Talentos, T&D e Avaliação de Desempenho',
    questions: [
      {
        question: '1. Qual é a finalidade do Levantamento de Necessidades de Treinamento (LNT)?',
        options: [
          'Diagnosticar lacunas de competências entre o desempenho atual e o esperado para direcionar capacitações assertivas.',
          'Contratar cursos aleatórios sem relação com os desafios da organização.',
          'Substituir o processo de admissão.',
        ],
      },
      {
        question: '2. Como funciona a Avaliação de Desempenho 360 graus?',
        options: [
          'Reúne percepções estruturadas de múltiplos avaliadores (autoavaliação, liderança, pares e liderados) sobre entregas e competências.',
          'Considera apenas uma nota subjetiva atribuída sem critérios.',
          'Impede que o colaborador receba feedback de desenvolvimento.',
        ],
      },
      {
        question: '3. O que deve conter um Plano de Desenvolvimento Individual (PDI) efetivo?',
        options: [
          'Objetivos claros de aprendizagem, ações práticas (70-20-10), prazos definidos e acompanhamento periódico da liderança.',
          'Metas vagas sem responsável nem prazo de revisão.',
          'Apenas a lista de faltas do semestre anterior.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'Desenvolvimento contínuo conecta diagnóstico de lacunas (LNT), avaliação justa e planos estruturados de evolução (PDI).',
  },
  'rh-disc-10': {
    disciplineId: 'rh-disc-10',
    disciplineCode: 'RH-204',
    lessonId: 'rh-disc-10-aula-1',
    lessonTitle: 'Aula 01: Metodologia para Elaboração de Produções Técnicas em RH',
    questions: [
      {
        question: '1. Qual é a função das normas ABNT na elaboração de relatórios e projetos técnicos em Recursos Humanos?',
        options: [
          'Padronizar estrutura, citações e referências, assegurando clareza, credibilidade e integridade documental.',
          'Tornar os relatórios inacessíveis aos gestores.',
          'Dispensar a apresentação de objetivos e metodologia.',
        ],
      },
      {
        question: '2. Ao redigir um diagnóstico organizacional para propor melhorias em RH, quais elementos fortalecem a recomendação?',
        options: [
          'Problema delimitado, evidências verificáveis (dados e entrevistas), metodologia aplicada e plano de ação viável.',
          'Suposições sem coleta de dados nem cronograma.',
          'Cópia integral de textos externos sem atribuição de fonte.',
        ],
      },
      {
        question: '3. Por que a ética na coleta e apresentação de dados é obrigatória em produções técnicas de RH?',
        options: [
          'Para preservar o anonimato dos participantes, evitar manipulação de resultados e garantir confiabilidade à decisão gerencial.',
          'Para expor nominalmente respondentes de pesquisas confidenciais.',
          'Para ocultar indicadores desfavoráveis da diretoria.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'Produções técnicas consistentes em RH exigem método claro, padronização ABNT, evidências reais e rigor ético com dados.',
  },
  'rh-disc-11': {
    disciplineId: 'rh-disc-11',
    disciplineCode: 'RH-205',
    lessonId: 'rh-disc-11-aula-1',
    lessonTitle: 'Aula 01: Prática Profissional Supervisionada I — Fluxo Integrado de RH',
    questions: [
      {
        question: '1. Na integração prática entre Recrutamento & Seleção e Departamento Pessoal, qual entrega garante transição sem falhas?',
        options: [
          'Repasse formal do dossiê do candidato aprovado, checklist admissional completo, ASO e cronograma de onboarding.',
          'Envio verbal do nome do candidato sem conferência de documentos.',
          'Início do trabalho antes do registro e sem apresentação à equipe.',
        ],
      },
      {
        question: '2. Durante uma simulação de prática profissional, como o técnico em RH deve registrar uma sugestão de melhoria de processo?',
        options: [
          'Documentando fluxo atual, gargalos identificados, solução proposta, responsáveis e indicadores de acompanhamento.',
          'Comentando informalmente sem registrar plano ou critério.',
          'Alterando procedimentos sem comunicar a supervisão.',
        ],
      },
      {
        question: '3. Qual postura reflete atuação profissional madura na Prática Supervisionada I?',
        options: [
          'Visão sistêmica conectando normas trabalhistas, saúde ocupacional, inclusão e atendimento humanizado.',
          'Foco isolado em papéis sem considerar impacto nas pessoas.',
          'Desconsideração de prazos e normas internas.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'A Prática Supervisionada I consolida o fluxo entre R&S, admissão regular, onboarding e acompanhamento integrado.',
  },
  'rh-disc-12': {
    disciplineId: 'rh-disc-12',
    disciplineCode: 'RH-301',
    lessonId: 'rh-disc-12-aula-1',
    lessonTitle: 'Aula 01: RH no Apoio Contábil e Financeiro',
    questions: [
      {
        question: '1. Ao planejar uma nova contratação no orçamento de pessoal, além do salário nominal, o RH deve considerar:',
        options: [
          'Encargos sociais (INSS patronal, FGTS, RAT), benefícios, provisões mensais de férias + 1/3 e 13º salário.',
          'Apenas o valor líquido exibido no contracheque.',
          'Somente o custo do crachá de identificação.',
        ],
      },
      {
        question: '2. Por que o provisionamento mensal de férias e 13º salário é essencial no apoio contábil do RH?',
        options: [
          'Para distribuir o reconhecimento da despesa ao longo do ano, evitando distorções no resultado financeiro da empresa.',
          'Para atrasar o pagamento das férias dos empregados.',
          'Porque substitui o recolhimento do FGTS.',
        ],
      },
      {
        question: '3. Como o controle de rotatividade (turnover) se relaciona diretamente com a saúde financeira organizacional?',
        options: [
          'Alta rotatividade gera custos relevantes com rescisões, novo recrutamento, treinamento e perda temporária de produtividade.',
          'Rotatividade elevada sempre reduz custos trabalhistas sem impactos operacionais.',
          'Indicadores de RH não possuem relação com centros de custo contábeis.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'A parceria entre RH e área contábil-financeira garante previsibilidade orçamentária com encargos, provisões e redução de custos de rotatividade.',
  },
  'rh-disc-13': {
    disciplineId: 'rh-disc-13',
    disciplineCode: 'RH-302',
    lessonId: 'rh-disc-13-aula-1',
    lessonTitle: 'Aula 01: Transformação Digital e Indústria 4.0 na Gestão de Pessoas',
    questions: [
      {
        question: '1. O que caracteriza o conceito de RH 4.0 no contexto da Transformação Digital?',
        options: [
          'Automação de fluxos operacionais, uso ético de dados e plataformas digitais para liberar o RH para atuação estratégica e humana.',
          'Substituição total da empatia e da análise humana por robôs sem supervisão.',
          'Abandono de registros digitais em favor exclusivo de fichas em papel.',
        ],
      },
      {
        question: '2. Ao adotar ferramentas de inteligência artificial na triagem curricular (ATS), qual cuidado ético é obrigatório?',
        options: [
          'Auditar critérios para evitar vieses discriminatórios, manter transparência e garantir supervisão humana nas decisões.',
          'Permitir que algoritmos excluam candidatos por critérios ocultos sem revisão.',
          'Compartilhar currículos externamente sem base legal.',
        ],
      },
      {
        question: '3. Qual é a diferença entre upskilling e reskilling em programas de desenvolvimento digital?',
        options: [
          'Upskilling aprofunda competências na função atual; reskilling capacita o profissional para atuar em nova função ou tecnologia.',
          'Ambos significam desligamento de pessoal sem treinamento.',
          'São termos aplicáveis apenas à manutenção de máquinas industriais.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'O RH 4.0 alia tecnologia, automação segura, ética em IA e requalificação contínua centrada nas pessoas.',
  },
  'rh-disc-14': {
    disciplineId: 'rh-disc-14',
    disciplineCode: 'RH-303',
    lessonId: 'rh-disc-14-aula-1',
    lessonTitle: 'Aula 01: Inteligência Analítica e Indicadores de RH (People Analytics)',
    questions: [
      {
        question: '1. Qual indicador mede a taxa de substituição ou saída de colaboradores em relação ao quadro médio de pessoal em determinado período?',
        options: [
          'Turnover (índice de rotatividade).',
          'eNPS (Employee Net Promoter Score).',
          'Taxa de frequência de reuniões.',
        ],
      },
      {
        question: '2. Para que serve o indicador de absenteísmo no acompanhamento gerencial de RH?',
        options: [
          'Monitorar ausências e atrasos em relação às horas previstas, permitindo investigar causas ergonômicas, de saúde ou clima.',
          'Calcular o imposto de renda retido na fonte.',
          'Medir a velocidade da internet do escritório.',
        ],
      },
      {
        question: '3. Em projetos de People Analytics, qual cuidado garante conformidade com privacidade ao exibir dashboards à liderança?',
        options: [
          'Apresentar dados agregados e anonimizados, evitando exposição individual de informações médicas ou sensíveis.',
          'Exibir diagnósticos clínicos nominais de colaboradores no painel geral.',
          'Ignorar a qualidade e consistência da base antes de calcular KPIs.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'People Analytics transforma indicadores como turnover, absenteísmo e eNPS em decisões estratégicas éticas e fundamentadas.',
  },
  'rh-disc-15': {
    disciplineId: 'rh-disc-15',
    disciplineCode: 'RH-304',
    lessonId: 'rh-disc-15-aula-1',
    lessonTitle: 'Aula 01: Design Thinking e Prototipagem de Soluções em RH',
    questions: [
      {
        question: '1. Qual é a primeira etapa do Design Thinking aplicada à melhoria da Experiência do Colaborador (Employee Experience)?',
        options: [
          'Empatia: ouvir e observar colaboradores reais para compreender dores, necessidades e momentos críticos da jornada.',
          'Implementar imediatamente uma regra rígida sem consultar usuários.',
          'Descartar protótipos e testar apenas após gastar todo o orçamento anual.',
        ],
      },
      {
        question: '2. Por que a prototipagem rápida é valiosa ao desenhar um novo programa de onboarding ou canal interno de RH?',
        options: [
          'Permite testar versões simples em pequena escala, coletar feedback real e ajustar erros com baixo custo antes da implantação geral.',
          'Torna o processo mais lento e burocrático sem interação com colaboradores.',
          'Elimina a necessidade de validar se a solução resolve o problema definido.',
        ],
      },
      {
        question: '3. O que significa mapear a Jornada do Colaborador no setor de Recursos Humanos?',
        options: [
          'Analisar cada ponto de contato desde a atração e seleção até desenvolvimento, reconhecimento e eventual desligamento.',
          'Registrar apenas o trajeto de ônibus da casa ao trabalho.',
          'Substituir o contrato de trabalho por um cartaz motivacional.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'Design Thinking em RH coloca o colaborador no centro da experiência, validando soluções por meio de protótipos e testes contínuos.',
  },
  'rh-disc-16': {
    disciplineId: 'rh-disc-16',
    disciplineCode: 'RH-305',
    lessonId: 'rh-disc-16-aula-1',
    lessonTitle: 'Aula 01: Prática Profissional Supervisionada II — Projeto Estratégico de RH',
    questions: [
      {
        question: '1. Em um projeto integrador final de Recursos Humanos, como os indicadores de People Analytics devem orientar o plano de ação?',
        options: [
          'Diagnosticando tendências críticas (como turnover em área específica), priorizando causas raiz e definindo metas mensuráveis de melhoria.',
          'Listando números isolados sem interpretação nem conexão com ações práticas.',
          'Desconsiderando viabilidade financeira e legislação trabalhista.',
        ],
      },
      {
        question: '2. Qual combinação demonstra integração completa dos Módulos I, II e III na entrega final do pré-curso?',
        options: [
          'Conformidade legal/DP, estratégias inclusivas de R&S e T&D, análise orçamentária e protótipo inovador monitorado por indicadores.',
          'Apenas uma lista de cargos sem orçamento, método nem métricas.',
          'Propostas incompatíveis com normas de saúde ocupacional e LGPD.',
        ],
      },
      {
        question: '3. No Pré-Curso CAMPUS IA em Recursos Humanos, como se relacionam a matriz oficial do CETAM e a certificação do pré-curso?',
        options: [
          'A matriz CETAM serve como referência documental e de qualificações intermediárias, enquanto o pré-curso mantém carga de 10h por componente (160h totais) e certificação preparatória própria.',
          'O pré-curso emite diploma técnico oficial do CETAM sem curso presencial.',
          'Cada disciplina possui carga horária aleatória diferente de 10h.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'A Prática Supervisionada II integra estratégia, finanças, pessoas, inovação e conformidade em um projeto completo de 160h no pré-curso CAMPUS IA.',
  },
};
