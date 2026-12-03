import type { FixationQuizData } from './fixation-quizzes.ts';

export const TOURISM_FIXATION_QUIZZES: Record<string, FixationQuizData> = {
  'tur-disc-01': {
    disciplineId: 'tur-disc-01',
    disciplineCode: 'TUR-101',
    lessonId: 'tur-disc-01-aula-1',
    lessonTitle: 'Aula 01: Sistema Turístico, Segmentos e Marcos Regulatórios',
    questions: [
      {
        question: '1. De acordo com a teoria sistêmica aplicada ao turismo (SISTUR), o fenômeno turístico resulta da interação entre quais conjuntos principais?',
        options: [
          'Apenas companhias aéreas e aplicativos de hospedagem.',
          'Ambiente externo (cultural, social, econômico, ecológico), organização institucional, infraestrutura, oferta, demanda e distribuição.',
          'Exclusivamente órgãos de fiscalização aduaneira.',
        ],
      },
      {
        question: '2. Qual é a finalidade do CADASTUR no ordenamento turístico brasileiro?',
        options: [
          'Substituir a emissão de notas fiscais municipais.',
          'Registrar formalmente prestadores de serviços turísticos, promovendo regularidade, segurança ao consumidor e qualificação do setor.',
          'Proibir viagens intermunicipais fora da alta temporada.',
        ],
      },
      {
        question: '3. Qual atitude expressa a atuação ética do técnico em Turismo na cadeia produtiva?',
        options: [
          'Prestar informações fidedignas sobre serviços, preços, acessibilidade e impactos locais, respeitando o turista e a comunidade receptora.',
          'Omitir taxas adicionais até o momento do embarque do visitante.',
          'Priorizar exclusivamente comissões em detrimento da segurança e adequação do roteiro.',
        ],
      },
    ],
    correctAnswers: [1, 1, 0],
    explanation: 'O turismo opera como um sistema integrado (SISTUR), utiliza o CADASTUR para regularidade e credibilidade dos prestadores e exige transparência e ética nas relações com turistas e comunidades.',
  },
  'tur-disc-02': {
    disciplineId: 'tur-disc-02',
    disciplineCode: 'TUR-102',
    lessonId: 'tur-disc-02-aula-1',
    lessonTitle: 'Aula 01: Hospitalidade, Comunicação Intercultural e Atendimento ao Turista',
    questions: [
      {
        question: '1. No atendimento em postos de informações turísticas, o que caracteriza a hospitalidade profissional?',
        options: [
          'Acolhimento cordial, escuta ativa, clareza na orientação e respeito às diversidades culturais e de acessibilidade.',
          'Uso constante de jargões técnicos sem verificar se o visitante compreendeu o trajeto.',
          'Atendimento apressado voltado apenas a grupos com pacotes privados.',
        ],
      },
      {
        question: '2. Diante da reclamação de um turista sobre falha em um serviço contratado, qual é a conduta mais adequada?',
        options: [
          'Culpar o visitante por não ter lido o regulamento em letras miúdas.',
          'Ouvir com empatia sem interromper, registrar objetivamente a ocorrência e buscar solução ou encaminhamento responsável.',
          'Ignorar a solicitação até o final da viagem.',
        ],
      },
      {
        question: '3. Por que a competência intercultural é indispensável nas relações interpessoais no turismo?',
        options: [
          'Para impor os costumes locais como superiores aos do visitante.',
          'Para evitar interpretações equivocadas de hábitos, posturas e expectativas, garantindo respeito mútuo.',
          'Para padronizar todos os cardápios e roteiros sem identidade regional.',
        ],
      },
    ],
    correctAnswers: [0, 1, 1],
    explanation: 'A hospitalidade profissional une cordialidade, resolução estruturada de ocorrências e sensibilidade intercultural para transformar a experiência do visitante.',
  },
  'tur-disc-03': {
    disciplineId: 'tur-disc-03',
    disciplineCode: 'TUR-103',
    lessonId: 'tur-disc-03-aula-1',
    lessonTitle: 'Aula 01: Fisiografia Amazônica, Sazonalidade Hidrológica e Polos Turísticos',
    questions: [
      {
        question: '1. Como o ciclo hidrológico de cheia e vazante dos rios amazônicos influencia o planejamento turístico regional?',
        options: [
          'Não exerce impacto porque todas as estradas mantêm o mesmo acesso o ano inteiro.',
          'Altera acessos fluviais, paisagens de igapó/várzea, praias fluviais e o calendário ideal de determinados passeios.',
          'Impede qualquer atividade turística durante seis meses por ano.',
        ],
      },
      {
        question: '2. Qual é o papel das Unidades de Conservação (UCs) no turismo amazônico?',
        options: [
          'Conciliar proteção da biodiversidade e recursos hídricos com visitação ordenada e educação ambiental quando permitida no plano de manejo.',
          'Autorizar extração desordenada de recursos para ampliar estacionamentos.',
          'Dispensar qualquer acompanhamento ou controle de capacidade de carga.',
        ],
      },
      {
        question: '3. Na logística turística na Amazônia, por que a integração entre transporte fluvial e aéreo é estratégica?',
        options: [
          'Devido às grandes distâncias continentais e à presença da malha hidrográfica como eixo estruturante de deslocamento.',
          'Porque não existem municípios interligados por rios na região.',
          'Para eliminar a necessidade de previsão climática em deslocamentos.',
        ],
      },
    ],
    correctAnswers: [1, 0, 0],
    explanation: 'Na Amazônia, o regime dos rios define a sazonalidade dos atrativos, as UCs orientam a visitação sustentável conforme planos de manejo e a logística integra modais fluviais e aéreos.',
  },
  'tur-disc-04': {
    disciplineId: 'tur-disc-04',
    disciplineCode: 'TUR-104',
    lessonId: 'tur-disc-04-aula-1',
    lessonTitle: 'Aula 01: Comunicação Funcional em Inglês para Atendimento Turístico',
    questions: [
      {
        question: '1. Qual expressão em inglês é mais polida e profissional ao iniciar o atendimento a um turista em um balcão de informações?',
        options: [
          '"What do you want now?"',
          '"Good morning! Welcome. How may I help you today?"',
          '"Wait there, I am busy."',
        ],
      },
      {
        question: '2. Em hotelaria e recepção turística, o termo "check-in" e a pergunta "Do you have a reservation?" referem-se respectivamente a:',
        options: [
          'Saída do hóspede e solicitação de táxi.',
          'Registro de entrada no meio de hospedagem e confirmação de reserva prévia.',
          'Pedido de conta no restaurante e cancelamento de voo.',
        ],
      },
      {
        question: '3. Ao orientar um visitante estrangeiro sobre direções ("Go straight ahead and turn left at the museum"), o atendente está informando:',
        options: [
          'Siga em frente e vire à esquerda na altura do museu.',
          'Pegue um barco e retorne ao ponto inicial.',
          'O museu está fechado para manutenção hoje.',
        ],
      },
    ],
    correctAnswers: [1, 1, 0],
    explanation: 'O inglês aplicado ao turismo prioriza fórmulas de cortesia, vocabulário operacional de reservas/hospedagem e instruções espaciais claras para deslocamento seguro.',
  },
  'tur-disc-05': {
    disciplineId: 'tur-disc-05',
    disciplineCode: 'TUR-105',
    lessonId: 'tur-disc-05-aula-1',
    lessonTitle: 'Aula 01: Patrimônio Material, Imaterial e Memória Regional no Turismo',
    questions: [
      {
        question: '1. Como a legislação e a prática patrimonial brasileira diferenciam patrimônio material e patrimônio imaterial?',
        options: [
          'Material abrange bens móveis e imóveis (edificações, sítios, acervos); imaterial compreende saberes, celebrações, ofícios, modos de fazer e expressões culturais.',
          'Patrimônio imaterial refere-se apenas a construções modernas sem registro histórico.',
          'Patrimônio material nunca pode ser visitado por turistas.',
        ],
      },
      {
        question: '2. Qual instituição federal é a principal responsável pela proteção, tombamento e registro do patrimônio cultural no Brasil?',
        options: [
          'IPHAN (Instituto do Patrimônio Histórico e Artístico Nacional).',
          'Banco Central do Brasil.',
          'Agência Nacional de Telecomunicações.',
        ],
      },
      {
        question: '3. Ao incluir manifestações culturais e tradições de povos indígenas ou ribeirinhos em roteiros turísticos, o profissional deve:',
        options: [
          'Adaptar rituais livremente sem consultar as lideranças comunitárias.',
          'Garantir consentimento prévio, respeito à autenticidade cultural, protagonismo comunitário e repartição justa de benefícios.',
          'Fotografar moradores sem autorização para campanhas comerciais.',
        ],
      },
    ],
    correctAnswers: [0, 0, 1],
    explanation: 'A valorização patrimonial no turismo respeita a distinção entre bens materiais e imateriais, observa diretrizes do IPHAN e assegura consentimento e protagonismo das comunidades detentoras.',
  },
  'tur-disc-06': {
    disciplineId: 'tur-disc-06',
    disciplineCode: 'TUR-106',
    lessonId: 'tur-disc-06-aula-1',
    lessonTitle: 'Aula 01: Turismo Sustentável, Capacidade de Carga e Mediação Cultural',
    questions: [
      {
        question: '1. O conceito de Turismo Sustentável apoia-se em qual tripé equilibrado de dimensões?',
        options: [
          'Lucro imediato, expansão imobiliária e consumo irrestrito.',
          'Sustentabilidade ambiental, responsabilidade sociocultural e viabilidade econômica justa.',
          'Redução de fiscalização, isolamento comunitário e substituição de guias locais.',
        ],
      },
      {
        question: '2. Para que serve a definição de "capacidade de carga" em atrativos naturais e culturais?',
        options: [
          'Estabelecer o limite máximo de visitantes simultâneos ou diários suportado sem degradação ambiental ou perda da qualidade da experiência.',
          'Calcular exclusivamente o peso das bagagens no aeroporto.',
          'Impedir que moradores locais trabalhem no entorno do atrativo.',
        ],
      },
      {
        question: '3. O que caracteriza o Turismo de Base Comunitária (TBC) e a mediação cultural participativa?',
        options: [
          'As próprias comunidades locais participam da gestão, decisão e operação dos serviços turísticos, preservando identidade e gerando renda local.',
          'Grandes operadoras externas controlam 100% da narrativa sem retorno à comunidade.',
          'Acesso restrito apenas a pesquisadores sem diálogo educativo.',
        ],
      },
    ],
    correctAnswers: [1, 0, 0],
    explanation: 'O turismo sustentável equilibra preservação ambiental, inclusão sociocultural e economia local, usando capacidade de carga e protagonismo comunitário como ferramentas de proteção.',
  },
  'tur-disc-07': {
    disciplineId: 'tur-disc-07',
    disciplineCode: 'TUR-201',
    lessonId: 'tur-disc-07-aula-1',
    lessonTitle: 'Aula 01: Modais de Transporte e Operação de Meios de Hospedagens',
    questions: [
      {
        question: '1. No setor hoteleiro, quais setores compõem a operação essencial de atendimento e preparação da unidade habitacional (UH)?',
        options: [
          'Recepção/Reservas (Front Office), Governança (Housekeeping) e Alimentos & Bebidas (A&B).',
          'Apenas portaria externa e estacionamento.',
          'Exclusivamente o setor jurídico terceirizado.',
        ],
      },
      {
        question: '2. Na contratação de transporte turístico (rodoviário ou aquaviário), qual verificação é mandatória antes da operação?',
        options: [
          'Checar apenas a cor do veículo ou embarcação.',
          'Conferir regularidade no CADASTUR/órgãos competentes (ANTT/Marinha), habilitação, seguros, equipamentos de segurança e manutenção.',
          'Dispensar lista de passageiros para agilizar o embarque.',
        ],
      },
      {
        question: '3. Qual indicador mede o percentual de quartos ocupados em relação ao total de unidades disponíveis em um meio de hospedagem?',
        options: [
          'Taxa de Ocupação.',
          'Índice de Sazonalidade Fluvial.',
          'Capacidade de Carga Rodoviária.',
        ],
      },
    ],
    correctAnswers: [0, 1, 0],
    explanation: 'A integração eficiente entre Front Office, Governança e A&B, aliada à segurança regulatória dos transportes e ao monitoramento da taxa de ocupação, sustenta a qualidade operacional.',
  },
  'tur-disc-08': {
    disciplineId: 'tur-disc-08',
    disciplineCode: 'TUR-202',
    lessonId: 'tur-disc-08-aula-1',
    lessonTitle: 'Aula 01: Inventário Turístico, Logística e Elaboração de Roteiros',
    questions: [
      {
        question: '1. Qual é a primeira etapa técnica recomendada antes de desenhar um roteiro turístico para um destino?',
        options: [
          'Definir preços aleatórios sem visitar o local.',
          'Realizar o inventário e diagnóstico da oferta turística (atrativos, infraestrutura, acessos, serviços de apoio e restrições).',
          'Imprimir folhetos antes de confirmar horários de funcionamento.',
        ],
      },
      {
        question: '2. Na elaboração de um roteiro, por que o cálculo realista de tempos de deslocamento e pausas é fundamental?',
        options: [
          'Para evitar atrasos em cadeia, fadiga excessiva do grupo e perda de conexões ou agendamentos nos atrativos.',
          'Para preencher o maior número possível de paradas corridas em poucas horas.',
          'Porque turistas não precisam de tempo para alimentação ou deslocamento.',
        ],
      },
      {
        question: '3. Na composição do preço de venda de um pacote ou roteiro, devem ser considerados:',
        options: [
          'Apenas os ingressos dos museus, ignorando transporte e guias.',
          'Custos fixos e variáveis (transporte, hospedagem, alimentação, ingressos, condução, seguros), tributos e margem operacional.',
          'Somente estimativas informais sem planilha de custos.',
        ],
      },
    ],
    correctAnswers: [1, 0, 1],
    explanation: 'Um roteiro viável nasce do inventário da oferta, respeita tempos logísticos reais e fundamenta sua precificação em planilha completa de custos, seguros e tributos.',
  },
  'tur-disc-09': {
    disciplineId: 'tur-disc-09',
    disciplineCode: 'TUR-203',
    lessonId: 'tur-disc-09-aula-1',
    lessonTitle: 'Aula 01: Comunicação Funcional em Espanhol para Atendimento Turístico',
    questions: [
      {
        question: '1. Ao recepcionar um turista hispanofalante em um hotel, qual frase expressa acolhimento correto em espanhol?',
        options: [
          '"¡Bienvenido! ¿En qué puedo ayudarle?"',
          '"¿Por qué llegó tan tarde?"',
          '"No tenemos tiempo para reservas."',
        ],
      },
      {
        question: '2. Em espanhol aplicado ao turismo e à gastronomia, atenção aos "falsos cognatos": o termo "vaso" significa:',
        options: [
          'Vaso de plantas decorativo.',
          'Copo para bebidas (enquanto vaso de flores é "maceta" ou "florero").',
          'Passaporte internacional.',
        ],
      },
      {
        question: '3. Como orientar um viajante em espanhol sobre o horário de saída de uma excursão ("La excursión sale a las ocho de la mañana")?',
        options: [
          'O passeio sai às oito horas da manhã.',
          'O passeio foi cancelado ontem à noite.',
          'O café da manhã custa oito reais.',
        ],
      },
    ],
    correctAnswers: [0, 1, 0],
    explanation: 'O domínio de saudações corteses, horários e falsos cognatos comuns (como vaso/copo, desayuno/almoço) evita ruídos no atendimento a turistas hispanofalantes.',
  },
  'tur-disc-10': {
    disciplineId: 'tur-disc-10',
    disciplineCode: 'TUR-204',
    lessonId: 'tur-disc-10-aula-1',
    lessonTitle: 'Aula 01: Metodologia Científica, Normas ABNT e Relatórios Técnicos em Turismo',
    questions: [
      {
        question: '1. Ao redigir um relatório técnico de inventário turístico ou diagnóstico de destino seguindo a ABNT, qual estrutura lógica deve ser observada?',
        options: [
          'Elementos pré-textuais, introdução/objetivos, metodologia, desenvolvimento/análise de dados, considerações finais e referências.',
          'Apenas fotos soltas sem legenda, fonte ou análise.',
          'Somente opinião pessoal sem dados de campo nem citações.',
        ],
      },
      {
        question: '2. Por que a citação correta de fontes (IBGE, Ministério do Turismo, IPHAN, autores) é obrigatória em produções técnicas?',
        options: [
          'Para aumentar artificialmente o número de páginas.',
          'Para assegurar confiabilidade, rastreabilidade dos dados e integridade acadêmica, evitando plágio.',
          'Porque dados oficiais não podem ser verificados por terceiros.',
        ],
      },
      {
        question: '3. Qual ferramenta metodológica auxilia a levantar percepções de turistas e moradores em uma pesquisa de campo?',
        options: [
          'Questionários estruturados, roteiros de entrevista e formulários de observação sistemática.',
          'Adivinhação baseada em comentários isolados sem registro.',
          'Exclusão de respostas negativas da amostra analisada.',
        ],
      },
    ],
    correctAnswers: [0, 1, 0],
    explanation: 'Produções técnicas em turismo seguem estrutura metodológica padronizada (ABNT), usam instrumentos objetivos de coleta de dados e garantem rastreabilidade das fontes consultadas.',
  },
  'tur-disc-11': {
    disciplineId: 'tur-disc-11',
    disciplineCode: 'TUR-205',
    lessonId: 'tur-disc-11-aula-1',
    lessonTitle: 'Aula 01: Prática Supervisionada I — Atendimento, Inventário e Roteirização',
    questions: [
      {
        question: '1. Na Prática Profissional Supervisionada I, como se articulam atendimento ao turista, geografia regional e roteirização?',
        options: [
          'São tratados de forma isolada, sem aplicação em cenários reais.',
          'O estudante aplica acolhimento, informações regionais confiáveis e planejamento de roteiro integrado em simulações ou vivências supervisionadas.',
          'Substitui-se o registro técnico por atividades sem avaliação.',
        ],
      },
      {
        question: '2. Durante a checagem prévia de um roteiro prático, qual item não pode faltar no checklist operacional?',
        options: [
          'Confirmação de horários dos atrativos, acessibilidade, contatos de emergência, lista de participantes e previsão climática.',
          'Apenas escolha de trilha sonora para o ônibus.',
          'Supressão de pausas para hidratação.',
        ],
      },
      {
        question: '3. Qual é a função do relatório de prática supervisionada entregue ao docente orientador?',
        options: [
          'Documentar atividades executadas, desafios identificados, competências desenvolvidas e propostas de melhoria.',
          'Servir apenas como lista de presença sem conteúdo técnico.',
          'Emitir certificação profissional oficial no lugar do órgão competente.',
        ],
      },
    ],
    correctAnswers: [1, 0, 0],
    explanation: 'A Prática Supervisionada I integra teoria e execução operacional com checklists de segurança, atendimento qualificado e registro técnico reflexivo.',
  },
  'tur-disc-12': {
    disciplineId: 'tur-disc-12',
    disciplineCode: 'TUR-301',
    lessonId: 'tur-disc-12-aula-1',
    lessonTitle: 'Aula 01: Libras Aplicadas ao Turismo e Acessibilidade Comunicacional',
    questions: [
      {
        question: '1. Qual é o status legal da Língua Brasileira de Sinais (Libras) no Brasil conforme a Lei nº 10.436/2002?',
        options: [
          'Apenas um conjunto informal de mímicas universais.',
          'Meio legal de comunicação e expressão reconhecido oficialmente, dotado de estrutura gramatical própria.',
          'Idioma restrito apenas a escolas infantis.',
        ],
      },
      {
        question: '2. Durante o atendimento a um turista surdo usuário de Libras, qual postura facilita a comunicação inclusiva?',
        options: [
          'Falar gritando de costas para o visitante.',
          'Manter contato visual, posicionar-se de frente em local iluminado, usar sinais básicos/datilologia ou apoio visual/intérprete quando necessário.',
          'Recusar atendimento por falta de conhecimento fluente.',
        ],
      },
      {
        question: '3. Além de noções de Libras, o que fortalece a acessibilidade em equipamentos e roteiros turísticos?',
        options: [
          'Sinalização visual clara, QR Codes com vídeos em Libras/legendas e treinamento contínuo das equipes de recepção.',
          'Remoção de legendas e mapas táteis.',
          'Cobrança de taxa extra de acessibilidade ao visitante.',
        ],
      },
    ],
    correctAnswers: [1, 1, 0],
    explanation: 'Libras é língua oficial com gramática própria; o turismo inclusivo combina contato visual, vocabulário funcional em Libras e recursos visuais acessíveis sem barreiras.',
  },
  'tur-disc-13': {
    disciplineId: 'tur-disc-13',
    disciplineCode: 'TUR-302',
    lessonId: 'tur-disc-13-aula-1',
    lessonTitle: 'Aula 01: Técnicas de Guiamento, Interpretação e Segurança de Grupos',
    questions: [
      {
        question: '1. Na condução e guiamento de grupos turísticos, qual é a técnica correta para posicionar o grupo durante uma explicação em local público?',
        options: [
          'Falar de costas para o grupo enquanto caminha rapidamente.',
          'Posicionar o grupo em semicírculo em local seguro e sombreado, fora da passagem de veículos, mantendo contato visual com todos.',
          'Deixar os visitantes dispersos sem ponto de encontro definido.',
        ],
      },
      {
        question: '2. O que significa "interpretação do patrimônio" na prática de guiamento?',
        options: [
          'Decorar apenas datas desconexas e repeti-las de forma mecânica.',
          'Traduzir informações históricas, culturais e ambientais em narrativas significativas que despertem conexão e respeito pelo lugar.',
          'Inventar lendas falsas como se fossem fatos históricos comprovados.',
        ],
      },
      {
        question: '3. Diante de um mal-estar ou pequeno incidente com um participante durante o passeio, o condutor deve:',
        options: [
          'Seguir protocolos de segurança, prestar primeiros cuidados básicos dentro dos limites de sua competência, acionar socorro especializado se necessário e comunicar a operação.',
          'Continuar o trajeto deixando o turista sozinho na trilha.',
          'Prescrever medicamentos sem habilitação médica.',
        ],
      },
    ],
    correctAnswers: [1, 1, 0],
    explanation: 'O bom guiamento une posicionamento seguro do grupo, interpretação patrimonial envolvente e rigoroso cumprimento dos protocolos de segurança e atendimento a emergências.',
  },
  'tur-disc-14': {
    disciplineId: 'tur-disc-14',
    disciplineCode: 'TUR-303',
    lessonId: 'tur-disc-14-aula-1',
    lessonTitle: 'Aula 01: Gestão, Mix de Marketing e Canais Digitais no Turismo',
    questions: [
      {
        question: '1. Qual característica específica dos serviços turísticos exige estratégias diferenciadas de marketing e gestão da demanda?',
        options: [
          'Intangibilidade, perecibilidade (um assento ou diária não vendida hoje não pode ser estocada) e sazonalidade.',
          'Possibilidade de estocar diárias de hotel em prateleiras para o ano seguinte.',
          'Ausência completa de variação de procura entre férias e dias úteis.',
        ],
      },
      {
        question: '2. Na gestão digital de empreendimentos turísticos, qual cuidado deve ser tomado no uso de dados cadastrais de clientes (reservas e promoções)?',
        options: [
          'Vender listas de contatos de hóspedes para terceiros sem consentimento.',
          'Observar a Lei Geral de Proteção de Dados (LGPD), coletando apenas dados necessários com finalidade clara e segurança.',
          'Publicar passaportes e CPF de clientes em redes sociais.',
        ],
      },
      {
        question: '3. Como o feedback pós-viagem e indicadores como o NPS (Net Promoter Score) contribuem para a gestão turística?',
        options: [
          'Identificam pontos fortes e gargalos na experiência do turista, orientando melhorias contínuas e fidelização.',
          'Servem apenas para apagar comentários críticos sem investigar as causas.',
          'Substituem a manutenção preventiva de veículos e instalações.',
        ],
      },
    ],
    correctAnswers: [0, 1, 0],
    explanation: 'A gestão e o marketing turístico lidam com perecibilidade e sazonalidade, protegem dados dos viajantes conforme a LGPD e utilizam indicadores de satisfação para evolução contínua.',
  },
  'tur-disc-15': {
    disciplineId: 'tur-disc-15',
    disciplineCode: 'TUR-304',
    lessonId: 'tur-disc-15-aula-1',
    lessonTitle: 'Aula 01: Prática Supervisionada II — Projeto Integrador em Turismo',
    questions: [
      {
        question: '1. Na Prática Profissional Supervisionada II, o projeto integrador final do pré-curso de Turismo deve consolidar:',
        options: [
          'Diagnóstico do destino/atrativo, roteiro estruturado, logística de transporte/hospedagem, acessibilidade, sustentabilidade e plano de divulgação.',
          'Apenas uma lista simples de pontos turísticos sem horários ou custos.',
          'Somente uma pesquisa teórica desconectada da operação turística.',
        ],
      },
      {
        question: '2. Qual diferencial torna um projeto turístico tecnicamente completo e alinhado às exigências contemporâneas do setor?',
        options: [
          'Desconsiderar público com deficiência e comunidades locais.',
          'Integrar acessibilidade comunicacional (Libras e idiomas), turismo sustentável, gestão de riscos e viabilidade econômico-operacional.',
          'Operar sem autorização ambiental ou CADASTUR.',
        ],
      },
      {
        question: '3. Sobre a certificação na plataforma CAMPUS IA após concluir todos os 15 componentes curriculares do pré-curso de Turismo (150h):',
        options: [
          'A CAMPUS IA emite seu certificado preparatório próprio de 150h conforme nota mínima 7,0 por disciplina, sem emitir certificação oficial do CETAM.',
          'A plataforma emite diploma técnico oficial registrado no CETAM automaticamente.',
          'Não há avaliação nem registro de aproveitamento ao final do percurso.',
        ],
      },
    ],
    correctAnswers: [0, 1, 0],
    explanation: 'A Prática Supervisionada II consolida todas as competências do pré-curso de Turismo (150h) em um projeto aplicável, sustentável e inclusivo, sob as regras independentes da CAMPUS IA.',
  },
};
