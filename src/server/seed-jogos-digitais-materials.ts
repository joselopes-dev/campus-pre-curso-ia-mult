import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { JOGOS_DIGITAIS_COURSE, JOGOS_DIGITAIS_DISCIPLINES } from '../db/jogos-digitais-seed.ts';
import { JOGOS_DIGITAIS_FIXATION_QUIZZES } from '../db/jogos-digitais-quizzes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicRoot = path.resolve(__dirname, '../../public');

interface ComponentPedagogicalContent {
  officialCetamHours: number;
  topics: string[];
  didacticExplanationAndExample: string;
  professionalApplications: string;
  practicalExercises: string[];
  complementaryResources: string;
}

const COMPONENT_PEDAGOGICAL_DETAILS: Record<string, ComponentPedagogicalContent> = {
  'jd-disc-01': {
    officialCetamHours: 40,
    topics: [
      '1.1 Evolucao historica dos jogos digitais, plataformas (PC, consoles, web, mobile e XR) e cadeia produtiva',
      '1.2 Taxonomia de generos (plataforma, RPG, puzzle, estrategia, acao, simulacao) e perfis de jogadores',
      '1.3 Framework MDA: relacao entre Mecanicas (regras), Dinamicas (execucao) e Estetica (emocao)',
      '1.4 Gamificacao aplicada a educacao, treinamento corporativo e produtos digitais com motivacao intrinseca',
      '1.5 Etica na economia de jogos: combate a padroes manipulativos (dark patterns) e protecao de menores',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Um jogo digital combina regras formais com interatividade em tempo real para produzir uma experiencia significativa. Pelo modelo MDA, o programador implementa Mecanicas (ex.: barra de energia, pontuacao por combo, tempo limite), que ao interagirem com o jogador geram Dinamicas (ex.: corrida contra o relogio ou cooperacao), despertando Esteticas como desafio, descoberta ou fantasia. Na gamificacao, aplicamos esses elementos fora do entretenimento sem reduzir a atividade a pontuacoes vazias. Exemplo pratico: em um aplicativo de estudos da CAMPUS IA, oferecer trilhas de maestria, feedback imediato apos cada exercicio e desbloqueio progressivo de desafios gera autonomia e competencia.',
    professionalApplications:
      'Atuacao em estudios independentes (indie), empresas de serious games, edtechs, simuladores industriais e projetos de gamificacao corporativa.',
    practicalExercises: [
      'Exercicio 1: Analisar um jogo conhecido decompondo 4 Mecanicas, 3 Dinamicas observadas e 2 Esteticas predominantes pelo modelo MDA.',
      'Exercicio 2: Projetar um sistema gamificado para treino de logica de programacao definindo metas claras, feedback e recompensas nao manipulativas.',
      'Exercicio 3: Mapear os papeis da equipe de desenvolvimento (Game Designer, Programador, Artista 2D/3D, Audio e QA) em um cronograma enxuto.',
    ],
    complementaryResources:
      'Videoaula expositiva da disciplina pendente de gravacao pelo estudio institucional (sinalizada como isAvailable: false na sala de aula). Utilizar a apostila integral, os slides PDF e o Tutor IA para revisao.',
  },

  'jd-disc-02': {
    officialCetamHours: 60,
    topics: [
      '2.1 Pensamento computacional, decomposicao de problemas e representacao por fluxogramas e pseudocodigo',
      '2.2 Variaveis, constantes, tipos primitivos (int, float, bool, string) e estado de entidades',
      '2.3 Operadores aritmeticos, relacionais e logicos (&&, ||, !) aplicados a regras de jogo',
      '2.4 Estruturas condicionais simples/encadeadas e lacos de repeticao (for, while) em turnos e ondas',
      '2.5 Vetores, matrizes bidimensionais (grids/tilemaps), funcoes modulares e teste de mesa',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Todo comportamento de um jogo nasce de logica deterministica traduzida em instrucoes. Condicionais validam se o personagem possui mana suficiente e esta fora de recarga (cooldown == 0 && mana >= custo), enquanto lacos percorrem listas de inimigos ou celulas de um tabuleiro. Exemplo pratico em pseudocodigo para mapa em grade 4x4: declarar matriz mapa[4][4] onde 0 representa chao livre e 1 representa parede; antes de mover o jogador para (proxX, proxY), verificar se proxX >= 0 && proxX < 4 && proxY >= 0 && proxY < 4 && mapa[proxY][proxX] == 0. O teste de mesa garante que nenhuma borda gere erro de indice fora do limite.',
    professionalApplications:
      'Base obrigatoria para programacao de gameplay, prototipagem rapida em engines, scripts de eventos e automacao de ferramentas internas.',
    practicalExercises: [
      'Exercicio 1: Escrever o pseudocodigo de um sistema de combate por turnos com calculo de dano critico e bloqueio condicional.',
      'Exercicio 2: Implementar funcao que percorre uma matriz 8x8 de tabuleiro e conta quantas pecas ou obstaculos existem em cada linha.',
      'Exercicio 3: Executar teste de mesa completo de um laco while de contagem regressiva de partida identificando condicao de parada.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Estude os exemplos comentados nesta apostila e consulte o Tutor IA para simular testes de mesa.',
  },

  'jd-disc-03': {
    officialCetamHours: 40,
    topics: [
      '3.1 Sistemas de coordenadas cartesianas 2D e 3D (eixos X, Y, Z) e espaco de tela vs. espaco de mundo',
      '3.2 Vetores: soma, subtracao (vetor direcao entre dois pontos), magnitude, normalizacao e interpolacao linear (Lerp)',
      '3.3 Produto escalar (Dot Product) para campo de visao e produto vetorial (Cross Product) para normais 3D',
      '3.4 Trigonometria em jogos: seno, cosseno, atan2 para rotacao de mira e movimento circular',
      '3.5 Matrizes de transformacao (Escala, Rotacao, Translacao — SRT) e probabilidade aplicada a loot e criticos',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: A matematica vetorial controla deslocamento, camera, fisica e mira. Para mover um inimigo em direcao ao jogador, calculamos dir = jogador.pos - inimigo.pos. Se usarmos dir diretamente, quanto mais longe o inimigo estiver, mais rapido ele correra. Portanto, calculamos a magnitude mag = sqrt(dir.x^2 + dir.y^2) e dividimos: dirNorm = dir / mag. Em seguida, aplicamos pos += dirNorm * velocidade * deltaTime. Ja no calculo de angulo de disparo com mouse, atan2(dy, dx) converte diretamente o vetor em radianos sem divisao por zero quando dx == 0. Para balancear drops de itens, utilizamos tabelas de peso probabilistico com soma normalizada.',
    professionalApplications:
      'Programacao de fisica customizada, movimentacao suave de cameras, mira balistica, shaders basicos e balanceamento matematico de sistemas de RPG.',
    practicalExercises: [
      'Exercicio 1: Dado jogador em (10, 8) e inimigo em (4, 0), calcular o vetor direcao normalizado e a distancia euclidiana exata.',
      'Exercicio 2: Usar produto escalar entre vetor frente (0, 1) e vetor normalizado ate o alvo para decidir se o alvo esta no cone frontal (dot > 0.7).',
      'Exercicio 3: Construir uma tabela de drop de bau com 4 raridades somando exatamente 100% e simular sorteio uniforme entre 0 e 1.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Utilize os slides visuais e exercicios vetoriais desta apostila.',
  },

  'jd-disc-04': {
    officialCetamHours: 40,
    topics: [
      '4.1 Concepcao de jogo: high concept, pilares de design, publico-alvo e definicao de escopo viavel',
      '4.2 Game Design Document (GDD) enxuto e vivo: visao geral, mecanicas, progressao e referencias',
      '4.3 Core Loop, economia interna (fontes e sumidouros de recursos) e curva de aprendizado/Flow',
      '4.4 Principios de Level Design: introducao segura, variacao de desafio, ritmo e marcos visuais (landmarks)',
      '4.5 Prototipagem rapida em papel/digital e conducao estruturada de sessoes de playtesting',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Projetar um jogo antes de programar evita retrabalho e aumento descontrolado de escopo (scope creep). O Core Loop define o ciclo minimo repetitivo: por exemplo, explorar sala -> enfrentar obstaculo -> coletar recurso -> aprimorar habilidade. Pelo canal de Flow, se a dificuldade sobe rapido demais sem ensinar a mecanica, surge frustracao; se nao ha desafio, surge tedio. Exemplo pratico: no Level Design da primeira fase, apresentamos um salto curto sobre chao seguro (ensina sem punir), depois sobre um fosso pequeno (aplica com risco controlado) e por fim combinando salto com plataforma movel (sintese). Antes do codigo final, um prototipo em cartolina valida se as regras sao divertidas e compreensiveis.',
    professionalApplications:
      'Atuacao como Game Designer, Level Designer, Product Designer de jogos e lideranca de prototipagem em equipes multidisciplinares.',
    practicalExercises: [
      'Exercicio 1: Redigir um One-Page GDD para um jogo 2D original contendo titulo, genero, pilares, core loop e condicao de vitoria.',
      'Exercicio 2: Desenhar a curva de 3 fases aplicando introducao segura, desenvolvimento e desafio final para uma mecanica de gancho.',
      'Exercicio 3: Elaborar roteiro de playtest com 5 perguntas observacionais neutras para aplicar a novos jogadores sem induzir respostas.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Consulte o modelo de GDD na apostila e debata pilares com o Tutor IA.',
  },

  'jd-disc-05': {
    officialCetamHours: 40,
    topics: [
      '5.1 Imagens raster (pixel art, sprites) vs. imagens vetoriais (SVG) e resolucoes em jogos 2D',
      '5.2 Teoria das cores aplicada a jogabilidade: contraste figura-fundo, paleta limitada e acessibilidade cromatica',
      '5.3 Producao de spritesheets, tilesets modulares (auto-tiling) e configuracao de ponto de pivo',
      '5.4 Principios basicos de animacao 2D: idle, walk, jump, hit flash e antecipacao de movimento',
      '5.5 Organizacao e exportacao de assets: canal alfa (PNG), Texture Atlas, potencias de dois e nomenclatura',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Mesmo quando o programador trabalha em conjunto com artistas, compreender como assets graficos sao produzidos e integrados evita falhas visuais e gargalos de GPU. Em jogos 2D, cenarios sao montados a partir de tilesets (ex.: blocos de 16x16 ou 32x32 pixels) e personagens sao animados em sequencias agrupadas em um unico spritesheet. Exemplo pratico: exportar um personagem com 6 quadros de corrida de 64x64 pixels em uma tira horizontal de 384x64 PNG transparente, alinhando o pivo na base dos pes para que a troca de animacao nao faca o sprite flutuar ou afundar no chao. Manter fundo com menor contraste e saturacao garante que projeteis e inimigos se destaquem instantaneamente.',
    professionalApplications:
      'Preparacao e integracao de pipelines de arte 2D, direcao tecnica de sprites/UI, otimizacao de texturas e prototipagem visual independente.',
    practicalExercises: [
      'Exercicio 1: Planejar a grade de um spritesheet 4x4 (tiles de 32x32 px) listando os estados idle, corrida, pulo e dano.',
      'Exercicio 2: Definir paleta de 8 cores separando 4 tons dessaturados para cenario e 4 tons de alto contraste para jogador, coletaveis e perigos.',
      'Exercicio 3: Padronizar uma convencao de nomes de arquivos de assets (ex.: spr_player_run_strip6.png, bg_floresta_camada1.png).',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Revise os esquemas de spritesheet e contraste nos slides PDF.',
  },

  'jd-disc-06': {
    officialCetamHours: 40,
    topics: [
      '6.1 Arquitetura do Game Loop classico: Processar Entradas (Input) -> Atualizar Estado (Update) -> Renderizar (Render)',
      '6.2 Temporizacao e deltaTime para simulacao independente da taxa de quadros (frame-rate independence)',
      '6.3 Leitura de entradas continuas e pontuais (teclado, mouse e controle/gamepad) com input buffering',
      '6.4 Deteccao de colisoes 2D: caixas alinhadas aos eixos (AABB), circulos e resolucao basica de sobreposicao',
      '6.5 Maquina de estados global do jogo (Menu, Jogando, Pausado, Vitoria, Game Over) e audio/pontuacao',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Um programa tradicional espera cliques do usuario; ja um jogo eletronico executa um laco continuo dezenas de vezes por segundo. A cada iteracao, medimos quanto tempo passou desde o quadro anterior (deltaTime em segundos, cerca de 0.0167s a 60 FPS). Multiplicar deslocamentos por deltaTime impede que o jogo rode rapido demais em monitores 144 Hz. Exemplo pratico de colisao AABB entre dois retangulos A e B: ha colisao se (A.x < B.x + B.w) && (A.x + A.w > B.x) && (A.y < B.y + B.h) && (A.y + A.h > B.y). Ao detectar colisao com uma moeda, incrementamos pontos, tocamos o efeito sonoro e desativamos a moeda; com um espinho, mudamos o estado para Game Over.',
    professionalApplications:
      'Desenvolvimento de mecanicas centrais de jogos 2D, motores leves em Canvas/SDL/Pygame/Love2D e programacao de gameplay.',
    practicalExercises: [
      'Exercicio 1: Implementar a funcao de intersecao entre dois circulos comparando distancia ao quadrado com (r1 + r2)^2 sem raiz quadrada.',
      'Exercicio 2: Desenhar o diagrama de transicao de estados entre MenuPrincipal, Jogando, Pausado e FimDeJogo indicando quais entradas disparam cada transicao.',
      'Exercicio 3: Calcular quantos pixels um personagem com velocidade 240 px/s percorre em um frame com deltaTime = 0.016s e em 0.033s.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Estude os trechos de codigo de game loop e AABB na apostila.',
  },

  'jd-disc-07': {
    officialCetamHours: 60,
    topics: [
      '7.1 Integracao dos fundamentos do Modulo I em um projeto jogavel 2D de escopo controlado',
      '7.2 Organizacao de repositorio Git (.gitignore, pastas src/, assets/, docs/) e README instrucional',
      '7.3 Construcao de prototipo funcional com loop, entrada responsiva, movimento vetorial, colisoes e placar',
      '7.4 Conducao de sessao de playtest supervisionado e registro de melhorias aplicadas',
      '7.5 Apresentacao tecnica do prototipo demonstrando GDD enxuto e codigo comentado',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: A Pratica Profissional Supervisionada I marca a transicao da teoria para a primeira entrega integrada do tecnico em jogos. O foco nao e quantidade excessiva de fases, mas solidez tecnica e jogabilidade clara: um prototipo completo com tela inicial, gameplay fluido independente de FPS, feedback visual/sonoro nas colisoes, pontuacao e reinicio limpo apos vitoria ou derrota. Exemplo pratico de estrutura de projeto: pasta /docs contendo gdd-resumido.md e registro de playtest; pasta /assets separando sprites, tilesets e audio; pasta /src dividindo gameLoop, player, colisoes e estados. Ao fim do playtest, cada bug ou ajuste de balanceamento vira um commit documentado.',
    professionalApplications:
      'Composicao de portfolio inicial, participacao em Game Jams e entregas de prototipos funcionais em ambiente de estudio.',
    practicalExercises: [
      'Exercicio 1: Estruturar o diretorio do prototipo 2D integrando o GDD de 1 pagina e o arquivo README com controles e objetivo.',
      'Exercicio 2: Gravar checklist de testes verificando movimentacao diagonal normalizada, colisao AABB sem travar em paredes e reinicio do placar.',
      'Exercicio 3: Documentar 3 ajustes reais realizados apos observar outra pessoa jogar o prototipo sem ajuda verbal.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Utilize a apostila como roteiro de entrega da Pratica I.',
  },

  'jd-disc-08': {
    officialCetamHours: 60,
    topics: [
      '8.1 Classes, objetos, construtores, encapsulamento e invariantes de estado (vida, energia, inventario)',
      '8.2 Heranca, polimorfismo, classes abstratas e interfaces (ex.: IDamageable, IInteractable)',
      '8.3 Composicao sobre heranca: arquitetura baseada em componentes reutilizaveis',
      '8.4 Padroes de projeto em jogos: Observer (eventos), State (estados de personagem) e Factory',
      '8.5 Principios SOLID aplicados para reduzir acoplamento entre logica de gameplay e interface',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Em jogos com dezenas de inimigos, itens e obstaculos destrutiveis, herancas profundas rapidamente criam classes rigidas e dificeis de manter. Ao usar interfaces como IDamageable (ReceberDano(quantidade)) e composicao (acoplar um componente BarraDeVida a caixas, chefes ou portas), um mesmo projetil aplica dano a qualquer entidade sem saber sua classe concreta. Exemplo pratico com Observer: quando o componente Saude perde pontos de vida, ele dispara o evento OnHealthChanged(atual, maximo); o HUD atualiza a barra e o sistema de audio toca o som de impacto sem que o personagem precise importar classes de UI.',
    professionalApplications:
      'Engenharia de software em motores modernos (Unity C#, Godot C#/GDScript, Unreal C++), desenvolvimento de sistemas escalaveis de RPG, combate e inventario.',
    practicalExercises: [
      'Exercicio 1: Modelar uma interface IInteractable com metodo Interagir(Jogador) e criar 3 implementacoes: Bau, Porta e NPC.',
      'Exercicio 2: Refatorar uma classe monolitica "Jogador" separando responsabilidades em Movimento, Saude e Inventario.',
      'Exercicio 3: Implementar o padrao State para alternar um personagem entre os estados Idle, Correndo e Pulando sem if/else gigante.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Consulte os diagramas de classes e padroes nos slides.',
  },

  'jd-disc-09': {
    officialCetamHours: 40,
    topics: [
      '9.1 Complexidade assintotica basica (Big-O: O(1), O(log n), O(n), O(n^2)) e impacto no orcamento de 16,6 ms/frame',
      '9.2 Pilhas (LIFO) aplicadas a historico de menus, pilha de acoes Undo/Redo e estados de cena',
      '9.3 Filas (FIFO) e Filas de Prioridade para filas de comandos, turnos e eventos assincronos',
      '9.4 Tabelas Hash (Map / Dictionary) para lookup O(1) de itens, definicoes de monstros e localizacao de textos',
      '9.5 Arvores (arvores de habilidades/dialogos) e Grafos (conexoes de salas, waypoints e busca em largura/profundidade)',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Escolher a estrutura de dados errada pode derrubar o frame rate conforme a fase cresce. Se um inventario ou catalogo possui 5.000 itens e procuramos um ID em uma lista simples a cada frame, fazemos milhares de comparacoes O(n); usando uma Tabela Hash (Dictionary/Map), a consulta cai para tempo constante O(1). Exemplo pratico: para gerenciar telas sobrepostas (Gameplay -> Pausa -> Configuracoes -> Graficos), uma Pilha (Stack) garante que pressionar Esc sempre fecha apenas a tela do topo e retorna exatamente a anterior. Ja um grafo ponderado conecta salas de uma masmorra com custos de travessia para planejar rotas.',
    professionalApplications:
      'Arquitetura de inventarios, sistemas de dialogo ramificado, filas de rede multiplayer, particao espacial basica e navegacao em mapas.',
    practicalExercises: [
      'Exercicio 1: Implementar em pseudocodigo ou JS/C# uma Pilha de telas com metodos push(tela), pop() e peek().',
      'Exercicio 2: Modelar um catalogo de 5 itens em Map/Dictionary indexado por codigo e recuperar preco e dano em O(1).',
      'Exercicio 3: Representar um mapa com 6 salas conectadas via lista de adjacencia de grafo e listar os vizinhos alcancaveis em 1 passo.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Revise a tabela comparativa Big-O na apostila.',
  },

  'jd-disc-10': {
    officialCetamHours: 60,
    topics: [
      '10.1 HTML5 semantico e elemento <canvas> 2D: contexto grafico, desenhos vetoriais e transformacoes de tela',
      '10.2 CSS3 responsivo (Flexbox, Grid, unidades relativas) para menus e overlays HUD sobre o Canvas',
      '10.3 JavaScript moderno (ES Modules, classes, manipulacao DOM, eventos de teclado/ponteiro e Web Audio API)',
      '10.4 Loop de jogo Web com requestAnimationFrame, controle de visibilidade de aba e calculo preciso de deltaTime',
      '10.5 Persistencia local (localStorage com cuidado), Fetch API assincrona e integracao segura com placar no servidor',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: A Web permite distribuir jogos instantaneamente sem instalacao previa. O elemento <canvas> oferece desenho rapido quadro a quadro via ctx.clearRect, ctx.drawImage e transformacoes (save/restore), enquanto HTML5 + CSS3 constroem menus e HUDs acessiveis e responsivos sobre a viewport. Nunca use laços infinitos bloqueantes ou setInterval impreciso: utilize window.requestAnimationFrame(loop), que recebe o timestamp em milissegundos sincronizado ao monitor. Exemplo pratico: calcular const dt = Math.min((now - lastTime) / 1000, 0.05) evita saltos gigantes de fisica se o jogador trocar de aba e voltar depois de alguns segundos.',
    professionalApplications:
      'Desenvolvimento de jogos HTML5 multiplataforma, advergames, jogos educativos em navegador, prototipos interativos e interfaces Web.',
    practicalExercises: [
      'Exercicio 1: Criar pagina HTML5 com Canvas 800x450 responsivo e HUD em CSS Flexbox exibindo vida e pontuacao no topo.',
      'Exercicio 2: Escrever funcao loop(timestamp) com requestAnimationFrame limitando deltaTime maximo a 0.05s ao alternar abas.',
      'Exercicio 3: Implementar envio assincrono de pontuacao via fetch() com async/await e tratamento de erro amigavel caso o servidor esteja offline.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Utilize os exemplos comentados de Canvas e Fetch na apostila.',
  },

  'jd-disc-11': {
    officialCetamHours: 40,
    topics: [
      '11.1 Modelagem relacional para jogos: jogadores, perfis, progressao por fase, inventarios e rankings',
      '11.2 Persistencia de saves (relacional normalizada vs. snapshots JSONB) e versionamento de save games',
      '11.3 Consultas SQL seguras (SELECT, INSERT, UPDATE, JOIN, ORDER BY) com parametros preparados contra SQL Injection',
      '11.4 Transacoes ACID para economia virtual (compra/troca atomica de itens sem duplicacao) e integridade de placares',
      '11.5 Seguranca e LGPD em jogos: minimizacao de dados, hashing de credenciais e anonimizacao de telemetria',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Jogos modernos mantem contas, conquistas, inventarios e rankings sincronizados em servidor. Se um jogador compra uma espada por 100 moedas, debitar as moedas e adicionar o item devem ocorrer dentro de uma unica transacao SQL (BEGIN ... COMMIT / ROLLBACK); se ocorrer falha no meio, nada fica inconsistente ou duplicado. Alem disso, nunca confie na pontuacao enviada cegamente pelo cliente sem validacao de limites ou logs no backend, nem concatene strings do usuario diretamente no SQL. Pela LGPD, rankings publicos devem exibir apenas apelidos (nicknames) e pontuacao — nunca e-mail, IP ou dados pessoais sensiveis.',
    professionalApplications:
      'Backend para jogos online/casuais, servicos de leaderboard, sistemas de telemetria de balanceamento e persistencia em nuvem.',
    practicalExercises: [
      'Exercicio 1: Modelar 3 tabelas SQL (players, saves, leaderboard_scores) com chaves primarias, estrangeiras e indice para Top 10.',
      'Exercicio 2: Escrever transacao SQL comentada simulando compra de item verificando saldo suficiente antes do UPDATE.',
      'Exercicio 3: Listar 4 cuidados obrigatorios da LGPD ao registrar telemetria de partidas e contas de menores ou adultos.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Revise o esquema SQL e exemplos de transacoes na apostila.',
  },

  'jd-disc-12': {
    officialCetamHours: 60,
    topics: [
      '12.1 Heuristicas de usabilidade e arquitetura da informacao aplicadas a menus, configuracoes e onboarding',
      '12.2 Interfaces diegeticas, espaciais, meta e nao diegeticas: quando usar cada abordagem no HUD',
      '12.3 Game Feel (Juice) equilibrado: feedback visual, sonoro e tatil sem poluir a leitura da acao',
      '12.4 Acessibilidade em jogos: contraste, tamanho de fonte, legendas, modo daltonico e remapeamento de controles',
      '12.5 Design responsivo para multiplas resolucoes e proporcoes (16:9, ultrawide, portrait mobile)',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Uma interface excelente e aquela que comunica o estado critico (vida, municao, objetivo, cooldown) em fracoes de segundo sem desviar os olhos do centro da acao. Enquanto a interface nao diegetica fica na camada da tela (como minimapa no canto), a interface diegetica integra a informacao ao proprio mundo (como um visor luminoso nas costas da armadura do personagem). Para acessibilidade real, nunca comunique perigo ou raridade apenas pela cor: combine cor + icone/forma + som/texto, permita ajustar tamanho de legendas e remapeamento de teclas, garantindo inclusao a mais jogadores.',
    professionalApplications:
      'Design de UI/UX para jogos, prototipagem de menus e HUDs, consultoria de acessibilidade (Game Accessibility Guidelines) e testes de usabilidade.',
    practicalExercises: [
      'Exercicio 1: Classificar 5 elementos de UI de jogos conhecidos entre diegetico, nao diegetico, espacial e meta.',
      'Exercicio 2: Auditar um HUD hipotetico identificando excesso de carga cognitiva e propor layout enxuto com hierarquia visual clara.',
      'Exercicio 3: Especificar checklist de 6 requisitos praticos de acessibilidade (visual, auditiva e motora) para um jogo 2D de acao.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Consulte os modelos de HUD e acessibilidade nos slides.',
  },

  'jd-disc-13': {
    officialCetamHours: 40,
    topics: [
      '13.1 Fundamentos de Game QA: planos de teste funcional, exploratorio, de regressao e compatibilidade',
      '13.2 Escrita de relatorios de bugs reproduziveis e testes unitarios automatizados para regras de jogo',
      '13.3 Orcamento de quadro (16,6 ms para 60 FPS) e uso de Profiler para localizar gargalos em CPU, GPU e memoria',
      '13.4 Otimizacao de memoria e CPU: Object Pooling, evitacao de alocacoes em Update e particionamento espacial',
      '13.5 Otimizacao de renderizacao: batching, Texture Atlases, compressao de texturas e reducao de draw calls',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: "Otimizacao prematura sem medicao gera complexidade desnecessaria" — primeiro medimos com o Profiler onde estao os milissegundos perdidos em cada quadro. Em 60 FPS, todo o trabalho de fisica, logica, audio e renderizacao precisa caber em 16,6 ms. Um vilao classico em linguagens gerenciadas (C#, JavaScript) sao travamentos (spikes) de Garbage Collection causados ao criar e destruir centenas de tiros/particulas por segundo. A solucao e Object Pooling: pre-alocamos um pool de 100 projeteis no inicio da fase e apenas ativamos/reciclamos instancias disponiveis em O(1), mantendo o frame time estavel.',
    professionalApplications:
      'Engenharia de QA para jogos, otimizacao de performance multiplataforma, automacao de testes e certificacao tecnica de builds.',
    practicalExercises: [
      'Exercicio 1: Redigir um relatorio completo de bug (titulo, severidade, ambiente, passos de reproducao, esperado vs. obtido).',
      'Exercicio 2: Escrever casos de teste unitario para validar que ReceberDano(50) nunca deixa HP menor que 0 e ativa isDead.',
      'Exercicio 3: Descrever o funcionamento passo a passo de um Object Pool de tamanho fixo para particulas de explosao.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Estude os roteiros de QA e Object Pooling nesta apostila.',
  },

  'jd-disc-14': {
    officialCetamHours: 60,
    topics: [
      '14.1 Arquitetura modular orientada a objetos integrando gameplay, UI responsiva e dados',
      '14.2 Aplicacao pratica de estruturas de dados (pilhas de menus, mapas de itens, filas de eventos)',
      '14.3 Persistencia validada de saves e placar com seguranca de dados e tratamento de erros',
      '14.4 Bateria de testes funcionais, unitarios e medicoes de profiling (FPS e uso de memoria)',
      '14.5 Relatorio tecnico da Pratica II documentando arquitetura, modelo de dados e ganhos de otimizacao',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Na Pratica Profissional Supervisionada II, o prototipo evolui para uma aplicacao estruturada com padroes de engenharia de software. O projeto deve demonstrar separacao clara entre entidades orientadas a objetos (usando interfaces e eventos), escolha consciente de estruturas de dados, interface responsiva com recursos de acessibilidade, gravacao/leitura confiavel de progresso ou ranking e evidencias objetivas de QA. Exemplo pratico: comparar no relatorio tecnico o frame time e o numero de alocacoes por segundo antes e depois de substituir a criacao dinamica de objetos por Object Pooling.',
    professionalApplications:
      'Desenvolvimento full-stack de jogos Web/desktop, entrega de marcos de producao (Milestones) e documentacao de qualidade tecnica.',
    practicalExercises: [
      'Exercicio 1: Documentar o diagrama simplificado de classes/componentes e o fluxo de eventos entre Gameplay, Audio e HUD.',
      'Exercicio 2: Executar roteiro com 8 casos de teste cobrindo gameplay, pausa, salvamento, entrada invalida e acessibilidade.',
      'Exercicio 3: Registrar comparativo de metricas (FPS medio, frame time maximo e memoria) antes e apos uma otimizacao medida.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Siga o checklist de entrega da Pratica II na apostila.',
  },

  'jd-disc-15': {
    officialCetamHours: 80,
    topics: [
      '15.1 Interface do Unity Editor, hierarquia de cenas, Prefabs aninhados e fluxo de trabalho 2D',
      '15.2 Scripting C# com MonoBehaviour: ciclo de vida (Awake, OnEnable, Start, Update, FixedUpdate)',
      '15.3 Fisica 2D no Unity: Rigidbody2D, Box/Circle/CompositeCollider2D, Raycast2D e deteccao de chao',
      '15.4 Construcao de cenarios com Grid e Tilemaps 2D, camadas de ordenacao (Sorting Layers) e Parallax',
      '15.5 Maquinas de animacao (Animator 2D), Eventos em C# e ScriptableObjects para dados desacoplados',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: O Unity organiza tudo em GameObjects compostos por Components, controlados por scripts C# herdados de MonoBehaviour. Um erro comum de iniciantes e alterar velocidades fisicas dentro de Update() (que varia com o FPS) em vez de FixedUpdate() (passo fisico fixo, padrao 50 Hz). Exemplo pratico: ler o input horizontal em Update() para nao perder cliques curtos, e aplicar rb.velocity = new Vector2(inputX * speed, rb.velocity.y) dentro de FixedUpdate(). Para construir fases 2D sem emendas que prendam o personagem, combinamos TilemapCollider2D com CompositeCollider2D, gerando um contorno fisico continuo. ScriptableObjects guardam atributos de armas e inimigos fora das cenas.',
    professionalApplications:
      'Producao profissional de jogos 2D comerciais em Unity (plataformas, metroidvanias, roguelikes, puzzles) para PC, web e mobile.',
    practicalExercises: [
      'Exercicio 1: Explicar a diferenca pratica entre Update() e FixedUpdate() ao programar pulo e movimento com Rigidbody2D.',
      'Exercicio 2: Projetar um ScriptableObject "DadosInimigoSO" com vidaMaxima, velocidade, dano e prefabDrop.',
      'Exercicio 3: Configurar a ordem de camadas (Background -> Cenario -> Coletaveis -> Player -> Foreground -> UI) usando Sorting Layers.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Revise o ciclo de vida MonoBehaviour e exemplos C# na apostila.',
  },

  'jd-disc-16': {
    officialCetamHours: 80,
    topics: [
      '16.1 Espaco 3D, sistemas de coordenadas (X, Y, Z), angulos de Euler vs. Quaternions e prevencao de Gimbal Lock',
      '16.2 Geometria 3D (malhas, UV mapping), materiais PBR (Albedo, Metallic, Roughness, Normal Map) e shaders',
      '16.3 Iluminacao 3D (Directional, Point, Spot), Lightmaps (Baked Lighting) e pos-processamento otimizado',
      '16.4 Fisica 3D (Rigidbody, CharacterController, Raycast 3D) e cameras em primeira/terceira pessoa (Cinemachine)',
      '16.5 Fundamentos de Realidade Virtual (XR): estereoscopia, XR Interaction Toolkit, 90 FPS e conforto do usuario',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Ao passar para 3D, alem do eixo Z de profundidade, lidamos com rotacoes complexas e custo elevado de renderizacao. Usar angulos de Euler sequenciais pode causar Gimbal Lock (perda de um eixo de giro); por isso engines usam Quaternions internamente e oferecem Quaternion.Slerp para girar cameras e personagens suavemente. Na iluminacao, luzes dinamicas projetando sombras custam muito em GPU: marcar paredes estaticas como Static e gerar Lightmaps pre-calculados mantem visual rico com alta performance. Em Realidade Virtual (XR), queda de FPS abaixo da taxa do visor ou aceleracao brusca da camera provoca enjoo (motion sickness); priorize locomoção por teleporte, vinheta de conforto e baixa latencia.',
    professionalApplications:
      'Desenvolvimento de jogos 3D para PC/console, simuladores virtuais de treinamento tecnico, tours interativos em VR e experiencias XR.',
    practicalExercises: [
      'Exercicio 1: Explicar o fenomeno de Gimbal Lock e como Quaternion.LookRotation + Slerp resolvem a orientacao suave de um alvo 3D.',
      'Exercicio 2: Diferenciar quando usar luz Realtime vs. Baked Lightmap em uma cena interna com 15 luminarias.',
      'Exercicio 3: Listar 4 boas praticas obrigatorias de ergonomia e desempenho para evitar desconforto em aplicacoes de Realidade Virtual.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Consulte os quadros comparativos de PBR, luz e XR na apostila.',
  },

  'jd-disc-17': {
    officialCetamHours: 80,
    topics: [
      '17.1 Arquitetura mobile (Android/iOS): ciclos de pausa/foco do SO, resolucoes variadas, DPI e Safe Area (notches)',
      '17.2 Entradas por toque (Touch): toque simples, multi-touch, arraste (swipe), pinca e joysticks virtuais ergonomicos',
      '17.3 Gestao de bateria, controle termico (thermal throttling) e orcamento rigoroso de memoria/draw calls',
      '17.4 Otimizacao de assets moveis: compressao ASTC/ETC2, reducao de poligonos e audio comprimido (Vorbis/ADPCM)',
      '17.5 Empacotamento e distribuicao: assinatura digital, Android App Bundle (AAB), permissoes minimas e regras das lojas',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Um smartphone nao tem ventilacao ativa nem energia ilimitada: se o jogo usar 100% da GPU sem controle, o aparelho aquece rapidamente e reduz o clock do processador (thermal throttling), derrubando o FPS pela metade. Por isso, jogos Android e iOS exigem compressao de texturas nativa da GPU (ASTC/ETC2), reducao de transparências sobrepostas (overdraw) e interface ancorada dentro da Safe Area para nao esconder botoes sob cameras frontais ou bordas arredondadas. Na publicacao Android, o Google Play exige pacote Android App Bundle (AAB) assinado com chave privada segura e apenas as permissoes estritamente necessarias.',
    professionalApplications:
      'Desenvolvimento de jogos casuais e mid-core para Android/iOS, aplicativos interativos educacionais e portabilidade de jogos PC/Web para mobile.',
    practicalExercises: [
      'Exercicio 1: Projetar o posicionamento ergonomico de controles touch (thumb zones) respeitando a Safe Area em modo paisagem.',
      'Exercicio 2: Identificar 3 causas de consumo excessivo de bateria em jogos mobile e propor mitigacoes tecnicas.',
      'Exercicio 3: Descrever o fluxo de geracao de build de producao Android (Keystore, AAB, teste em aparelho real de entrada).',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Utilize o checklist de otimizacao mobile e lojas na apostila.',
  },

  'jd-disc-18': {
    officialCetamHours: 40,
    topics: [
      '18.1 Maquinas de Estados Finitos (FSM) para NPCs: Patrulha, Alerta, Perseguicao, Ataque e Recuo',
      '18.2 Behavior Trees (Arvores de Comportamento): nos Sequence, Selector, Leaf e Decorators',
      '18.3 Steering Behaviors (Craig Reynolds): Seek, Flee, Arrive, Wander e desvio de obstaculos',
      '18.4 Navegacao e Pathfinding: grafos em grade, NavMesh e algoritmo heuristico A* (f(n) = g(n) + h(n))',
      '18.5 Percepcão sensorial (campo de visao, audicao), balanceamento de desafio justo e geracao procedural basica',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: Na Inteligencia Artificial aplicada a jogos, o objetivo nao e criar um oponente invencivel, mas sim agentes criveis, legiveis e divertidos de enfrentar. Maquinas de Estados Finitos (FSM) funcionam muito bem para inimigos simples (Patrulha -> se ver jogador vai para Perseguir -> se entrar no alcance vai para Atacar). Quando o comportamento fica complexo, Behavior Trees oferecem composicao modular via nos Selector (tenta filhos ate um ter sucesso) e Sequence (executa passos em ordem enquanto tiverem sucesso). Para contornar paredes e corredores, o algoritmo A* calcula f(n) = g(n) + h(n) combinando o custo real desde a origem com a distancia heuristica ate o alvo sobre um grafo ou NavMesh.',
    professionalApplications:
      'Programacao de IA de combate, NPCs aliados, simuladores de trafego/multidao, balanceamento adaptativo e geracao procedural de fases.',
    practicalExercises: [
      'Exercicio 1: Desenhar uma FSM de guarda com 4 estados e condicoes explicitas de transicao (visao, som, perda de alvo, baixa vida).',
      'Exercicio 2: Calcular f(n) = g(n) + h(n) (distancia Manhattan) em uma pequena grade 4x4 com obstaculo para escolher o proximo passo do A*.',
      'Exercicio 3: Estruturar uma Behavior Tree simples com Selector raiz decidindo entre "Fugir se vida < 20%", "Atacar se proximo" ou "Patrulhar".',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Revise o passo a passo do A* e Behavior Trees nos slides.',
  },

  'jd-disc-19': {
    officialCetamHours: 60,
    topics: [
      '19.1 Planejamento e consolidacao do Projeto Integrador Final de Jogos Digitais (2D, 3D, Mobile ou XR)',
      '19.2 Integracao de agentes inteligentes (FSM/Behavior Tree/A*), fisica e HUD responsivo/acessivel',
      '19.3 Persistencia testada (saves/conquistas/ranking), audio polido e feedback ao jogador (game feel)',
      '19.4 Validacao final de QA, profiling de desempenho em build compilado e checklist de empacotamento',
      '19.5 Defesa tecnica final com demonstracao jogavel, GDD atualizado e documentacao de arquitetura',
    ],
    didacticExplanationAndExample:
      'Explicacao didatica: A Pratica Profissional Supervisionada III sintetiza toda a trilha formativa do Curso Tecnico de Nivel Medio em Programacao de Jogos Digitais. O estudante ou equipe entrega um build executavel completo e testado fora do editor, demonstrando ciclo fechado de jogo (Menu -> Tutorial/Onboarding -> Gameplay com desafio e IA -> Pausa -> Condicao de Fim/Vitoria -> Persistencia e Reinicio). Antes da apresentacao final, executa-se um checklist rigoroso no build empacotado: ausencia de excecoes em console, FPS estavel dentro do alvo da plataforma, controles testados e documentacao tecnica revisada.',
    professionalApplications:
      'Lancamento de projetos autorais/indie, portfolio tecnico completo para vagas de Programador de Jogos Junior/Unity/Web e incubacao de projetos.',
    practicalExercises: [
      'Exercicio 1: Preencher o Checklist Pre-Lancamento validando fluxo de cenas, salvamento apos fechar/reabrir e resolucoes alvo.',
      'Exercicio 2: Elaborar roteiro de demonstracao ao vivo de 5 minutos destacando arquitetura de codigo, comportamento da IA e metricas de FPS.',
      'Exercicio 3: Atualizar o GDD final comparando escopo planejado vs. entregue e registrando licoes aprendidas de QA.',
    ],
    complementaryResources:
      'Videoaula pendente de gravacao pelo estudio institucional (isAvailable: false). Utilize esta apostila e o Tutor IA para revisar sua entrega final.',
  },
};

function normalizeAscii(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[•–—→≥≤√]/g, (m) => {
      if (m === '•') return '*';
      if (m === '–' || m === '—') return '-';
      if (m === '→') return '->';
      if (m === '≥') return '>=';
      if (m === '≤') return '<=';
      if (m === '√') return 'sqrt';
      return '-';
    })
    .replace(/[^\x20-\x7E\n]/g, ' ');
}

function generateValidPDF(title: string, courseHeader: string, pages: Array<{ header: string; text: string }>): Buffer {
  const objects: string[] = [];

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj');
  const kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>\nendobj`);

  pages.forEach((page, i) => {
    const pageObjNum = 3 + i * 3;
    const contentObjNum = 4 + i * 3;
    const fontObjNum = 5 + i * 3;

    objects.push(
      `${pageObjNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${contentObjNum} 0 R /Resources << /Font << /F1 ${fontObjNum} 0 R >> >> >>\nendobj`
    );

    const headerL1 = normalizeAscii(courseHeader);
    const headerL2 = 'MATERIAL DIDATICO INSTITUCIONAL - PRE-CURSO CAMPUS IA (10H POR COMPONENTE)';
    const headerL3 = 'Referencia Documental: Matriz Curricular CETAM (1.000h ref.) | CAMPUS IA: 190h (19 x 10h)';
    const fullText = normalizeAscii(
      `[${title.toUpperCase()} - PAGINA ${i + 1}]\n${headerL1}\n${headerL2}\n${headerL3}\n\n${page.header}\n\n${page.text}`
    );

    const lines = fullText.split('\n').filter((l) => l.trim().length > 0);
    let streamText = 'BT\n/F1 10.5 Tf\n45 742 Td\n14 TL\n';

    lines.forEach((line) => {
      const words = line.split(' ');
      let currentLine = '';
      words.forEach((w) => {
        if (!currentLine) {
          currentLine = w;
        } else if ((currentLine + ' ' + w).length <= 76) {
          currentLine += ' ' + w;
        } else {
          const escaped = currentLine.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
          streamText += `(${escaped}) '\n`;
          currentLine = w;
        }
      });
      if (currentLine) {
        const escaped = currentLine.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
        streamText += `(${escaped}) '\n`;
      }
    });
    streamText += 'ET';

    const streamLen = Buffer.byteLength(streamText, 'utf8');
    objects.push(`${contentObjNum} 0 obj\n<< /Length ${streamLen} >>\nstream\n${streamText}\nendstream\nendobj`);
    objects.push(`${fontObjNum} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj`);
  });

  let body = '%PDF-1.4\n';
  const offsets: number[] = [0];

  objects.forEach((obj) => {
    offsets.push(Buffer.byteLength(body, 'utf8'));
    body += obj + '\n';
  });

  const xrefOffset = Buffer.byteLength(body, 'utf8');
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    const offsetStr = String(offsets[i]).padStart(10, '0');
    xref += `${offsetStr} 0000 n \n`;
  }

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(body + xref + trailer, 'utf8');
}

export function seedAllJogosDigitaisMaterials() {
  const totalPreCourseHours = JOGOS_DIGITAIS_DISCIPLINES.length * 10;
  console.log(
    `🎮 Gerando materiais didáticos específicos para ${JOGOS_DIGITAIS_COURSE.shortTitle} (${JOGOS_DIGITAIS_DISCIPLINES.length} componentes x 10h = ${totalPreCourseHours}h)...`
  );

  JOGOS_DIGITAIS_DISCIPLINES.forEach((disc) => {
    const relDir = disc.localMaterialPath.replace(/^\/+/, '');
    const fullDirPath = path.join(publicRoot, relDir);
    if (!fs.existsSync(fullDirPath)) {
      fs.mkdirSync(fullDirPath, { recursive: true });
    }

    const discNum = String(disc.order).padStart(2, '0');
    const detail = COMPONENT_PEDAGOGICAL_DETAILS[disc.id];
    const quiz = JOGOS_DIGITAIS_FIXATION_QUIZZES[disc.id];

    const quizSummaryText = quiz
      ? quiz.questions
          .map((q, idx) => {
            const ansIdx = quiz.correctAnswers[idx] ?? 0;
            const letter = ['A', 'B', 'C'][ansIdx] || 'A';
            return `${q.question}\n${q.options.map((o, oi) => `  ${['A', 'B', 'C'][oi]}) ${o}`).join('\n')}\nGabarito: Alternativa ${letter}`;
          })
          .join('\n\n') + `\n\nCriterio de correcao e justificativa: ${quiz.explanation} (Nota minima 7,0 na plataforma CAMPUS IA).`
      : '';

    const pages = [
      {
        header: `Secao 1: Ementa, Topicos e Competencias — ${disc.code}: ${disc.title}`,
        text: `${disc.summary}\n\nReferencia oficial do componente na Matriz Curricular CETAM: ${detail.officialCetamHours}h (padronizada em 10h no pre-curso CAMPUS IA).\n\nTopicos estruturados:\n${detail.topics.join('\n')}\n\nCompetencias esperadas:\n- ${disc.competencies.join('\n- ')}`,
      },
      {
        header: 'Secao 2: Explicacao Didatica, Exemplo Pratico e Aplicacoes Profissionais',
        text: `${detail.didacticExplanationAndExample}\n\nAplicacoes profissionais:\n${detail.professionalApplications}`,
      },
      {
        header: 'Secao 3: Atividades de Fixacao, Exercicios Praticos e Recursos Complementares',
        text: `Exercicios praticos:\n${detail.practicalExercises.join('\n')}\n\nMateriais complementares e status de videoaula:\n${detail.complementaryResources}`,
      },
      {
        header: 'Secao 4: Questionario de Avaliacao e Gabarito Comentado',
        text: quizSummaryText,
      },
    ];

    const courseBanner = `${JOGOS_DIGITAIS_COURSE.title} (${totalPreCourseHours}H NA CAMPUS IA | MATRIZ CETAM 1.000H REF.)`;
    const pdfBuffer = generateValidPDF(`${disc.code}: ${disc.title}`, courseBanner, pages);

    const aulaPdfName = `apostila-aula-${discNum}.pdf`;
    fs.writeFileSync(path.join(fullDirPath, aulaPdfName), pdfBuffer);

    const slidesPages = [
      {
        header: `LAMINA 1 — APRESENTACAO E TOPICOS (${disc.code})`,
        text: `${disc.title}\nModulo: ${disc.moduleTitle} | Carga Horaria Pre-Curso: 10h (Ref. CETAM: ${detail.officialCetamHours}h)\n\n${detail.topics.join('\n')}`,
      },
      {
        header: 'LAMINA 2 — EXEMPLO PRATICO E APLICACAO',
        text: `${detail.didacticExplanationAndExample}\n\nMercado e Pratica: ${detail.professionalApplications}`,
      },
      {
        header: 'LAMINA 3 — EXERCICIOS E CRITERIOS DE APROVACAO',
        text: `${detail.practicalExercises.join('\n')}\n\nAvaliacao CAMPUS IA: Teste de Fixacao (nota >= 7,0) e Avaliacao Final de 10 questoes (nota >= 7,0).`,
      },
    ];
    const slidesBuffer = generateValidPDF(`SLIDES ${disc.code}: ${disc.title}`, courseBanner, slidesPages);
    const slidesPdfName = `slides-aula-${discNum}.pdf`;
    fs.writeFileSync(path.join(fullDirPath, slidesPdfName), slidesBuffer);

    let txtContent = `# ${disc.code} — ${disc.title.toUpperCase()}\n`;
    txtContent += `# ${JOGOS_DIGITAIS_COURSE.title} (${totalPreCourseHours} HORAS NA CAMPUS IA)\n`;
    txtContent += `# MÓDULO: ${disc.moduleTitle || `Módulo ${disc.moduleId}`} | CARGA HORÁRIA CAMPUS IA: ${disc.hours} HORAS\n`;
    txtContent += `# Referência Documental: Matriz Curricular CETAM (1.000h totais na matriz oficial; ${detail.officialCetamHours}h neste componente como referência documental).\n\n`;
    pages.forEach((p, idx) => {
      txtContent += `--- Página ${idx + 1}: ${p.header}\n${p.text}\n\n`;
    });

    fs.writeFileSync(path.join(fullDirPath, 'material-estudo.txt'), txtContent, 'utf8');
    fs.writeFileSync(path.join(fullDirPath, `apostila-aula-${discNum}.txt`), txtContent, 'utf8');

    const readmeContent =
      `# ${disc.code} — ${disc.title}\n\n` +
      `${JOGOS_DIGITAIS_COURSE.title}.\n` +
      `Módulo: ${disc.moduleTitle || `Módulo ${disc.moduleId}`} | Carga Horária CAMPUS IA: 10 horas.\n` +
      `Referência Documental: Matriz Curricular CETAM (componente de ${detail.officialCetamHours}h na matriz oficial; total de 1.000h como referência documental; pré-curso CAMPUS IA com ${JOGOS_DIGITAIS_DISCIPLINES.length} componentes × 10h = ${totalPreCourseHours} horas).\n\n` +
      `### Arquivos disponíveis no diretório:\n` +
      `- \`video-aula-${discNum}.mp4\`: **Conteúdo pendente de gravação pelo estúdio institucional** (sinalizado como \`isAvailable: false\` na plataforma)\n` +
      `- \`${slidesPdfName}\`: Lâminas de apresentação em PDF da aula\n` +
      `- \`${aulaPdfName}\`: Apostila principal completa em PDF com tópicos, exemplos, exercícios e gabarito\n` +
      `- \`apostila-aula-${discNum}.txt\`: Versão textual integral da apostila\n` +
      `- \`material-estudo.txt\`: Texto oficial indexado pelo Tutor IA (RAG)\n`;
    fs.writeFileSync(path.join(fullDirPath, 'README.md'), readmeContent, 'utf8');
  });

  console.log(`🎉 Materiais didáticos de Programação de Jogos Digitais (${JOGOS_DIGITAIS_DISCIPLINES.length} componentes) gerados com sucesso!`);
}

if (process.argv[1] && process.argv[1].includes('seed-jogos-digitais-materials')) {
  seedAllJogosDigitaisMaterials();
}
