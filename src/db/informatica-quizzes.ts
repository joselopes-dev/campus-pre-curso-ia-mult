import type { FixationQuizData } from './fixation-quizzes.ts';

export const INFORMATICA_FIXATION_QUIZZES: Record<string, FixationQuizData> = {
  'info-disc-01': {
    disciplineId: 'info-disc-01',
    disciplineCode: 'TI-101',
    lessonId: 'info-disc-01-aula-1',
    lessonTitle: 'Aula 01: Arquitetura Computacional, Sistemas Numéricos e Software',
    questions: [
      {
        question: '1. Na arquitetura clássica de Von Neumann, qual é a característica essencial que permite executar diferentes programas no mesmo computador?',
        options: [
          'Instruções e dados são armazenados conjuntamente na memória principal.',
          'Cada aplicativo exige a troca física da placa-mãe.',
          'A memória cache substitui totalmente o armazenamento secundário.',
        ],
      },
      {
        question: '2. Qual é o valor decimal correspondente ao número binário 10110₂?',
        options: [
          '18',
          '22',
          '26',
        ],
      },
      {
        question: '3. Qual conjunto representa apenas exemplos de dispositivos de entrada/saída ou armazenamento secundário não volátil?',
        options: [
          'Memória RAM DDR5 e registradores da UCP.',
          'SSD NVMe, pendrive USB e disco rígido (HDD).',
          'Memória cache L1 e L2.',
        ],
      },
    ],
    correctAnswers: [0, 1, 1],
    explanation: 'Na arquitetura de Von Neumann, programa e dados residem em memória; 10110₂ = 16+4+2 = 22; e SSD/pendrive/HDD mantêm dados mesmo sem energia elétrica.',
  },
  'info-disc-02': {
    disciplineId: 'info-disc-02',
    disciplineCode: 'TI-102',
    lessonId: 'info-disc-02-aula-1',
    lessonTitle: 'Aula 01: Ética Profissional, Comunicação Técnica e LGPD em TI',
    questions: [
      {
        question: '1. Um técnico de suporte acessa um computador corporativo para corrigir falha de rede e visualiza planilhas confidenciais de clientes. Qual é a conduta ética e legal obrigatória?',
        options: [
          'Copiar os arquivos para backup pessoal caso o cliente peça depois.',
          'Manter sigilo absoluto, acessar somente o estritamente necessário ao chamado e respeitar a LGPD.',
          'Comentar os dados observados com colegas no intervalo.',
        ],
      },
      {
        question: '2. Na comunicação com usuários sem formação técnica, o que caracteriza um atendimento assertivo?',
        options: [
          'Utilizar siglas complexas para demonstrar superioridade técnica.',
          'Ouvir com empatia, explicar em linguagem clara e confirmar se o usuário conseguiu executar a orientação.',
          'Encerrar o chamado sem validar o funcionamento da solução.',
        ],
      },
      {
        question: '3. Qual prática contribui para a responsabilidade socioambiental na área de Informática (TI Verde)?',
        options: [
          'Descartar baterias e placas queimadas no lixo orgânico comum.',
          'Destinar resíduos eletroeletrônicos para pontos de logística reversa e reciclagem certificada.',
          'Manter servidores ociosos ligados sem gerenciamento de energia.',
        ],
      },
    ],
    correctAnswers: [1, 1, 1],
    explanation: 'A atuação ética em TI combina sigilo e conformidade com a LGPD, comunicação clara sem jargões excludentes e descarte ambientalmente correto de lixo eletrônico.',
  },
  'info-disc-03': {
    disciplineId: 'info-disc-03',
    disciplineCode: 'TI-103',
    lessonId: 'info-disc-03-aula-1',
    lessonTitle: 'Aula 01: Kernel, Processos, Memória Virtual e Administração de Sistemas',
    questions: [
      {
        question: '1. Qual é a função da memória virtual gerenciada pelo sistema operacional?',
        options: [
          'Substituir fisicamente os módulos de RAM por cabos de rede.',
          'Estender o espaço de endereçamento utilizando paginação em disco e isolar o espaço de memória entre processos.',
          'Apagar arquivos temporários sempre que o usuário abre o terminal.',
        ],
      },
      {
        question: '2. Em sistemas Linux, qual comando altera as permissões de acesso de um arquivo ou script para leitura, escrita e execução pelo dono e leitura para o grupo (740)?',
        options: [
          'chmod 740 script.sh',
          'mkdir 740 script.sh',
          'ping 740 script.sh',
        ],
      },
      {
        question: '3. Qual diferença fundamental existe entre o sistema de arquivos NTFS (Windows) e o ext4 (Linux) em relação a sistemas básicos antigos como FAT32?',
        options: [
          'Ambos suportam journaling, controle granular de permissões e arquivos superiores a 4 GB.',
          'Nenhum deles permite criação de diretórios.',
          'FAT32 é mais seguro que NTFS e ext4 contra quedas de energia.',
        ],
      },
    ],
    correctAnswers: [1, 0, 0],
    explanation: 'A memória virtual isola processos e usa paginação; chmod define permissões octais no Linux; NTFS e ext4 oferecem journaling, permissões e suporte a arquivos grandes.',
  },
  'info-disc-04': {
    disciplineId: 'info-disc-04',
    disciplineCode: 'TI-104',
    lessonId: 'info-disc-04-aula-1',
    lessonTitle: 'Aula 01: Algoritmos, Estruturas de Controle e Teste de Mesa',
    questions: [
      {
        question: '1. Em lógica de programação, qual é a utilidade do "teste de mesa" antes ou durante a codificação?',
        options: [
          'Medir a temperatura do processador durante a compilação.',
          'Simular manualmente a execução linha a linha, acompanhando a evolução das variáveis para validar a lógica.',
          'Substituir o uso de estruturas condicionais por comentários.',
        ],
      },
      {
        question: '2. Se uma condição lógica exige que a nota seja >= 7.0 E a frequência >= 75%, qual operador lógico booleano deve conectar as duas expressões?',
        options: [
          'OU (OR)',
          'E (AND)',
          'NÃO (NOT)',
        ],
      },
      {
        question: '3. Quando um algoritmo precisa executar um bloco de instruções um número conhecido de vezes (por exemplo, ler 10 notas), qual estrutura é mais indicada?',
        options: [
          'Laço contado (Para / for).',
          'Apenas desvio simples (Se / if) sem repetição.',
          'Declaração de 10 programas separados.',
        ],
      },
    ],
    correctAnswers: [1, 1, 0],
    explanation: 'O teste de mesa valida a lógica passo a passo, o operador AND exige cumprimento simultâneo de todas as condições e o laço contado (for) é ideal para repetições definidas.',
  },
  'info-disc-05': {
    disciplineId: 'info-disc-05',
    disciplineCode: 'TI-105',
    lessonId: 'info-disc-05-aula-1',
    lessonTitle: 'Aula 01: Hardware, Proteção ESD, POST e Manutenção de Computadores',
    questions: [
      {
        question: '1. Antes de manusear módulos de memória RAM ou placa-mãe dentro de um gabinete, qual procedimento previne danos por descarga eletrostática (ESD)?',
        options: [
          'Desligar da tomada, descarregar capacitores e utilizar pulseira antiestática aterrada ou tapete ESD.',
          'Manter o computador ligado na tomada para identificar faíscas.',
          'Trabalhar sobre tapete sintético usando luvas de lã.',
        ],
      },
      {
        question: '2. Ao ligar o computador, o POST (Power-On Self-Test) emite bips contínuos sem vídeo no monitor. Qual é o procedimento inicial de diagnóstico?',
        options: [
          'Formatar imediatamente o SSD sem abrir o gabinete.',
          'Consultar a tabela de códigos de bip do fabricante da BIOS/UEFI e verificar encaixe/limpeza dos módulos de RAM e vídeo.',
          'Trocar o cabo de rede RJ-45.',
        ],
      },
      {
        question: '3. Qual é a diferença prática entre manutenção preventiva e manutenção corretiva em estações de trabalho?',
        options: [
          'Preventiva antecipa falhas (limpeza interna, troca de pasta térmica, verificação S.M.A.R.T.); corretiva restaura o equipamento após defeito ocorrido.',
          'Corretiva ocorre antes da compra e preventiva apenas após perda total.',
          'Não existe diferença entre as duas.',
        ],
      },
    ],
    correctAnswers: [0, 1, 0],
    explanation: 'Proteção contra ESD evita queima silenciosa de circuitos, códigos POST orientam falhas de inicialização e a manutenção preventiva reduz paradas não planejadas.',
  },
  'info-disc-06': {
    disciplineId: 'info-disc-06',
    disciplineCode: 'TI-106',
    lessonId: 'info-disc-06-aula-1',
    lessonTitle: 'Aula 01: Estrutura de Projetos Técnicos em TI e Normas ABNT',
    questions: [
      {
        question: '1. Em um projeto técnico de Informática, o que deve constar na seção de Escopo e Objetivos?',
        options: [
          'Apenas opiniões pessoais sem definição de entregas ou prazos.',
          'Delimitação clara do problema, objetivo geral, objetivos específicos mensuráveis e fronteiras do que será entregue.',
          'Somente o preço de venda sem explicar o produto.',
        ],
      },
      {
        question: '2. Para que serve a EAP (Estrutura Analítica do Projeto) ou cronograma de marcos em projetos de TI?',
        options: [
          'Dividir o projeto em pacotes de trabalho menores, facilitando estimativa de prazos, responsáveis e acompanhamento.',
          'Impedir alterações controladas de requisitos.',
          'Substituir a documentação de testes.',
        ],
      },
      {
        question: '3. Qual norma e prática acadêmica garante integridade documental em relatórios técnicos brasileiros?',
        options: [
          'Citação correta de fontes e formatação padronizada segundo as normas da ABNT.',
          'Copiar textos técnicos da internet sem referência bibliográfica.',
          'Omitir metodologia e resultados obtidos.',
        ],
      },
    ],
    correctAnswers: [1, 0, 0],
    explanation: 'Projetos técnicos bem estruturados definem escopo mensurável, quebram atividades em cronogramas/EAP e citam referências segundo padrões da ABNT.',
  },
  'info-disc-07': {
    disciplineId: 'info-disc-07',
    disciplineCode: 'TI-107',
    lessonId: 'info-disc-07-aula-1',
    lessonTitle: 'Aula 01: Prática Supervisionada I — Estações, SO e Documentação',
    questions: [
      {
        question: '1. Antes de formatar ou reinstalar o sistema operacional em uma estação de usuário na prática supervisionada, qual etapa é obrigatória?',
        options: [
          'Apagar todas as partições imediatamente para ganhar tempo.',
          'Realizar inventário dos aplicativos necessários e backup verificado dos dados do usuário.',
          'Desativar a senha de administrador permanentemente.',
        ],
      },
      {
        question: '2. Após montar e instalar o sistema operacional em um computador, o que o checklist de entrega deve validar?',
        options: [
          'Reconhecimento correto de CPU/RAM/disco, drivers atualizados, conectividade de rede, temperatura estável e ativação de proteção básica.',
          'Apenas se o LED frontal acende.',
          'Somente a troca do papel de parede.',
        ],
      },
      {
        question: '3. Qual é a função do relatório técnico da Prática Profissional Supervisionada I?',
        options: [
          'Registrar diagnóstico inicial, procedimentos executados, evidências de testes e recomendações de manutenção ao cliente/orientador.',
          'Servir apenas como folha de assinatura em branco.',
          'Substituir o certificado de conclusão do curso.',
        ],
      },
    ],
    correctAnswers: [1, 0, 0],
    explanation: 'Na prática técnica de suporte, backup validado antes de qualquer intervenção, checklist pós-serviço e relatório documentado garantem segurança e rastreabilidade.',
  },
  'info-disc-08': {
    disciplineId: 'info-disc-08',
    disciplineCode: 'TI-201',
    lessonId: 'info-disc-08-aula-1',
    lessonTitle: 'Aula 01: Estruturas de Dados, Funções, Arquivos e POO em Python',
    questions: [
      {
        question: '1. Em Python 3, qual estrutura nativa armazena pares chave-valor com busca rápida média em O(1)?',
        options: [
          'list (lista)',
          'dict (dicionário)',
          'tuple (tupla)',
        ],
      },
      {
        question: '2. Por que é boa prática abrir arquivos em Python utilizando o gerenciador de contexto `with open(...) as f:`?',
        options: [
          'Porque garante o fechamento automático do descritor de arquivo mesmo se ocorrer uma exceção durante a leitura ou escrita.',
          'Porque transforma arquivos binários em imagens automaticamente.',
          'Porque impede o uso de codificação UTF-8.',
        ],
      },
      {
        question: '3. Na Programação Orientada a Objetos em Python, qual método especial inicializa os atributos de uma nova instância da classe?',
        options: [
          '__init__',
          '__delete__',
          '__import__',
        ],
      },
    ],
    correctAnswers: [1, 0, 0],
    explanation: 'Dicionários (dict) indexam pares chave-valor rapidamente, `with open` assegura fechamento seguro de recursos e `__init__` inicializa objetos recém-criados.',
  },
  'info-disc-09': {
    disciplineId: 'info-disc-09',
    disciplineCode: 'TI-202',
    lessonId: 'info-disc-09-aula-1',
    lessonTitle: 'Aula 01: Modelagem DER/MER, Normalização e SQL Fundamental',
    questions: [
      {
        question: '1. Qual é o objetivo da Terceira Forma Normal (3FN) na modelagem relacional?',
        options: [
          'Duplicar colunas repetidas em todas as tabelas para evitar chaves estrangeiras.',
          'Eliminar dependências transitivas entre atributos não chave, reduzindo redundâncias e anomalias de atualização.',
          'Permitir valores nulos em todas as chaves primárias.',
        ],
      },
      {
        question: '2. Em SQL, qual comando pertence à categoria DDL (Data Definition Language) para criar uma tabela no banco de dados?',
        options: [
          'CREATE TABLE alunos (...);',
          'SELECT * FROM alunos;',
          'UPDATE alunos SET nome = ...;',
        ],
      },
      {
        question: '3. Qual é a função de uma Chave Estrangeira (FOREIGN KEY) entre as tabelas `matriculas` e `alunos`?',
        options: [
          'Garantir integridade referencial, impedindo que uma matrícula aponte para um aluno inexistente.',
          'Apagar automaticamente o banco inteiro após cada consulta.',
          'Criptografar senhas no navegador.',
        ],
      },
    ],
    correctAnswers: [1, 0, 0],
    explanation: 'A 3FN remove dependências transitivas, CREATE TABLE define estrutura via DDL e a FOREIGN KEY impõe integridade referencial entre entidades.',
  },
  'info-disc-10': {
    disciplineId: 'info-disc-10',
    disciplineCode: 'TI-203',
    lessonId: 'info-disc-10-aula-1',
    lessonTitle: 'Aula 01: Cabeamento, Ativos de Rede e Segurança Perimetral',
    questions: [
      {
        question: '1. Qual equipamento atua tipicamente na Camada 2 (Enlace) encaminhando quadros Ethernet com base em endereços MAC?',
        options: [
          'Switch gerenciável/L2.',
          'Repetidor passivo analógico sem memória.',
          'Modem discado.',
        ],
      },
      {
        question: '2. Em redes locais cabeadas com par trançado UTP (Cat5e/Cat6), qual é a função dos padrões TIA/EIA-568A e 568B?',
        options: [
          'Definir a sequência padronizada de pinagem dos condutores para assegurar integridade elétrica e evitar diafonia.',
          'Estabelecer a senha padrão de roteadores Wi-Fi.',
          'Substituir endereços IP públicos.',
        ],
      },
      {
        question: '3. Qual combinação fortalece efetivamente a segurança de uma rede sem fio corporativa?',
        options: [
          'Rede aberta sem senha com SSID oculto apenas.',
          'Criptografia WPA2/WPA3-Enterprise ou WPA3-Personal forte, segmentação em VLANs para visitantes e firewall ativo.',
          'Uso do protocolo obsoleto WEP com senha de 4 dígitos.',
        ],
      },
    ],
    correctAnswers: [0, 0, 1],
    explanation: 'Switches encaminham quadros por MAC na Camada 2, TIA/EIA-568 padroniza a crimpagem UTP e redes seguras combinam WPA2/WPA3, segmentação por VLAN e firewall.',
  },
  'info-disc-11': {
    disciplineId: 'info-disc-11',
    disciplineCode: 'TI-204',
    lessonId: 'info-disc-11-aula-1',
    lessonTitle: 'Aula 01: OSI, TCP/IP, Sub-redes CIDR e Diagnóstico de Redes',
    questions: [
      {
        question: '1. Em uma sub-rede IPv4 `192.168.10.0/24`, quantos endereços são utilizáveis para hosts finais?',
        options: [
          '256 endereços.',
          '254 endereços (excluindo o endereço de rede .0 e o broadcast .255).',
          '128 endereços.',
        ],
      },
      {
        question: '2. Qual diferença principal distingue os protocolos de transporte TCP e UDP?',
        options: [
          'TCP é orientado à conexão com garantia de entrega e ordenação (ex.: HTTPS, SSH); UDP não estabelece conexão e prioriza baixa latência (ex.: DNS, streaming).',
          'UDP sempre criptografa pacotes e TCP não usa portas.',
          'Ambos operam exclusivamente na camada física.',
        ],
      },
      {
        question: '3. Qual utilitário de diagnóstico verifica conectividade IP básica utilizando mensagens Echo Request/Reply do protocolo ICMP?',
        options: [
          'ping',
          'chmod',
          'tar',
        ],
      },
    ],
    correctAnswers: [1, 0, 0],
    explanation: 'Uma rede /24 possui 256 IPs totais e 254 válidos para hosts; TCP garante confiabilidade enquanto UDP prioriza agilidade; e `ping` testa alcance via ICMP.',
  },
  'info-disc-12': {
    disciplineId: 'info-disc-12',
    disciplineCode: 'TI-205',
    lessonId: 'info-disc-12-aula-1',
    lessonTitle: 'Aula 01: DHCP, DNS, SSH, HTTP/HTTPS e Administração de Serviços',
    questions: [
      {
        question: '1. Qual serviço de rede é responsável por atribuir automaticamente endereço IP, máscara, gateway padrão e servidores DNS aos dispositivos clientes?',
        options: [
          'DHCP (Dynamic Host Configuration Protocol).',
          'SMTP (Simple Mail Transfer Protocol).',
          'FTP (File Transfer Protocol).',
        ],
      },
      {
        question: '2. Para que serve o serviço DNS (Domain Name System)?',
        options: [
          'Criptografar discos rígidos localmente.',
          'Traduzir nomes de domínio legíveis (ex.: campus.ia.br) em endereços IP (A/AAAA) e registros de serviço.',
          'Substituir cabos de fibra óptica.',
        ],
      },
      {
        question: '3. Por que o protocolo SSH (porta 22) deve substituir o antigo Telnet (porta 23) na administração remota de servidores?',
        options: [
          'Porque o SSH criptografa toda a sessão e autenticação, enquanto o Telnet trafega credenciais em texto claro.',
          'Porque o Telnet só funciona em placas de som.',
          'Porque o SSH não exige usuário ou chave.',
        ],
      },
    ],
    correctAnswers: [0, 1, 0],
    explanation: 'DHCP automatiza configurações IP, DNS resolve nomes em IPs e SSH protege o acesso administrativo remoto com criptografia forte.',
  },
  'info-disc-13': {
    disciplineId: 'info-disc-13',
    disciplineCode: 'TI-206',
    lessonId: 'info-disc-13-aula-1',
    lessonTitle: 'Aula 01: Prática Supervisionada II — Aplicação Python, Banco e Rede',
    questions: [
      {
        question: '1. Ao conectar uma aplicação Python a um banco de dados em rede, como devem ser tratadas as credenciais de acesso (host, usuário, senha)?',
        options: [
          'Escritas diretamente no código-fonte publicado em repositório aberto.',
          'Armazenadas em variáveis de ambiente protegidas (.env fora do versionamento) e nunca expostas no código público.',
          'Compartilhadas em arquivo texto na área de trabalho pública.',
        ],
      },
      {
        question: '2. Durante os testes integrados do projeto do Módulo II, qual verificação confirma que o serviço de banco de dados está acessível pela rede autorizada?',
        options: [
          'Validação de resolução DNS/IP, porta do SGBD aberta apenas para a sub-rede/aplicação permitida e execução de consulta de teste autenticada.',
          'Desabilitar o firewall para toda a internet.',
          'Reiniciar o roteador a cada requisição.',
        ],
      },
      {
        question: '3. Qual artefato sintetiza a entrega da Prática Profissional Supervisionada II?',
        options: [
          'Diagrama de topologia de rede, script/modelo relacional validado, código Python modular e relatório técnico de testes.',
          'Apenas uma captura de tela sem código ou esquema.',
          'Exclusivamente o endereço MAC do computador.',
        ],
      },
    ],
    correctAnswers: [1, 0, 0],
    explanation: 'A integração segura entre Python, banco e rede exige segredos isolados em variáveis de ambiente, validação controlada de conectividade e documentação completa.',
  },
  'info-disc-14': {
    disciplineId: 'info-disc-14',
    disciplineCode: 'TI-301',
    lessonId: 'info-disc-14-aula-1',
    lessonTitle: 'Aula 01: Help-Desk, Service-Desk, ITIL e Gestão de SLA',
    questions: [
      {
        question: '1. Qual distinção conceitual existe entre "Incidente" e "Problema" na gestão de serviços de TI (ITIL)?',
        options: [
          'Incidente é qualquer interrupção ou redução de qualidade não planejada de um serviço; Problema é a causa-raiz de um ou mais incidentes.',
          'São sinônimos exatos sem diferença operacional.',
          'Problema refere-se apenas a compras de novos monitores.',
        ],
      },
      {
        question: '2. Para que serve o SLA (Service Level Agreement / Acordo de Nível de Serviço) em um Service-Desk?',
        options: [
          'Definir formalmente prazos de resposta, tempo máximo de resolução, prioridades e metas de disponibilidade acordadas com o cliente.',
          'Impedir que usuários abram chamados fora da segunda-feira.',
          'Substituir o treinamento dos analistas de Nível 1.',
        ],
      },
      {
        question: '3. Como uma Base de Conhecimento (KB) bem mantida impacta os indicadores do suporte técnico?',
        options: [
          'Aumenta a taxa de resolução no primeiro contato (FCR) e reduz o tempo médio de atendimento (MTTR).',
          'Aumenta o retrabalho porque ninguém deve consultar soluções anteriores.',
          'Elimina a necessidade de registrar chamados no sistema.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'A ITIL distingue incidente (sintoma/interrupção) de problema (causa-raiz), usa SLA para governança de prazos e reduz o MTTR via Base de Conhecimento.',
  },
  'info-disc-15': {
    disciplineId: 'info-disc-15',
    disciplineCode: 'TI-302',
    lessonId: 'info-disc-15-aula-1',
    lessonTitle: 'Aula 01: IA Generativa, RAG e Segurança no Suporte e Desenvolvimento',
    questions: [
      {
        question: '1. Por que códigos ou procedimentos técnicos gerados por assistentes de IA devem passar por revisão e testes humanos antes de ir para produção?',
        options: [
          'Porque modelos de IA podem gerar alucinações, dependências inexistentes ou falhas de segurança e lógica.',
          'Porque compiladores bloqueiam qualquer código digitado rapidamente.',
          'Apenas para aumentar o tempo de desenvolvimento.',
        ],
      },
      {
        question: '2. Qual é o benefício da estratégia RAG (Retrieval-Augmented Generation) em um Tutor IA ou sistema de Help-Desk?',
        options: [
          'Fundamentar a resposta recuperando trechos verificados da base documental oficial do curso/empresa, reduzindo invenções.',
          'Apagar o banco de conhecimento antigo automaticamente.',
          'Permitir que o modelo invente normas sem consultar documentos.',
        ],
      },
      {
        question: '3. Qual informação NUNCA deve ser colada em prompts de ferramentas públicas de IA generativa?',
        options: [
          'Exemplos didáticos genéricos de sintaxe Python.',
          'Senhas, chaves de API, dados pessoais sensíveis de clientes (LGPD) e segredos corporativos.',
          'Dúvidas conceituais sobre laços de repetição.',
        ],
      },
    ],
    correctAnswers: [0, 0, 1],
    explanation: 'IA no suporte e desenvolvimento exige revisão humana rigorosa, uso de RAG sobre documentos confiáveis e proteção absoluta contra vazamento de segredos e dados pessoais.',
  },
  'info-disc-16': {
    disciplineId: 'info-disc-16',
    disciplineCode: 'TI-303',
    lessonId: 'info-disc-16-aula-1',
    lessonTitle: 'Aula 01: SQL Avançado, Índices, Transações ACID e NoSQL',
    questions: [
      {
        question: '1. Para que serve a criação de um índice B-Tree em colunas frequentemente usadas em cláusulas WHERE ou JOIN de uma tabela grande?',
        options: [
          'Acelerar substancialmente as buscas evitando varreduras sequenciais completas (Full Table Scan) em toda a tabela.',
          'Remover automaticamente todas as chaves estrangeiras.',
          'Impedir a inserção de novos registros.',
        ],
      },
      {
        question: '2. Em uma transferência financeira entre duas contas bancárias dentro de uma transação SQL, o que garante a propriedade da Atomicidade (do acrônimo ACID)?',
        options: [
          'Ou todas as operações (débito e crédito) são confirmadas juntas (COMMIT), ou todas são desfeitas (ROLLBACK) em caso de falha.',
          'O débito ocorre mesmo se o crédito falhar permanentemente.',
          'Os dados ficam salvos apenas no navegador do cliente.',
        ],
      },
      {
        question: '3. Quando um banco de dados NoSQL orientado a documentos (como MongoDB) costuma ser uma escolha complementar adequada?',
        options: [
          'Quando os dados possuem estrutura semiestruturada variável (JSON) e exigem escalabilidade horizontal flexível.',
          'Quando o objetivo é impedir qualquer consulta por chaves.',
          'Exclusivamente para substituir planilhas impressas em papel.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'Índices B-Tree otimizam consultas SQL, transações atômicas evitam estados parciais inconsistentes e bancos NoSQL complementam o modelo relacional em dados flexíveis.',
  },
  'info-disc-17': {
    disciplineId: 'info-disc-17',
    disciplineCode: 'TI-304',
    lessonId: 'info-disc-17-aula-1',
    lessonTitle: 'Aula 01: HTML5 Semântico, CSS3 Responsivo, JavaScript e APIs REST',
    questions: [
      {
        question: '1. Qual benefício traz o uso de tags semânticas HTML5 (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`) no desenvolvimento web?',
        options: [
          'Melhora a acessibilidade para leitores de tela, a organização do código e a indexação por mecanismos de busca (SEO).',
          'Substitui completamente a necessidade de CSS ou JavaScript.',
          'Impede que a página abra em dispositivos móveis.',
        ],
      },
      {
        question: '2. Em uma API RESTful sobre HTTP, quais métodos correspondem tipicamente à leitura de recursos e à criação de um novo registro?',
        options: [
          'GET para leitura e POST para criação.',
          'DELETE para leitura e HEAD para exclusão.',
          'POST para leitura e GET para apagar tabelas.',
        ],
      },
      {
        question: '3. Qual prática de segurança web previne vulnerabilidades de XSS (Cross-Site Scripting) no frontend?',
        options: [
          'Concatenar strings digitadas pelo usuário diretamente dentro de `innerHTML` sem sanitização.',
          'Usar vinculação segura de texto (`textContent` / bindings seguros do framework) e validar/escapar entradas no servidor e cliente.',
          'Salvar senhas em texto claro na URL.',
        ],
      },
    ],
    correctAnswers: [0, 0, 1],
    explanation: 'HTML5 semântico fortalece acessibilidade e SEO, REST usa verbos HTTP padronizados (GET/POST) e bindings seguros previnem ataques XSS.',
  },
  'info-disc-18': {
    disciplineId: 'info-disc-18',
    disciplineCode: 'TI-305',
    lessonId: 'info-disc-18-aula-1',
    lessonTitle: 'Aula 01: Pirâmide de Testes, Caixa-Preta/Branca e Automação com Pytest',
    questions: [
      {
        question: '1. Na técnica de teste funcional (caixa-preta) conhecida como "Análise de Valor-Limite", se um campo aceita notas de 0.0 a 10.0, quais valores são prioritários testar?',
        options: [
          'Apenas o número 5.0.',
          'As fronteiras exatas e adjacentes: -0.1, 0.0, 0.1, 9.9, 10.0 e 10.1.',
          'Somente strings vazias.',
        ],
      },
      {
        question: '2. Por que os testes unitários ocupam a base da Pirâmide de Testes de Software?',
        options: [
          'Porque são rápidos, isolados, baratos de manter e detectam regressões lógicas precocemente em funções e classes.',
          'Porque substituem totalmente a análise de requisitos do cliente.',
          'Porque só podem ser executados manualmente uma vez por ano.',
        ],
      },
      {
        question: '3. O que deve conter obrigatoriamente um bom relato de defeito (bug report)?',
        options: [
          'Apenas a frase "o sistema deu erro".',
          'Título claro, ambiente, passos exatos para reproduzir, resultado obtido, resultado esperado e evidência (print/log).',
          'Somente a opinião sobre quem programou a tela.',
        ],
      },
    ],
    correctAnswers: [1, 0, 1],
    explanation: 'Testes de valor-limite verificam bordas críticas, testes unitários dão feedback rápido na base da pirâmide e relatórios completos de bug aceleram a correção.',
  },
  'info-disc-19': {
    disciplineId: 'info-disc-19',
    disciplineCode: 'TI-306',
    lessonId: 'info-disc-19-aula-1',
    lessonTitle: 'Aula 01: Arquitetura IoT, Sensores, Protocolo MQTT e Segurança',
    questions: [
      {
        question: '1. Em uma solução de Internet das Coisas (IoT) usando o protocolo MQTT, como funciona o modelo de comunicação?',
        options: [
          'Baseado em Publish/Subscribe intermediado por um Broker, onde sensores publicam em tópicos e aplicações assinam os tópicos de interesse.',
          'Exclusivamente por impressão física de gráficos em papel.',
          'Sem uso de qualquer endereço de rede ou servidor intermediário.',
        ],
      },
      {
        question: '2. Qual é a função de um transdutor/sensor (ex.: DHT22 de temperatura e umidade) conectado a um microcontrolador como o ESP32?',
        options: [
          'Captar grandezas físicas do ambiente e convertê-las em sinais elétricos/digitais para leitura e transmissão.',
          'Substituir o banco de dados PostgreSQL na nuvem.',
          'Compilar aplicações web em CSS.',
        ],
      },
      {
        question: '3. Qual falha grave de segurança é comum em dispositivos IoT mal configurados e como evitá-la?',
        options: [
          'Manter senhas padrão de fábrica e tráfego sem TLS; deve-se exigir credenciais únicas, firmware atualizado e comunicação criptografada.',
          'Desligar o sensor durante a noite.',
          'Usar cabos de cor diferente na bancada.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'MQTT desacopla produtores e consumidores via Broker em tópicos, sensores convertem grandezas físicas em telemetria e segurança IoT começa removendo credenciais padrão e usando TLS.',
  },
  'info-disc-20': {
    disciplineId: 'info-disc-20',
    disciplineCode: 'TI-307',
    lessonId: 'info-disc-20-aula-1',
    lessonTitle: 'Aula 01: Prática Supervisionada III — Projeto Integrador de Informática',
    questions: [
      {
        question: '1. No projeto integrador da Prática Profissional Supervisionada III, como as camadas técnicas do curso convergem?',
        options: [
          'A solução combina interface Web responsiva, API/lógica estruturada, banco de dados relacional, testes de qualidade, segurança e documentação.',
          'Cada disciplina entrega apenas textos isolados sem relação com um sistema funcional.',
          'Elimina-se a etapa de testes para economizar tempo.',
        ],
      },
      {
        question: '2. Qual critério determina a aprovação final de cada componente do Pré-Curso Técnico em Informática na plataforma CAMPUS IA?',
        options: [
          'Cumprimento das etapas da aula e obtenção de nota igual ou superior a 7,0 na avaliação final validada pelo servidor.',
          'Apenas clicar no nome do módulo na página inicial.',
          'Aprovação automática baseada nas 1.200 horas da matriz oficial sem realizar avaliações.',
        ],
      },
      {
        question: '3. Sobre a carga horária registrada no certificado preparatório da CAMPUS IA ao concluir os 20 componentes de Informática:',
        options: [
          'O certificado registra exatamente 200 horas (20 componentes × 10h), mantendo as 1.200 horas da matriz oficial apenas como referência curricular.',
          'O certificado emite automaticamente 1.200 horas sem cumprir as regras do pré-curso.',
          'Os componentes de IA, RH, Turismo e Análises Clínicas são somados no mesmo certificado.',
        ],
      },
    ],
    correctAnswers: [0, 0, 0],
    explanation: 'A Prática Supervisionada III consolida o sistema completo com qualidade e documentação, seguindo a regra independente da CAMPUS IA de 20 componentes × 10h = 200 horas.',
  },
};
