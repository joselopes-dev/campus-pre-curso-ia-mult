import type { FixationQuizData } from './fixation-quizzes.ts';

export const JOGOS_DIGITAIS_FIXATION_QUIZZES: Record<string, FixationQuizData> = {
  'jd-disc-01': {
    disciplineId: 'jd-disc-01',
    disciplineCode: 'JD-101',
    lessonId: 'jd-disc-01-aula-1',
    lessonTitle: 'Aula 01: Fundamentos de Jogos Digitais, MDA e Gamificação Ética',
    questions: [
      {
        question: '1. No framework MDA (Mechanics, Dynamics, Aesthetics) aplicado ao design de jogos e gamificação, qual alternativa descreve corretamente a relação entre esses três níveis?',
        options: [
          'Mecânicas são as regras e ações implementadas no código; Dinâmicas são os comportamentos emergentes durante o uso; Estética representa as respostas emocionais desejadas no jogador.',
          'Estética refere-se exclusivamente aos arquivos de textura 3D, sem relação com a experiência do jogador.',
          'Mecânicas só existem em jogos de tabuleiro físicos e não se aplicam a sistemas digitais.',
        ],
      },
      {
        question: '2. Ao aplicar gamificação em um ambiente educacional ou corporativo, qual prática promove engajamento sustentável e ético?',
        options: [
          'Substituir completamente o conteúdo pedagógico por pontos aleatórios sem vínculo com os objetivos de aprendizagem.',
          'Combinar metas claras, feedback imediato e autonomia de escolha com motivação intrínseca, evitando mecânicas manipulativas.',
          'Expor publicamente o desempenho dos últimos colocados para gerar constrangimento competitivo.',
        ],
      },
      {
        question: '3. Na plataforma CAMPUS IA, como a carga horária do Pré-Curso Técnico em Programação de Jogos Digitais é organizada?',
        options: [
          'Carga horária variável sem controle de módulos nem avaliação final.',
          'Apenas 30 horas totais sem separação entre os Módulos I, II e III.',
          '19 componentes curriculares padronizados em 10 horas cada (190h na CAMPUS IA), preservando as 1.000h da matriz CETAM como referência documental.',
        ],
      },
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'O framework MDA conecta regras (Mecânicas), comportamento em execução (Dinâmicas) e experiência emocional (Estética). Na gamificação ética, elementos de jogo reforçam autonomia e propósito; na CAMPUS IA, cada componente tem 10h (19 × 10h = 190h).',
  },

  'jd-disc-02': {
    disciplineId: 'jd-disc-02',
    disciplineCode: 'JD-102',
    lessonId: 'jd-disc-02-aula-1',
    lessonTitle: 'Aula 01: Algoritmos, Operadores Lógicos, Matrizes e Modularização',
    questions: [
      {
        question: '1. Em um algoritmo de jogo de plataforma, a condição "podePular = estaNoChao && !estaAtordoado" utiliza operadores lógicos para decidir o salto. Quando "podePular" será verdadeiro?',
        options: [
          'Sempre que o jogador estiver atordoado no ar.',
          'Somente quando "estaNoChao" for verdadeiro E "estaAtordoado" for falso.',
          'Quando pelo menos uma das duas condições for falsa, independentemente do chão.',
        ],
      },
      {
        question: '2. Para representar um mapa quadriculado de fase (tilemap) com 10 linhas e 15 colunas e verificar colisões em cada célula, qual estrutura básica de lógica é mais indicada?',
        options: [
          'Uma matriz bidimensional combinada com laços de repetição aninhados para percorrer linhas e colunas.',
          'Apenas uma única variável booleana global sem indexação de posição.',
          'Cento e cinquenta variáveis individuais nomeadas manualmente sem uso de vetores.',
        ],
      },
      {
        question: '3. Por que o teste de mesa e a modularização em funções são essenciais ao programar regras de jogos?',
        options: [
          'Aumentam propositalmente o acoplamento para impedir a depuração.',
          'Eliminam a necessidade de definir tipos de dados ou condições de parada em laços.',
          'Permitem rastrear mudanças de estado passo a passo, isolar erros lógicos e reutilizar comportamentos sem duplicar código.',
        ],
      },
    ],
    correctAnswers: [1, 0, 2],
    explanation:
      'Operadores booleanos combinados controlam regras de estado, matrizes 2D com laços aninhados modelam mapas em grade e funções modulares com teste de mesa facilitam depuração e manutenção.',
  },

  'jd-disc-03': {
    disciplineId: 'jd-disc-03',
    disciplineCode: 'JD-103',
    lessonId: 'jd-disc-03-aula-1',
    lessonTitle: 'Aula 01: Vetores, Trigonometria e Transformações para Jogos',
    questions: [
      {
        question: '1. Ao mover um personagem na diagonal usando direção (1, 1) sem normalização, a velocidade resultante fica aproximadamente 41,4% maior do que nos eixos cardeais. Como corrigir matematicamente esse problema?',
        options: [
          'Normalizando o vetor direção (dividindo-o pela sua magnitude √2) antes de multiplicá-lo pela velocidade escalar e pelo deltaTime.',
          'Multiplicando o vetor por zero sempre que duas teclas forem pressionadas simultaneamente.',
          'Substituindo a subtração de vetores por números inteiros aleatórios.',
        ],
      },
      {
        question: '2. Qual operação vetorial permite determinar rapidamente se um inimigo está à frente ou atrás do campo de visão do jogador?',
        options: [
          'Fatorial da posição X somado à área do retângulo da tela.',
          'Produto escalar (Dot Product) entre o vetor normalizado de visão do personagem e o vetor direção até o alvo.',
          'Conversão da textura de sprite para escala de cinza.',
        ],
      },
      {
        question: '3. Em transformações geométricas 2D/3D aplicadas a objetos de cena, qual ordem padrão evita distorções inesperadas na posição final em torno da origem?',
        options: [
          'Aplicar apenas Translação e descartar matrizes homogêneas.',
          'Aplicar Escala, depois Rotação e por último Translação (SRT).',
          'Executar a divisão por zero na matriz identidade.',
        ],
      },
    ],
    correctAnswers: [0, 1, 1],
    explanation:
      'A normalização garante magnitude unitária (1) evitando movimento diagonal acelerado; o Produto Escalar mede alinhamento angular entre vetores; e a composição SRT preserva pivôs locais durante escala e rotação.',
  },

  'jd-disc-04': {
    disciplineId: 'jd-disc-04',
    disciplineCode: 'JD-104',
    lessonId: 'jd-disc-04-aula-1',
    lessonTitle: 'Aula 01: GDD, Core Loop, Flow e Prototipagem em Game Design',
    questions: [
      {
        question: '1. Qual é a função principal do Core Loop (ciclo central) no Game Design?',
        options: [
          'Listar exclusivamente os requisitos mínimos de placa de vídeo na loja digital.',
          'Descrever a sequência repetitiva fundamental de ações, desafios e recompensas que sustenta o engajamento minuto a minuto do jogador.',
          'Substituir totalmente os testes com jogadores reais após o lançamento.',
        ],
      },
      {
        question: '2. Segundo a teoria do Flow (Csíkszentmihályi) aplicada ao balanceamento de níveis, o que ocorre quando a dificuldade cresce muito além da habilidade atual do jogador?',
        options: [
          'O jogador tende a experimentar frustração e ansiedade, podendo abandonar a partida.',
          'O jogo entra automaticamente em modo de tutorial passivo infinito.',
          'A curva de aprendizado torna-se perfeitamente equilibrada sem necessidade de feedback.',
        ],
      },
      {
        question: '3. Por que protótipos em papel e sessões iniciais de playtesting são recomendados antes de escrever código complexo?',
        options: [
          'Impedem qualquer mudança no Game Design Document durante a produção.',
          'Eliminam a necessidade de programação nas etapas seguintes do projeto.',
          'Permitem validar clareza das regras, ritmo e diversão com baixo custo, descobrindo falhas de design precocemente.',
        ],
      },
    ],
    correctAnswers: [1, 0, 2],
    explanation:
      'O Core Loop define a experiência central recorrente; o canal de Flow equilibra desafio e habilidade; e o playtest em protótipos de baixa fidelidade valida mecânicas antes de investir alto esforço técnico.',
  },

  'jd-disc-05': {
    disciplineId: 'jd-disc-05',
    disciplineCode: 'JD-105',
    lessonId: 'jd-disc-05-aula-1',
    lessonTitle: 'Aula 01: Spritesheets, Tilesets, Cores e Assets Visuais 2D',
    questions: [
      {
        question: '1. Qual é a principal vantagem técnica de consolidar vários quadros de animação em um único Spritesheet (ou Texture Atlas) em vez de carregar dezenas de arquivos PNG separados?',
        options: [
          'Impedir que o motor gráfico aplique transparência alfa nos personagens.',
          'Reduzir trocas de estado de textura na GPU (draw calls) e melhorar o uso de memória de vídeo.',
          'Aumentar propositalmente o tempo de carregamento inicial em disco.',
        ],
      },
      {
        question: '2. Na direção de arte e interface de jogos 2D, como garantir leitura imediata entre personagens interativos e o cenário de fundo?',
        options: [
          'Controlando contraste de valor/luminosidade e saturação entre primeiro plano (sprites interativos) e plano de fundo (background).',
          'Usando exatamente a mesma cor e o mesmo brilho no fundo e nos projéteis inimigos.',
          'Exportando sprites em JPEG com compressão agressiva sem canal de transparência.',
        ],
      },
      {
        question: '3. Qual característica diferencia gráficos vetoriais (SVG) de imagens raster/pixel art (PNG)?',
        options: [
          'Imagens raster não suportam cores RGB nem canal alfa.',
          'Arquivos vetoriais são gravados obrigatoriamente em taxa fixa de 8x8 pixels.',
          'Gráficos vetoriais são definidos por equações matemáticas de curvas e escalam sem serrilhamento, enquanto raster armazena grade fixa de pixels.',
        ],
      },
    ],
    correctAnswers: [1, 0, 2],
    explanation:
      'Spritesheets/atlases reduzem draw calls; contraste entre foreground e background assegura legibilidade em ação; e gráficos vetoriais preservam nitidez em qualquer escala enquanto imagens raster trabalham por pixels.',
  },

  'jd-disc-06': {
    disciplineId: 'jd-disc-06',
    disciplineCode: 'JD-106',
    lessonId: 'jd-disc-06-aula-1',
    lessonTitle: 'Aula 01: Game Loop, deltaTime, Colisões 2D e Estados de Cena',
    questions: [
      {
        question: '1. Em um Game Loop clássico (Process Input → Update → Render), qual é a finalidade do parâmetro deltaTime na etapa de Update?',
        options: [
          'Garantir que movimentações e temporizadores avancem na mesma velocidade real, independentemente de o computador rodar a 30, 60 ou 144 FPS.',
          'Aumentar a velocidade do personagem proporcionalmente à quantidade de frames perdidos.',
          'Desativar a leitura do teclado durante a renderização da tela.',
        ],
      },
      {
        question: '2. Como funciona a detecção de colisão AABB (Axis-Aligned Bounding Box) entre dois retângulos alinhados aos eixos X e Y?',
        options: [
          'Calcula a média das cores RGB dos cantos superiores direitos dos sprites.',
          'Verifica se há sobreposição simultânea nas projeções horizontais (eixo X) e verticais (eixo Y) de ambas as caixas.',
          'Exige malha tridimensional com iluminação em tempo real para funcionar.',
        ],
      },
      {
        question: '3. Por que separar estados globais do jogo (Menu, Jogando, Pausado, Game Over) em uma máquina de estados limpa evita bugs?',
        options: [
          'Obriga o jogador a reiniciar o sistema operacional a cada transição de tela.',
          'Remove a necessidade de tratar condições de vitória e derrota.',
          'Impede que entradas de movimentação continuem movendo o personagem ou consumindo recursos enquanto o jogo está pausado ou no menu.',
        ],
      },
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'O deltaTime garante simulação independente de FPS; a colisão AABB checa sobreposição nos eixos X e Y; e uma máquina de estados de cena isola regras de Menu, Gameplay, Pausa e Game Over.',
  },

  'jd-disc-07': {
    disciplineId: 'jd-disc-07',
    disciplineCode: 'JD-107',
    lessonId: 'jd-disc-07-aula-1',
    lessonTitle: 'Aula 01: Prática Profissional Supervisionada I — Protótipo 2D Integrado',
    questions: [
      {
        question: '1. Na entrega da Prática Profissional Supervisionada I, qual conjunto de artefatos comprova a integração completa das competências do Módulo I?',
        options: [
          'GDD enxuto, protótipo 2D jogável com loop/colisão/pontuação, assets organizados em repositório versionado e registro de playtest inicial.',
          'Apenas uma captura de tela estática sem código-fonte nem instruções de execução.',
          'Somente um texto genérico copiado sem relação com as mecânicas implementadas.',
        ],
      },
      {
        question: '2. Ao versionar o protótipo em Git durante a Prática I, qual boa prática evita corromper o projeto ou expor arquivos desnecessários?',
        options: [
          'Subir arquivos binários temporários de build e caches gigantes em um único commit final sem histórico.',
          'Utilizar arquivo .gitignore adequado, commits frequentes com mensagens claras e organização modular entre scripts, cenas e assets.',
          'Editar o mesmo arquivo diretamente sem testar se o jogo inicia após as alterações.',
        ],
      },
      {
        question: '3. O que deve ser observado prioritariamente durante um playtest supervisionado do protótipo inicial?',
        options: [
          'Apenas se a tela inicial possui logotipos animados por mais de 30 segundos.',
          'Ignorar falhas de colisão relatadas pelos testadores para manter o cronograma visual.',
          'Se o jogador compreende os controles, objetivos, feedback de colisão e nível de desafio sem explicações externas constantes.',
        ],
      },
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'A Prática I consolida GDD, arte 2D, lógica, matemática vetorial e game loop em um protótipo jogável, versionado e validado com playtest real.',
  },

  'jd-disc-08': {
    disciplineId: 'jd-disc-08',
    disciplineCode: 'JD-201',
    lessonId: 'jd-disc-08-aula-1',
    lessonTitle: 'Aula 01: Programação Orientada a Objetos e Padrões para Jogos',
    questions: [
      {
        question: '1. Na Programação Orientada a Objetos aplicada a motores de jogos, por que frequentemente se prefere Composição (componentes de Vida, Movimento, Inventário) à Herança profunda?',
        options: [
          'Porque a composição proíbe o uso de interfaces e encapsulamento.',
          'Porque evita hierarquias rígidas e frágeis, permitindo combinar comportamentos flexíveis em diferentes entidades de jogo.',
          'Porque herança múltipla irrestrita não gera conflitos de manutenção em projetos grandes.',
        ],
      },
      {
        question: '2. Qual padrão de projeto é ideal para que a barra de vida no HUD e o sistema de conquistas reajam automaticamente quando o jogador sofre dano, sem acoplamento direto?',
        options: [
          'Padrão Observer (ou sistema de Eventos/Signals), no qual os ouvintes se inscrevem nas notificações de alteração de vida.',
          'Colocar chamadas diretas de desenho de UI dentro da função de cálculo físico de gravidade.',
          'Copiar e colar o código do HUD dentro de todas as classes de inimigos.',
        ],
      },
      {
        question: '3. Qual é o benefício de aplicar o princípio do Encapsulamento em atributos como "hp" ou "moedas" de um personagem?',
        options: [
          'Permitir que qualquer script altere variáveis internas aleatoriamente sem validação.',
          'Substituir todas as classes por variáveis globais públicas.',
          'Proteger o estado interno contra valores inválidos (como HP negativo não tratado) por meio de métodos controlados como ReceberDano().',
        ],
      },
    ],
    correctAnswers: [1, 0, 2],
    explanation:
      'A composição desacopla funcionalidades em componentes reutilizáveis; o padrão Observer evita dependências rígidas entre lógica e interface; e o encapsulamento preserva a integridade do estado.',
  },

  'jd-disc-09': {
    disciplineId: 'jd-disc-09',
    disciplineCode: 'JD-202',
    lessonId: 'jd-disc-09-aula-1',
    lessonTitle: 'Aula 01: Pilhas, Filas, Tabelas Hash e Grafos em Jogos',
    questions: [
      {
        question: '1. Em um jogo com sistema de navegação de menus em camadas (Jogo → Pausa → Opções → Áudio), qual estrutura de dados gerencia naturalmente o botão "Voltar"?',
        options: [
          'Pilha (Stack — LIFO), empilhando cada tela aberta e desempilhando ao retornar à tela anterior.',
          'Grafo completo não direcionado sem ordem de histórico.',
          'Vetor desordenado percorrido com ordenação bolha a cada clique.',
        ],
      },
      {
        question: '2. Para consultar instantaneamente (complexidade média O(1)) os atributos de um item pelo seu ID único em um inventário com milhares de registros, qual estrutura é mais eficiente?',
        options: [
          'Busca linear repetida em lista simplesmente ligada a cada quadro de renderização.',
          'Tabela Hash (Dictionary / HashMap / Map), indexada pelo identificador do item.',
          'Armazenar o inventário em um arquivo de texto plano e reabri-lo a cada frame.',
        ],
      },
      {
        question: '3. Como mapas conectados por salas, portais ou waypoints para movimentação de NPCs são normalmente modelados computacionalmente?',
        options: [
          'Exclusivamente por pilhas de inteiros sem relação espacial.',
          'Por uma única string concatenada sem separadores.',
          'Por meio de Grafos (vértices representando locais/células e arestas representando conexões e custos de travessia).',
        ],
      },
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'Pilhas (LIFO) modelam histórico de telas e ações de desfazer; tabelas hash entregam lookup O(1) para catálogos e inventários; e grafos estruturam mapas e busca de caminhos.',
  },

  'jd-disc-10': {
    disciplineId: 'jd-disc-10',
    disciplineCode: 'JD-203',
    lessonId: 'jd-disc-10-aula-1',
    lessonTitle: 'Aula 01: HTML5 Canvas, CSS3 Responsivo e JavaScript para Jogos Web',
    questions: [
      {
        question: '1. Ao desenvolver um jogo 2D em HTML5 Canvas com JavaScript, qual API do navegador deve conduzir o loop de atualização visual sincronizado com a taxa de atualização do monitor?',
        options: [
          'Um laço while(true) bloqueante na thread principal do navegador.',
          'requestAnimationFrame(), utilizando o timestamp fornecido para calcular o deltaTime entre quadros.',
          'setInterval com intervalo de 1 milissegundo sem verificação de foco de aba.',
        ],
      },
      {
        question: '2. No contexto de HUDs e telas responsivas construídas com HTML5 e CSS3 sobre um jogo Web, qual abordagem assegura adaptação adequada a telas desktop e mobile?',
        options: [
          'Utilizar layouts flexíveis (Flexbox/CSS Grid), unidades relativas, media queries e área segura para controles touch.',
          'Fixar todas as dimensões em pixels absolutos para monitor 1920×1080 apenas.',
          'Usar tabelas HTML aninhadas exclusivamente para posicionar botões de ataque.',
        ],
      },
      {
        question: '3. Por que requisições de placar online (ranking) via fetch() em JavaScript devem utilizar tratamento assíncrono (async/await + try/catch) e validação no servidor?',
        options: [
          'Porque o protocolo HTTP exige que a tela congele por 10 segundos a cada pacote.',
          'Para armazenar senhas administrativas em variáveis globais do navegador.',
          'Para não travar a interface do jogo durante a chamada de rede e impedir que jogadores enviem pontuações adulteradas diretamente pelo console.',
        ],
      },
    ],
    correctAnswers: [1, 0, 2],
    explanation:
      'requestAnimationFrame sincroniza renderização com o VSync sem bloquear a UI; CSS moderno garante responsividade multi-tela; e chamadas assíncronas seguras com validação no backend protegem placares.',
  },

  'jd-disc-11': {
    disciplineId: 'jd-disc-11',
    disciplineCode: 'JD-204',
    lessonId: 'jd-disc-11-aula-1',
    lessonTitle: 'Aula 01: Persistência de Saves, Inventários, Rankings e LGPD em Jogos',
    questions: [
      {
        question: '1. Ao registrar trocas de itens entre jogadores ou compra de melhorias com moedas virtuais em um banco de dados relacional, por que utilizar transações ACID?',
        options: [
          'Para garantir atomicidade (ou debita a moeda e entrega o item juntos, ou desfaz tudo em caso de falha), evitando duplicação ou perda de itens.',
          'Para permitir que dois jogadores comprem o mesmo item único simultaneamente sem bloqueio.',
          'Para remover chaves estrangeiras e acelerar a corrupção silenciosa do inventário.',
        ],
      },
      {
        question: '2. Qual prática de segurança em consultas SQL é obrigatória em APIs de jogos para evitar ataques de SQL Injection ao buscar perfis ou salvar pontuações?',
        options: [
          'Concatenar diretamente o apelido digitado pelo jogador dentro da string SQL.',
          'Utilizar consultas parametrizadas (prepared statements) e validação estrita dos tipos de entrada no servidor.',
          'Conceder permissões de superusuário do banco diretamente ao aplicativo cliente.',
        ],
      },
      {
        question: '3. Em conformidade com a LGPD, como devem ser tratados os dados pessoais coletados em contas de jogadores e telemetria de partidas?',
        options: [
          'Expor e-mail e endereço IP de todos os participantes na tabela pública de ranking.',
          'Armazenar senhas em texto puro para facilitar suporte técnico.',
          'Coletar apenas o estritamente necessário (minimização), proteger credenciais com hash seguro e anonimizar eventos de telemetria.',
        ],
      },
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'Transações ACID protegem economias e inventários de jogo; queries parametrizadas bloqueiam SQL Injection; e minimização, hashing e anonimização cumprem a LGPD.',
  },

  'jd-disc-12': {
    disciplineId: 'jd-disc-12',
    disciplineCode: 'JD-205',
    lessonId: 'jd-disc-12-aula-1',
    lessonTitle: 'Aula 01: UI/UX para Jogos, HUD, Game Feel e Acessibilidade',
    questions: [
      {
        question: '1. Qual é a diferença entre uma interface diegética e uma interface não diegética em um jogo digital?',
        options: [
          'Interfaces diegéticas não exibem nenhuma informação útil ao jogador.',
          'A interface diegética existe dentro do mundo do jogo e é visível aos personagens (ex.: visor do capacete), enquanto a não diegética fica sobreposta na tela apenas para o jogador.',
          'Interfaces não diegéticas são proibidas em jogos 2D.',
        ],
      },
      {
        question: '2. Quais recursos tornam o design de interface e feedback de um jogo verdadeiramente acessível a mais jogadores?',
        options: [
          'Alto contraste configurável, legendas legíveis para áudio/diálogos, indicadores visuais além da cor (para daltonismo) e remapeamento de controles.',
          'Remover opções de volume e obrigar o uso de fontes minúsculas sem contraste.',
          'Comunicar alertas críticos exclusivamente por diferenciação sutil entre verde e vermelho.',
        ],
      },
      {
        question: '3. Por que o excesso de elementos simultâneos no HUD prejudica a usabilidade durante partidas intensas?',
        options: [
          'Reduz a necessidade de testes de usabilidade com usuários reais.',
          'Garante que jogadores iniciantes memorizem todas as mecânicas no primeiro segundo.',
          'Aumenta a carga cognitiva, obstrui o campo de visão útil e dificulta a tomada rápida de decisão.',
        ],
      },
    ],
    correctAnswers: [1, 0, 2],
    explanation:
      'Interfaces diegéticas integram informação à narrativa espacial; acessibilidade exige redundância visual/textual e personalização; e HUDs enxutos preservam atenção e clareza.',
  },

  'jd-disc-13': {
    disciplineId: 'jd-disc-13',
    disciplineCode: 'JD-206',
    lessonId: 'jd-disc-13-aula-1',
    lessonTitle: 'Aula 01: Game QA, Profiling, Object Pooling e Otimização de FPS',
    questions: [
      {
        question: '1. Em jogos com alta criação e destruição de projéteis ou partículas por segundo, qual técnica de otimização evita travamentos (stuttering) causados pelo Garbage Collector?',
        options: [
          'Object Pooling: pré-alocar um conjunto reutilizável de objetos e apenas ativá-los/desativá-los em vez de instanciar e destruir continuamente.',
          'Instanciar novas texturas do disco a cada tiro disparado pelo jogador.',
          'Desativar todas as verificações de colisão após os primeiros 10 segundos de jogo.',
        ],
      },
      {
        question: '2. Para rodar a 60 quadros por segundo (60 FPS) de forma fluida, qual é o orçamento máximo aproximado de tempo total (CPU + GPU) por quadro?',
        options: [
          'Exatamente 1.000 milissegundos por quadro.',
          'Cerca de 16,6 milissegundos por quadro.',
          'Pelo menos 250 milissegundos por quadro.',
        ],
      },
      {
        question: '3. Qual elemento NÃO pode faltar em um relatório profissional de bug durante o QA de Jogos Digitais?',
        options: [
          'Apenas uma frase vaga como "o jogo quebrou em algum lugar".',
          'Alteração aleatória do código sem registrar o comportamento observado.',
          'Passos objetivos para reproduzir o defeito, resultado esperado vs. obtido, versão do build, plataforma e evidências (vídeo/log).',
        ],
      },
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'Object Pooling elimina alocações repetitivas em runtime; 60 FPS correspondem a ~16,6 ms/frame; e relatórios reproduzíveis aceleram a correção de bugs em QA.',
  },

  'jd-disc-14': {
    disciplineId: 'jd-disc-14',
    disciplineCode: 'JD-207',
    lessonId: 'jd-disc-14-aula-1',
    lessonTitle: 'Aula 01: Prática Profissional Supervisionada II — Jogo Modular e QA',
    questions: [
      {
        question: '1. Na Prática Profissional Supervisionada II, o que caracteriza uma entrega tecnicamente madura integrando os componentes do Módulo II?',
        options: [
          'Protótipo sem salvamento de pontuação nem testes de desempenho.',
          'Jogo orientado a objetos com estruturas de dados eficientes, HUD acessível, persistência de dados validada e relatório de QA/profiling.',
          'Código inteiramente contido em um único arquivo sem separação de responsabilidades.',
        ],
      },
      {
        question: '2. Antes de considerar otimizada uma cena com queda de FPS no projeto da Prática II, qual procedimento técnico deve ser executado?',
        options: [
          'Medir com profiler onde está o gargalo real (CPU script, física, alocação de memória ou GPU draw calls) antes e depois da otimização.',
          'Reduzir aleatoriamente a resolução sem verificar se o gargalo está na lógica de script em CPU.',
          'Remover o banco de dados mesmo que a consulta só ocorra ao fim da fase.',
        ],
      },
      {
        question: '3. Como validar a persistência de progresso/ranking no projeto integrador II?',
        options: [
          'Mantendo a pontuação apenas em memória RAM temporária perdida ao fechar a aba.',
          'Permitindo que qualquer usuário sobrescreva o recorde de outro sem identificação.',
          'Testando cenários de gravação, leitura após recarregamento e tratamento de entradas inválidas ou falhas de conexão.',
        ],
      },
    ],
    correctAnswers: [1, 0, 2],
    explanation:
      'A Prática II une POO, estruturas de dados, programação web/modular, persistência, UI/UX acessível e QA guiado por métricas reais de profiling.',
  },

  'jd-disc-15': {
    disciplineId: 'jd-disc-15',
    disciplineCode: 'JD-301',
    lessonId: 'jd-disc-15-aula-1',
    lessonTitle: 'Aula 01: Unity 2D, C#, Física 2D, Tilemaps e ScriptableObjects',
    questions: [
      {
        question: '1. Ao programar física 2D no Unity utilizando Rigidbody2D, em qual método do ciclo de vida do MonoBehaviour devem ser aplicadas forças e velocidades contínuas?',
        options: [
          'Em FixedUpdate(), pois executa em passo temporal fixo sincronizado com o motor de física 2D.',
          'Em Awake(), pois executa apenas uma única vez antes da cena iniciar.',
          'Dentro do método OnGUI() exclusivamente.',
        ],
      },
      {
        question: '2. Qual é o principal benefício do uso de ScriptableObjects em projetos Unity 2D?',
        options: [
          'Substituir o compilador C# por scripts sem tipagem.',
          'Armazenar dados compartilháveis (atributos de armas, inimigos, fases) como assets independentes de cena, reduzindo duplicação e facilitando balanceamento.',
          'Renderizar sombras volumétricas 3D automaticamente em sprites 2D.',
        ],
      },
      {
        question: '3. Para construir cenários modulares 2D com colisões eficientes no Unity, qual recurso combina paletas de peças em grade com TilemapCollider2D e CompositeCollider2D?',
        options: [
          'Criar manualmente milhares de cubos 3D sem colisor composto.',
          'Desenhar colisões em tempo real analisando texto de arquivos README.',
          'O sistema de Grid + Tilemap 2D, mesclando contornos de colisão com CompositeCollider2D para evitar enroscos entre blocos adjacentes.',
        ],
      },
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'FixedUpdate mantém a simulação física determinística; ScriptableObjects desacoplam dados de configuração de instâncias em cena; e Tilemap + CompositeCollider2D otimizam cenários 2D.',
  },

  'jd-disc-16': {
    disciplineId: 'jd-disc-16',
    disciplineCode: 'JD-302',
    lessonId: 'jd-disc-16-aula-1',
    lessonTitle: 'Aula 01: Jogos 3D, Quatérnions, Iluminação e Realidade Virtual (XR)',
    questions: [
      {
        question: '1. Por que motores 3D como Unity representam rotações internamente com Quatérnions em vez de depender apenas de ângulos de Euler durante interpolações?',
        options: [
          'Porque ângulos de Euler só funcionam em telas monocromáticas.',
          'Para evitar o problema de Gimbal Lock (perda de um grau de liberdade) e realizar interpolações suaves (Slerp) entre orientações 3D.',
          'Porque quatérnions eliminam a necessidade de matrizes de projeção da câmera.',
        ],
      },
      {
        question: '2. No desenvolvimento de aplicações em Realidade Virtual (VR/XR), quais fatores são críticos para prevenir desconforto visual e enjoo (motion sickness)?',
        options: [
          'Manter taxa de quadros elevada e estável, baixa latência de rastreamento da cabeça, horizonte estável e opções de locomoção como teleporte ou vinheta.',
          'Rodar o jogo a 15 FPS com movimentos bruscos e involuntários da câmera do jogador.',
          'Desligar a renderização estereoscópica em um dos olhos.',
        ],
      },
      {
        question: '3. Qual estratégia de iluminação melhora drasticamente o desempenho em cenas 3D estáticas para dispositivos com GPU limitada ou headsets VR?',
        options: [
          'Adicionar cem luzes pontuais dinâmicas projetando sombras em alta resolução a cada quadro.',
          'Remover todos os materiais PBR e duplicar todas as malhas na mesma posição.',
          'Utilizar Baked Lighting (mapas de luz pré-calculados / lightmaps) para geometria estática em vez de dezenas de luzes dinâmicas.',
        ],
      },
    ],
    correctAnswers: [1, 0, 2],
    explanation:
      'Quatérnions evitam Gimbal Lock; conforto em VR exige alto FPS estável e locomoção cuidadosa; e lightmaps (Baked Lighting) reduzem drasticamente o custo de GPU em cenas 3D.',
  },

  'jd-disc-17': {
    disciplineId: 'jd-disc-17',
    disciplineCode: 'JD-303',
    lessonId: 'jd-disc-17-aula-1',
    lessonTitle: 'Aula 01: Jogos Mobile Android/iOS, Touch, Energia e Publicação',
    questions: [
      {
        question: '1. Ao projetar interfaces e controles para jogos em smartphones Android e iOS, qual cuidado garante compatibilidade com telas de proporções variadas e entalhes (notches)?',
        options: [
          'Configurar âncoras responsivas (Canvas Scaler), respeitar a Safe Area do dispositivo e posicionar botões confortavelmente na zona de alcance dos polegares.',
          'Assumir que todos os smartphones possuem exatamente a proporção fixa 4:3 sem câmera frontal.',
          'Exigir teclado físico USB e mouse para jogar no celular.',
        ],
      },
      {
        question: '2. Por que o controle de uso de CPU/GPU, draw calls e compressão de texturas (ASTC/ETC2) é ainda mais rigoroso em jogos mobile do que em desktops?',
        options: [
          'Porque dispositivos móveis não possuem memória RAM nem GPU.',
          'Porque smartphones possuem energia limitada em bateria e sofrem thermal throttling (redução forçada de clock por aquecimento) quando sobrecarregados.',
          'Porque lojas de aplicativos proíbem taxas de quadros acima de 10 FPS.',
        ],
      },
      {
        question: '3. Qual formato de pacote é atualmente exigido pelo Google Play para publicação de novos aplicativos e jogos Android?',
        options: [
          'Arquivo executável .EXE de Windows compactado em ZIP.',
          'Apenas o código-fonte bruto em arquivos .cs sem compilação.',
          'Android App Bundle (AAB) assinado digitalmente, permitindo entrega otimizada por arquitetura e densidade de tela.',
        ],
      },
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'Safe Area e Canvas Scaler garantem adaptação multi-tela; compressão de textura e controle térmico evitam thermal throttling e drenagem de bateria; e AAB é o padrão de distribuição Android.',
  },

  'jd-disc-18': {
    disciplineId: 'jd-disc-18',
    disciplineCode: 'JD-304',
    lessonId: 'jd-disc-18-aula-1',
    lessonTitle: 'Aula 01: FSM, Behavior Trees, Steering Behaviors e Pathfinding A*',
    questions: [
      {
        question: '1. Como o algoritmo A* (A-Star) encontra caminhos eficientes em grafos ou malhas de navegação (NavMesh) para NPCs?',
        options: [
          'Movendo o personagem em linha reta ignorando completamente paredes e obstáculos.',
          'Combinando o custo real percorrido desde a origem g(n) com uma estimativa heurística até o destino h(n) por meio de f(n) = g(n) + h(n).',
          'Testando combinações puramente aleatórias até que o tempo da fase acabe.',
        ],
      },
      {
        question: '2. Qual vantagem Behavior Trees (Árvores de Comportamento) oferecem em relação a Máquinas de Estados Finitos (FSM) muito grandes?',
        options: [
          'Maior modularidade e legibilidade hierárquica (nós Sequence, Selector e Decorators), evitando explosão combinatória de transições entre estados.',
          'Impedem que o NPC tome decisões condicionais baseadas em sensores.',
          'Exigem que todos os estados estejam conectados diretamente a todos os outros estados.',
        ],
      },
      {
        question: '3. Na IA aplicada a jogos, qual é o objetivo principal de um bom comportamento de adversário ou aliado?',
        options: [
          'Ler diretamente a posição futura do controle do jogador com precisão impossível para vencer em 1 segundo.',
          'Consumir 100% da CPU calculando milhares de passos por frame sem orçamento de tempo.',
          'Criar a ilusão de inteligência, legibilidade tática e diversão justa ao jogador, em vez de trapaça perfeita instantânea.',
        ],
      },
    ],
    correctAnswers: [1, 0, 2],
    explanation:
      'O algoritmo A* equilibra custo real e heurística admissível; Behavior Trees escalam comportamentos de forma modular; e IA de jogos prioriza desafio justo, legibilidade e orçamento de processamento.',
  },

  'jd-disc-19': {
    disciplineId: 'jd-disc-19',
    disciplineCode: 'JD-305',
    lessonId: 'jd-disc-19-aula-1',
    lessonTitle: 'Aula 01: Prática Profissional Supervisionada III — Projeto Final e Empacotamento',
    questions: [
      {
        question: '1. Na Prática Profissional Supervisionada III, qual conjunto demonstra prontidão técnica ao concluir o Pré-Curso de Programação de Jogos Digitais?',
        options: [
          'Build jogável e empacotado, agentes de IA integrados, UI responsiva/acessível, persistência testada, métricas de desempenho estáveis e documentação técnica final.',
          'Apenas ideias verbais sem protótipo executável nem registro de testes.',
          'Projeto sem controles funcionais e com erros críticos abertos na cena inicial.',
        ],
      },
      {
        question: '2. Antes de gerar o build final de entrega na Prática III, qual verificação de checklist é indispensável?',
        options: [
          'Desativar todas as cenas no gerenciador de build para diminuir o tamanho do arquivo.',
          'Validar cenas incluídas no build, fluxo completo Menu → Gameplay → Pausa → Fim/Reinício, salvamento de dados, ausência de erros em console e desempenho alvo.',
          'Remover qualquer tratamento de resolução e controles do usuário.',
        ],
      },
      {
        question: '3. Como a CAMPUS IA trata a aprovação e certificação do Curso Técnico de Nível Médio em Programação de Jogos Digitais?',
        options: [
          'O certificado é emitido automaticamente sem concluir os módulos nem responder às avaliações.',
          'A nota de um módulo é compartilhada automaticamente entre outros cursos da plataforma.',
          'A certificação independente do pré-curso (190h) é liberada pelo backend somente após aprovação com nota mínima 7,0 em todos os 19 componentes curriculares.',
        ],
      },
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'A Prática III consolida desenvolvimento completo em engine, IA para NPCs, responsividade/acessibilidade, QA e empacotamento, seguindo as regras acadêmicas independentes da CAMPUS IA (nota >= 7,0 nos 19 componentes = 190h).',
  },
};
