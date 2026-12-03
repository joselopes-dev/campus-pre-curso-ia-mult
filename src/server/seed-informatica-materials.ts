import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { INFORMATICA_DISCIPLINES, INFORMATICA_COURSE } from '../db/informatica-seed.ts';
import { INFORMATICA_FIXATION_QUIZZES } from '../db/informatica-quizzes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicRoot = path.resolve(__dirname, '../../public');

interface ComponentPedagogicalContent {
  topics: string[];
  didacticExplanationAndExample: string;
  professionalApplications: string;
  practicalExercises: string[];
  complementaryResources: string;
}

const COMPONENT_PEDAGOGICAL_DETAILS: Record<string, ComponentPedagogicalContent> = {
  'info-disc-01': {
    topics: [
      '1.1 Evolução histórica dos computadores e gerações de hardware',
      '1.2 Arquitetura de Von Neumann: UCP (ULA + UC), memória principal, memória cache e E/S',
      '1.3 Sistemas de numeração (binário, octal, decimal, hexadecimal) e unidades (bit, byte, KiB/MiB/GiB)',
      '1.4 Classificação de software, computação em nuvem e segurança digital cotidiana',
    ],
    didacticExplanationAndExample:
      'Exemplo prático de conversão: para converter 10110₂ para decimal, soma-se 1*2^4 + 0*2^3 + 1*2^2 + 1*2^1 + 0*2^0 = 16 + 0 + 4 + 2 + 0 = 22. Em hexadecimal, agrupam-se bits de 4 em 4: 10110₂ = 0001 0110₂ = 16₁₆. Compreender essa base explica endereços de memória, máscaras IP e códigos de cores RGB.',
    professionalApplications:
      'Dimensionamento de estações de trabalho, especificação de compras de hardware, leitura de especificações técnicas de servidores e suporte inicial a usuários.',
    practicalExercises: [
      'Exercício 1: Converta os valores decimais 42, 127 e 255 para binário e hexadecimal.',
      'Exercício 2: Classifique 6 periféricos de um laboratório entre entrada, saída, mistos e armazenamento não volátil.',
    ],
    complementaryResources:
      'Leitura complementar: Tanenbaum (Organização Estruturada de Computadores) e documentação técnica sobre arquitetura x86-64/ARM. Videoaula expositiva institucional: pendente de gravação pelo estúdio (utilize esta apostila, os slides e o Tutor IA).',
  },
  'info-disc-02': {
    topics: [
      '1.1 Comunicação assertiva, escuta ativa e postura profissional no atendimento de TI',
      '1.2 Trabalho em equipe, feedback construtivo e gestão de conflitos técnicos',
      '1.3 Ética digital, sigilo de informações, propriedade intelectual e LGPD (Lei 13.709/2018)',
      '1.4 TI Verde, acessibilidade digital e responsabilidade socioambiental',
    ],
    didacticExplanationAndExample:
      'Exemplo prático de atendimento ético: ao receber um chamado de lentidão em estação do setor financeiro, o técnico solicita acesso consentido, oculta relatórios confidenciais da tela, registra apenas os logs técnicos do processo no sistema de chamados e encaminha baterias inservíveis para coleta de logística reversa certificada.',
    professionalApplications:
      'Atendimento presencial e remoto em equipes de suporte, tratamento adequado de incidentes envolvendo dados pessoais e relacionamento com clientes internos e externos.',
    practicalExercises: [
      'Exercício 1: Reescreva 3 mensagens técnicas cheias de jargões em orientações claras para um usuário iniciante.',
      'Exercício 2: Identifique 4 dados pessoais sensíveis que exigem proteção estrita segundo a LGPD em sistemas escolares.',
    ],
    complementaryResources:
      'Leitura complementar: Cartilha de Boas Práticas da ANPD (LGPD) e Política Nacional de Resíduos Sólidos. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-03': {
    topics: [
      '1.1 Papel do Kernel, chamadas de sistema e gerenciamento de processos/threads',
      '1.2 Gerência de memória principal, paginação e memória virtual',
      '1.3 Sistemas de arquivos (NTFS, ext4, FAT32), permissões e controle de usuários',
      '1.4 Administração via linha de comando (Linux Bash e Windows PowerShell) e máquinas virtuais',
    ],
    didacticExplanationAndExample:
      'Exemplo prático em Linux CLI: `mkdir -p ~/projeto-ti && touch ~/projeto-ti/backup.sh && chmod 740 ~/projeto-ti/backup.sh && ls -l ~/projeto-ti`. O código octal 740 concede rwx (7) ao proprietário, r-- (4) ao grupo e --- (0) aos demais usuários. Para inspecionar processos e memória: `ps aux | head -n 10` e `free -h`.',
    professionalApplications:
      'Administração de estações Windows/Linux, automação de rotinas operacionais, auditoria de permissões e criação de ambientes isolados em máquinas virtuais.',
    practicalExercises: [
      'Exercício 1: Crie em ambiente de laboratório uma árvore de diretórios com permissões restritas somente ao dono (chmod 700).',
      'Exercício 2: Compare o consumo de RAM e CPU de dois processos utilizando Gerenciador de Tarefas ou top/htop.',
    ],
    complementaryResources:
      'Leitura complementar: Tanenbaum (Sistemas Operacionais Modernos) e guias oficiais Ubuntu/Debian CLI e Microsoft Learn PowerShell. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-04': {
    topics: [
      '1.1 Decomposição de problemas, fluxogramas, pseudocódigo e teste de mesa',
      '1.2 Variáveis, tipos primitivos e operadores aritméticos, relacionais e lógicos',
      '1.3 Estruturas de decisão (se-então-senão) e laços de repetição (para, enquanto, repita)',
      '1.4 Vetores, matrizes, funções e passagem de parâmetros',
    ],
    didacticExplanationAndExample:
      'Exemplo em pseudocódigo com teste de mesa:\n```text\nALGORITMO CalculaMedia\n  soma <- 0\n  PARA i DE 1 ATE 3 FACA\n    LEIA nota\n    soma <- soma + nota\n  FIMPARA\n  media <- soma / 3\n  SE (media >= 7.0) ENTAO ESCREVA("Aprovado") SENAO ESCREVA("Revisao") FIMSE\nFIMALGORITMO\n```\nCom notas 8.0, 6.0 e 7.0 -> soma=21.0, media=7.0 -> saída: "Aprovado".',
    professionalApplications:
      'Base indispensável para qualquer linguagem de programação, automação de scripts administrativos, validação de regras de negócio e resolução algorítmica.',
    practicalExercises: [
      'Exercício 1: Elabore o pseudocódigo e o teste de mesa para encontrar o maior número em um vetor de 5 posições.',
      'Exercício 2: Crie um algoritmo que valide faixa etária e exiba categoria utilizando desvios encadeados.',
    ],
    complementaryResources:
      'Leitura complementar: Forbellone & Eberspacher (Lógica de Programação) e prática visual em Portugol Studio. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-05': {
    topics: [
      '1.1 Componentes internos: placa-mãe, chipset, CPU, memória RAM, SSD/HDD e fontes ATX',
      '1.2 Segurança elétrica e proteção contra descarga eletrostática (ESD)',
      '1.3 Configuração de BIOS/UEFI, sequência de boot e diagnóstico POST (códigos de bip)',
      '1.4 Manutenção preventiva, corretiva, instalação de SO, drivers e rotinas de backup',
    ],
    didacticExplanationAndExample:
      'Exemplo de roteiro diagnóstico (POST sem vídeo): (1) Desconectar cabo de força e descarregar energia residual; (2) Vestir pulseira ESD; (3) Inspecionar fonte ATX e LEDs de diagnóstico na placa-mãe; (4) Remover e limpar contatos dos pentes de memória RAM com limpa-contatos apropriado; (5) Testar um módulo por vez em slots distintos.',
    professionalApplications:
      'Bancadas de assistência técnica, suporte presencial corporativo, upgrades de parque tecnológico e elaboração de laudos de manutenção.',
    practicalExercises: [
      'Exercício 1: Liste o passo a passo seguro de troca de pasta térmica e verificação térmica após montagem.',
      'Exercício 2: Monte uma lista de verificação pré-formatação contemplando backup de pastas do usuário e drivers de rede.',
    ],
    complementaryResources:
      'Leitura complementar: Manuais de placas-mãe ATX/UEFI e guias de ferramentas de diagnóstico S.M.A.R.T. (smartctl/CrystalDiskInfo). Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-06': {
    topics: [
      '1.1 Ciclo de vida de projetos técnicos: iniciação, planejamento, execução, monitoramento e encerramento',
      '1.2 Definição de problema, justificativa, objetivos gerais e específicos e escopo',
      '1.3 Estrutura Analítica do Projeto (EAP), cronograma, orçamento e gestão de riscos',
      '1.4 Redação técnica conforme normas ABNT (NBR 14724 / NBR 6023) e apresentação de projetos',
    ],
    didacticExplanationAndExample:
      'Exemplo de estrutura de escopo técnico: Problema -> "Laboratório escolar sem controle de inventário de máquinas"; Objetivo Geral -> "Implantar sistema web local de inventário com registro de manutenções"; Entregáveis -> (1) Levantamento de 30 máquinas; (2) Banco SQL normalizado; (3) Interface de consulta; (4) Manual do operador.',
    professionalApplications:
      'Elaboração de propostas de implantação de sistemas e redes, documentação de TCC/práticas supervisionadas e comunicação com gestores.',
    practicalExercises: [
      'Exercício 1: Redija objetivo geral e 3 objetivos específicos mensuráveis para um projeto de modernização de rede.',
      'Exercício 2: Formate 3 referências bibliográficas técnicas seguindo a NBR 6023 da ABNT.',
    ],
    complementaryResources:
      'Leitura complementar: Guia PMBOK (conceitos fundamentais de escopo e EAP) e manuais de normalização ABNT. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-07': {
    topics: [
      '1.1 Integração aplicada: hardware, sistemas operacionais, lógica e postura profissional',
      '1.2 Execução supervisionada de checklist de diagnóstico, backup e implantação de estação',
      '1.3 Registro de Ordem de Serviço (OS) técnica e controle de conformidade',
      '1.4 Elaboração de relatório técnico consolidado das atividades do Módulo I',
    ],
    didacticExplanationAndExample:
      'Exemplo de Ordem de Serviço preenchida: Ativo #LAB-014 | Sintoma: reinicializações aleatórias | Diagnóstico: temperatura de CPU em 94°C por cooler obstruído | Ação: limpeza preventiva, aplicação de pasta térmica e teste de estresse por 20 min (máx. 64°C) | Status: validado com assinatura do usuário.',
    professionalApplications:
      'Vivência prática inicial em ambientes de suporte técnico, laboratórios de informática e centrais de manutenção.',
    practicalExercises: [
      'Exercício 1: Preencha um modelo completo de Ordem de Serviço simulando troca de SSD e restauração de sistema.',
      'Exercício 2: Elabore um relatório técnico de 1 página documentando fluxo de atendimento ético e técnico.',
    ],
    complementaryResources:
      'Leitura complementar: Modelos institucionais de Ordem de Serviço e listas de verificação de bancada. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-08': {
    topics: [
      '1.1 Sintaxe Python 3, variáveis, f-strings, controle de fluxo e compreensões de lista',
      '1.2 Estruturas nativas: listas, tuplas, conjuntos (set) e dicionários (dict)',
      '1.3 Funções, módulos, manipulação de arquivos (with open), CSV/JSON e tratamento de exceções',
      '1.4 Introdução à Programação Orientada a Objetos: classes, atributos e métodos',
    ],
    didacticExplanationAndExample:
      'Exemplo prático em Python 3:\n```python\nimport json\n\nclass Equipamento:\n    def __init__(self, codigo: str, status: str = "ativo"):\n        self.codigo = codigo\n        self.status = status\n\ninventario = {"LAB-01": Equipamento("LAB-01").__dict__}\ntry:\n    with open("inventario.json", "w", encoding="utf-8") as f:\n        json.dump(inventario, f, indent=2, ensure_ascii=False)\nexcept OSError as err:\n    print(f"Erro ao gravar arquivo: {err}")\n```',
    professionalApplications:
      'Automação de tarefas administrativas em TI, scripts de parsing de logs, desenvolvimento backend e prototipagem rápida de ferramentas.',
    practicalExercises: [
      'Exercício 1: Escreva uma função Python que leia um arquivo de log de texto e conte quantas linhas contêm a palavra ERROR.',
      'Exercício 2: Crie uma classe `ChamadoTI` com métodos para abrir, atribuir técnico e encerrar o atendimento.',
    ],
    complementaryResources:
      'Leitura complementar: Documentação oficial Python 3 (docs.python.org/pt-br/3/) e PEP 8 (Guia de Estilo). Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-09': {
    topics: [
      '1.1 Sistemas Gerenciadores de Banco de Dados (SGBD) e modelo relacional',
      '1.2 Modelagem conceitual (MER/DER): entidades, atributos e cardinalidades (1:1, 1:N, N:N)',
      '1.3 Normalização de dados (1FN, 2FN e 3FN) e integridade referencial',
      '1.4 Linguagem SQL fundamental: DDL (CREATE/ALTER) e DML (INSERT, SELECT, UPDATE, DELETE)',
    ],
    didacticExplanationAndExample:
      'Exemplo prático SQL (DDL + DML):\n```sql\nCREATE TABLE clientes (\n  id SERIAL PRIMARY KEY,\n  nome VARCHAR(120) NOT NULL,\n  email VARCHAR(160) UNIQUE NOT NULL\n);\nCREATE TABLE chamados (\n  id SERIAL PRIMARY KEY,\n  cliente_id INT NOT NULL REFERENCES clientes(id),\n  titulo VARCHAR(140) NOT NULL\n);\nINSERT INTO clientes (nome, email) VALUES (\'Ana Souza\', \'ana@exemplo.br\');\nSELECT c.nome, ch.titulo FROM chamados ch JOIN clientes c ON c.id = ch.cliente_id;\n```',
    professionalApplications:
      'Projeto e criação de bases de dados para sistemas acadêmicos, comerciais, controle de chamados e aplicações web.',
    practicalExercises: [
      'Exercício 1: Modele um DER para uma biblioteca escolar com tabelas `livros`, `alunos` e `emprestimos`.',
      'Exercício 2: Escreva comandos SQL para criar as tabelas acima definindo chaves primárias e estrangeiras.',
    ],
    complementaryResources:
      'Leitura complementar: Elmasri & Navathe (Sistemas de Banco de Dados) e documentação PostgreSQL. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-10': {
    topics: [
      '1.1 Meios guiados e não guiados: cabos UTP Cat5e/Cat6, fibra óptica (monomodo/multimodo) e Wi-Fi',
      '1.2 Cabeamento estruturado (TIA/EIA-568A/568B), patch panels e racks de telecomunicações',
      '1.3 Ativos de rede: switches L2/L3, roteadores, access points e firewalls',
      '1.4 Segurança em redes locais: VLANs, controle de acesso MAC/802.1X, WPA2/WPA3 e backups de configuração',
    ],
    didacticExplanationAndExample:
      'Exemplo prático de segmentação e segurança: em uma escola técnica, separa-se a rede em VLAN 10 (Administração/Secretaria), VLAN 20 (Laboratórios de Informática) e VLAN 30 (Wi-Fi Visitantes com WPA3 e isolamento de clientes). Regras no firewall bloqueiam o acesso da VLAN 30 aos servidores internos da VLAN 10.',
    professionalApplications:
      'Instalação e certificação básica de pontos de rede, organização de racks, configuração segura de roteadores/APs e mitigação de acessos não autorizados.',
    practicalExercises: [
      'Exercício 1: Compare a pinagem dos padrões T568A e T568B e indique quando usar cabo direto.',
      'Exercício 2: Proponha uma segmentação em 3 VLANs para uma empresa de pequeno porte justificando as regras de firewall.',
    ],
    complementaryResources:
      'Leitura complementar: Kurose & Ross (Redes de Computadores e a Internet) e normas ABNT NBR 14565. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-11': {
    topics: [
      '1.1 Comparação entre o Modelo OSI (7 camadas) e a Arquitetura TCP/IP (4/5 camadas)',
      '1.2 Encapsulamento de dados: quadros, pacotes, segmentos e portas lógicas bem conhecidas',
      '1.3 Endereçamento IPv4, máscaras de sub-rede, notação CIDR (/24, /25, /26) e introdução ao IPv6',
      '1.4 Protocolos TCP, UDP, ARP, ICMP e ferramentas de diagnóstico (ping, traceroute, ip addr, ss)',
    ],
    didacticExplanationAndExample:
      'Exemplo prático de sub-rede CIDR: dada a rede `192.168.50.0/26`, a máscara é `255.255.255.192`. O tamanho do bloco é 256 - 192 = 64 endereços por sub-rede. A primeira sub-rede vai de `.0` (rede) até `.63` (broadcast), com 62 IPs válidos para hosts (`.1` a `.62`).',
    professionalApplications:
      'Planejamento de endereçamento IP em redes corporativas, leitura de tráfego e solução sistemática de falhas de conectividade.',
    practicalExercises: [
      'Exercício 1: Divida a rede `10.20.0.0/24` em 4 sub-redes iguais (/26) listando rede, primeiro host, último host e broadcast.',
      'Exercício 2: Associe as portas padrão 22, 53, 80, 443 e 5432 aos respectivos protocolos e aplicações.',
    ],
    complementaryResources:
      'Leitura complementar: RFCs fundamentais do IETF e guias de Wireshark / tcpdump para análise de pacotes. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-12': {
    topics: [
      '1.1 Protocolo DHCP: fluxo DORA (Discover, Offer, Request, Acknowledge) e reservas por MAC',
      '1.2 Sistema DNS: hierarquia de nomes, registros A, AAAA, CNAME, MX e TXT',
      '1.3 Acesso remoto seguro via SSH (chaves assimétricas) e transferência SFTP',
      '1.4 Servidores Web HTTP/HTTPS, compartilhamento SMB/NFS e inspeção de logs de serviços',
    ],
    didacticExplanationAndExample:
      'Exemplo prático de verificação de serviços em Linux:\n```bash\ndig +short campus.ia.br A\nss -tulpn | grep -E ":(22|53|80|443)"\nssh-keygen -t ed25519 -C "tecnico@lab.local"\n```\nO comando `dig` testa a resolução DNS, `ss -tulpn` confirma serviços escutando em portas TCP/UDP e `ssh-keygen` cria chaves seguras substituindo senhas fracas.',
    professionalApplications:
      'Administração de servidores de rede local, manutenção de serviços DHCP/DNS, publicação de aplicações web e monitoramento de disponibilidade.',
    practicalExercises: [
      'Exercício 1: Descreva as 4 etapas DORA da concessão de endereço IP via DHCP.',
      'Exercício 2: Explique a diferença entre os registros DNS tipo A, CNAME e MX em um domínio institucional.',
    ],
    complementaryResources:
      'Leitura complementar: Documentação BIND9, OpenSSH, Nginx e Samba. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-13': {
    topics: [
      '1.1 Integração prática: scripts Python + Banco de Dados Relacional + Infraestrutura de Rede',
      '1.2 Gestão segura de credenciais em variáveis de ambiente (.env) e acesso controlado',
      '1.3 Testes de conectividade, validação de consultas SQL e tratamento de falhas de rede',
      '1.4 Documentação de topologia, esquema de banco e relatório técnico do Módulo II',
    ],
    didacticExplanationAndExample:
      'Exemplo de integração Python + SQL com parametrização segura:\n```python\nimport os, sqlite3\ndb_path = os.environ.get("APP_DB_PATH", "lab_redes.db")\nwith sqlite3.connect(db_path) as conn:\n    cur = conn.cursor()\n    cur.execute("SELECT hostname, ip FROM dispositivos WHERE ativo = ?", (1,))\n    for host, ip in cur.fetchall():\n        print(f"{host} -> {ip}")\n```\nUso de placeholders (`?` ou `$1`) previne SQL Injection.',
    professionalApplications:
      'Construção de ferramentas internas de inventário de rede, monitoramento automatizado de hosts e backends corporativos conectados.',
    practicalExercises: [
      'Exercício 1: Implemente um script Python que leia uma lista de IPs do banco SQLite/PostgreSQL e registre status de verificação.',
      'Exercício 2: Documente a topologia lógica de rede e o modelo relacional utilizado no laboratório.',
    ],
    complementaryResources:
      'Leitura complementar: Documentação oficial `psycopg`/`sqlite3` e OWASP SQL Injection Prevention Cheat Sheet. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-14': {
    topics: [
      '1.1 Conceitos e diferenças entre Help-Desk (N1/atendimento reativo) e Service-Desk (ponto único SPOC)',
      '1.2 Fundamentos ITIL: Gerenciamento de Incidentes, Problemas, Mudanças e Requisições',
      '1.3 Priorização por Impacto x Urgência, definição de SLA/OLA e escalonamento N1/N2/N3',
      '1.4 Base de conhecimento (KB) e indicadores: FCR, MTTR, backlog e CSAT/NPS',
    ],
    didacticExplanationAndExample:
      'Exemplo prático de matriz de priorização e SLA: Queda do servidor de autenticação afetando 200 alunos = Impacto Alto + Urgência Alta -> Prioridade Crítica (P1), SLA de resposta 15 min e resolução em 2h, com escalonamento imediato para N2/Infraestrutura e registro posterior de Problema para investigar a causa-raiz.',
    professionalApplications:
      'Operação e coordenação de centrais de suporte, implantação de ferramentas de chamados (GLPI/OTRS/Jira Service Management) e melhoria contínua.',
    practicalExercises: [
      'Exercício 1: Classifique 5 cenários reais entre Incidente, Requisição de Serviço e Problema.',
      'Exercício 2: Redija um artigo passo a passo para Base de Conhecimento resolvendo erro comum de conexão VPN.',
    ],
    complementaryResources:
      'Leitura complementar: Fundamentos ITIL 4 e documentação GLPI (gestão de ativos e chamados). Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-15': {
    topics: [
      '1.1 Fundamentos práticos de IA Generativa e LLMs no apoio ao suporte e desenvolvimento',
      '1.2 Engenharia de prompts técnicos: contexto, restrições, formato de saída e exemplos',
      '1.3 Estratégia RAG (Retrieval-Augmented Generation) sobre manuais e bases de conhecimento',
      '1.4 Riscos, alucinações, revisão humana obrigatória, segurança de código e conformidade LGPD',
    ],
    didacticExplanationAndExample:
      'Exemplo de prompt estruturado para apoio técnico seguro:\n"Atue como analista de suporte N2. Com base APENAS no log anonimizado abaixo (sem dados pessoais), liste 3 hipóteses ordenadas da mais provável para a menos provável para o erro HTTP 502 no Nginx e indique comandos de verificação seguros no Linux."',
    professionalApplications:
      'Aceleração da triagem de chamados com bases RAG, geração assistida de testes unitários e scripts, revisão de documentação técnica.',
    practicalExercises: [
      'Exercício 1: Elabore um prompt com papel, contexto e formato JSON para classificar categorias de chamados de suporte.',
      'Exercício 2: Audite um trecho de código gerado por IA identificando possíveis falhas de validação ou segurança.',
    ],
    complementaryResources:
      'Leitura complementar: Guia OWASP Top 10 for LLM Applications e boas práticas de anonimização antes de uso de IA. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-16': {
    topics: [
      '1.1 Consultas SQL avançadas: INNER/LEFT JOIN, GROUP BY, HAVING, subqueries e CTEs (WITH)',
      '1.2 Índices B-Tree, análise de planos de execução (EXPLAIN ANALYZE) e tuning básico',
      '1.3 Transações ACID (BEGIN, COMMIT, ROLLBACK), visões (Views) e procedimentos/triggers',
      '1.4 Estratégias de backup/restore (pg_dump/pg_restore) e introdução a bancos NoSQL',
    ],
    didacticExplanationAndExample:
      'Exemplo prático de CTE e agregação SQL:\n```sql\nWITH chamados_por_tec AS (\n  SELECT tecnico_id, COUNT(*) AS total\n  FROM chamados WHERE status = \'resolvido\'\n  GROUP BY tecnico_id\n)\nSELECT t.nome, c.total FROM tecnicos t\nLEFT JOIN chamados_por_tec c ON c.tecnico_id = t.id\nORDER BY COALESCE(c.total, 0) DESC;\n```',
    professionalApplications:
      'Otimização de sistemas corporativos em produção, geração de relatórios gerenciais em SQL, administração de backups e integridade transacional.',
    practicalExercises: [
      'Exercício 1: Escreva uma consulta usando LEFT JOIN e GROUP BY para listar departamentos e quantidade de equipamentos ativos (inclusive zeros).',
      'Exercício 2: Explique quando um índice acelera a leitura e qual é o impacto em operações intensas de escrita.',
    ],
    complementaryResources:
      'Leitura complementar: Documentação oficial PostgreSQL (Indexes, EXPLAIN, Transactions). Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-17': {
    topics: [
      '1.1 Arquitetura Web (HTTP/HTTPS, cliente-servidor, códigos de status 2xx/4xx/5xx)',
      '1.2 HTML5 semântico e acessível (WAI-ARIA, formulários, contrastes)',
      '1.3 CSS3 moderno e responsivo: Flexbox, CSS Grid e Media Queries (mobile-first)',
      '1.4 JavaScript moderno (ES6+), manipulação segura do DOM, Fetch API/JSON e prevenção a XSS/CSRF',
    ],
    didacticExplanationAndExample:
      'Exemplo prático de consumo seguro de API REST com Fetch API:\n```javascript\nasync function carregarAtivos() {\n  const resp = await fetch("/api/v1/ativos");\n  if (!resp.ok) throw new Error("Falha ao consultar API");\n  const itens = await resp.json();\n  const lista = document.getElementById("lista-ativos");\n  itens.forEach((item) => {\n    const li = document.createElement("li");\n    li.textContent = `${item.codigo} - ${item.nome}`; // evita XSS\n    lista.appendChild(li);\n  });\n}\n```',
    professionalApplications:
      'Desenvolvimento de portais web responsivos, painéis administrativos, consumo de APIs REST e criação de interfaces acessíveis.',
    practicalExercises: [
      'Exercício 1: Crie uma página HTML5 semântica com grid de 2 colunas em desktop e 1 coluna em smartphone usando CSS Grid.',
      'Exercício 2: Explique por que `textContent` é mais seguro que `innerHTML` ao renderizar dados fornecidos por usuários.',
    ],
    complementaryResources:
      'Leitura complementar: MDN Web Docs (HTML, CSS, JavaScript, HTTP) e WCAG 2.1 (Acessibilidade Web). Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-18': {
    topics: [
      '1.1 Fundamentos de qualidade de software (ISO/IEC 25010): funcionalidade, confiabilidade, usabilidade e segurança',
      '1.2 Pirâmide de testes: unitários, integração e ponta a ponta (E2E)',
      '1.3 Técnicas de caixa-preta (particionamento de equivalência, valor-limite) e caixa-branca (cobertura)',
      '1.4 Automação de testes com Python/pytest e ciclo de relato de defeitos (bug reports)',
    ],
    didacticExplanationAndExample:
      'Exemplo prático com `pytest`:\n```python\ndef calcular_aprovacao(nota: float) -> bool:\n    if not 0.0 <= nota <= 10.0:\n        raise ValueError("Nota fora da faixa")\n    return nota >= 7.0\n\ndef test_valores_limite():\n    assert calcular_aprovacao(6.9) is False\n    assert calcular_aprovacao(7.0) is True\n    assert calcular_aprovacao(10.0) is True\n```',
    professionalApplications:
      'Garantia de qualidade (QA) em equipes de software, prevenção de regressões em entregas contínuas e validação de requisitos.',
    practicalExercises: [
      'Exercício 1: Derive 6 casos de teste (válidos e inválidos) usando valor-limite para um campo de idade entre 18 e 65 anos.',
      'Exercício 2: Redija um bug report completo contendo ambiente, passos de reprodução, resultado obtido e esperado.',
    ],
    complementaryResources:
      'Leitura complementar: Documentação `pytest` e Syllabus CTFL (ISTQB). Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-19': {
    topics: [
      '1.1 Arquitetura em camadas de IoT: sensoriamento, rede/gateway, nuvem e aplicação',
      '1.2 Microcontroladores (ESP32/Arduino), entradas digitais/analógicas (GPIO/ADC) e atuadores',
      '1.3 Protocolos de comunicação IoT: MQTT (Broker, Publish/Subscribe, QoS) e HTTP/REST',
      '1.4 Segurança em IoT: troca de credenciais padrão, TLS, atualização OTA e segmentação de rede',
    ],
    didacticExplanationAndExample:
      'Exemplo prático de fluxo MQTT: um ESP32 conectado a um sensor de temperatura publica JSON `{"sala":"lab-01","temp":24.8}` a cada 30s no tópico `campus/lab01/telemetria` com autenticação TLS no Broker MQTT. Um serviço consumidor assina `campus/+/telemetria`, grava no banco e dispara alerta se `temp > 30`.',
    professionalApplications:
      'Monitoramento ambiental de salas de servidores (temperatura/umidade), automação predial, agricultura inteligente e telemetria industrial.',
    practicalExercises: [
      'Exercício 1: Desenhe a hierarquia de tópicos MQTT para monitorar temperatura e energia em 3 laboratórios distintos.',
      'Exercício 2: Liste 4 medidas essenciais de segurança ao colocar dispositivos IoT na rede corporativa.',
    ],
    complementaryResources:
      'Leitura complementar: Especificação MQTT v5.0 e documentação oficial Espressif ESP32. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
  'info-disc-20': {
    topics: [
      '1.1 Consolidação arquitetural: Web + API/Python + Banco de Dados + Redes/IoT + IA + QA',
      '1.2 Execução de plano de testes integrados, validação de segurança e acessibilidade',
      '1.3 Estruturação de manual operacional, gestão de incidentes e roteiro de apresentação',
      '1.4 Regras acadêmicas do pré-curso CAMPUS IA (20 componentes × 10h = 200h; matriz oficial 1.200h como referência)',
    ],
    didacticExplanationAndExample:
      'Exemplo de projeto integrador: "Sistema Web de Monitoramento e Chamados de Laboratórios" — frontend HTML/CSS/JS responsivo exibe status de estações e telemetria simulada/MQTT, API Python valida e persiste em PostgreSQL (DDL/CTEs), suíte `pytest` verifica regras de negócio e documentação inclui manual de Service-Desk.',
    professionalApplications:
      'Portfólio técnico completo para ingresso profissional ou continuidade em projetos integradores do curso técnico em Informática.',
    practicalExercises: [
      'Exercício 1: Elabore o diagrama de arquitetura completo de um projeto integrador conectando frontend, backend, banco e testes.',
      'Exercício 2: Monte o checklist final de validação funcional, segurança (LGPD/XSS/SQLi) e acessibilidade antes da entrega.',
    ],
    complementaryResources:
      'Leitura complementar: Revisão integrada das apostilas dos Módulos I, II e III e consulta contextualizada ao Tutor IA. Videoaula expositiva institucional: pendente de gravação pelo estúdio.',
  },
};

/**
 * Gera um PDF 1.4 válido com fonte Helvetica e WinAnsiEncoding sem dependências externas.
 */
function generateValidPDF(title: string, courseHeader: string, pages: Array<{ header: string; text: string }>): Buffer {
  const objects: string[] = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj');

  const kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>\nendobj`);

  const normalizeAscii = (input: string) =>
    input
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\x20-\x7E\n]/g, ' ');

  pages.forEach((page, i) => {
    const pageObjNum = 3 + i * 3;
    const contentObjNum = 4 + i * 3;
    const fontObjNum = 5 + i * 3;

    objects.push(
      `${pageObjNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ${contentObjNum} 0 R /Resources << /Font << /F1 ${fontObjNum} 0 R >> >> >>\nendobj`
    );

    const headerL1 = normalizeAscii(courseHeader);
    const headerL2 = 'MATERIAL DIDATICO INSTITUCIONAL — PRE-CURSO CAMPUS IA (10H POR COMPONENTE)';
    const headerL3 = 'Referencia Curricular Oficial: 1.200h (400h/modulo) | Pre-Curso CAMPUS IA: 200h (20 x 10h)';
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

export function seedAllInformaticaMaterials() {
  const totalPreCourseHours = INFORMATICA_DISCIPLINES.length * 10;
  console.log(
    `💻 Gerando materiais didáticos específicos para ${INFORMATICA_COURSE.shortTitle} (${INFORMATICA_DISCIPLINES.length} componentes x 10h = ${totalPreCourseHours}h)...`
  );

  INFORMATICA_DISCIPLINES.forEach((disc) => {
    const relDir = disc.localMaterialPath.replace(/^\/+/, '');
    const fullDirPath = path.join(publicRoot, relDir);
    if (!fs.existsSync(fullDirPath)) {
      fs.mkdirSync(fullDirPath, { recursive: true });
    }

    const discNum = String(disc.order).padStart(2, '0');
    const detail = COMPONENT_PEDAGOGICAL_DETAILS[disc.id];
    const quiz = INFORMATICA_FIXATION_QUIZZES[disc.id];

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
        header: `Secao 1: Ementa, Topicos e Subtopicos — ${disc.code}: ${disc.title}`,
        text: `${disc.summary}\n\nTopicos estruturados:\n${detail.topics.join('\n')}\n\nCompetencias esperadas:\n- ${disc.competencies.join('\n- ')}`,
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

    const courseBanner = `${INFORMATICA_COURSE.title} (${totalPreCourseHours}H NA CAMPUS IA | MATRIZ OFICIAL 1.200H REF.)`;
    const pdfBuffer = generateValidPDF(`${disc.code}: ${disc.title}`, courseBanner, pages);

    const aulaPdfName = `apostila-aula-${discNum}.pdf`;
    fs.writeFileSync(path.join(fullDirPath, aulaPdfName), pdfBuffer);

    const slidesPages = [
      {
        header: `LAMINA 1 — APRESENTACAO E TOPICOS (${disc.code})`,
        text: `${disc.title}\nModulo: ${disc.moduleTitle} | Carga Horaria Pre-Curso: 10h\n\n${detail.topics.join('\n')}`,
      },
      {
        header: `LAMINA 2 — EXEMPLO PRATICO E APLICACAO`,
        text: `${detail.didacticExplanationAndExample}\n\nMercado e Pratica: ${detail.professionalApplications}`,
      },
      {
        header: `LAMINA 3 — EXERCICIOS E CRITERIOS DE APROVACAO`,
        text: `${detail.practicalExercises.join('\n')}\n\nAvaliacao CAMPUS IA: Teste de Fixacao (nota >= 7,0) e Avaliacao Final de 10 questoes (nota >= 7,0).`,
      },
    ];
    const slidesBuffer = generateValidPDF(`SLIDES ${disc.code}: ${disc.title}`, courseBanner, slidesPages);
    const slidesPdfName = `slides-aula-${discNum}.pdf`;
    fs.writeFileSync(path.join(fullDirPath, slidesPdfName), slidesBuffer);

    let txtContent = `# ${disc.code} — ${disc.title.toUpperCase()}\n`;
    txtContent += `# ${INFORMATICA_COURSE.title} (${totalPreCourseHours} HORAS NA CAMPUS IA)\n`;
    txtContent += `# MÓDULO: ${disc.moduleTitle || `Módulo ${disc.moduleId}`} | CARGA HORÁRIA CAMPUS IA: ${disc.hours} HORAS\n`;
    txtContent += `# REFERÊNCIA CURRICULAR OFICIAL: Matriz de 1.200 horas totais (400h por módulo), preservada apenas como referência curricular.\n\n`;
    pages.forEach((p, idx) => {
      txtContent += `--- Página ${idx + 1}: ${p.header}\n${p.text}\n\n`;
    });

    fs.writeFileSync(path.join(fullDirPath, 'material-estudo.txt'), txtContent, 'utf8');
    fs.writeFileSync(path.join(fullDirPath, `apostila-aula-${discNum}.txt`), txtContent, 'utf8');

    const readmeContent =
      `# ${disc.code} — ${disc.title}\n\n` +
      `${INFORMATICA_COURSE.title}.\n` +
      `Módulo: ${disc.moduleTitle || `Módulo ${disc.moduleId}`} | Carga Horária CAMPUS IA: 10 horas.\n` +
      `Total do Pré-Curso: ${INFORMATICA_DISCIPLINES.length} componentes × 10h = ${totalPreCourseHours} horas (Referência oficial da matriz: 1.200h).\n\n` +
      `### Arquivos disponíveis no diretório:\n` +
      `- \`video-aula-${discNum}.mp4\`: **Conteúdo pendente de gravação pelo estúdio institucional** (sinalizado como \`isAvailable: false\` na plataforma)\n` +
      `- \`${slidesPdfName}\`: Lâminas de apresentação em PDF da aula\n` +
      `- \`${aulaPdfName}\`: Apostila principal completa em PDF com tópicos, exemplos, exercícios e gabarito\n` +
      `- \`apostila-aula-${discNum}.txt\`: Versão textual integral da apostila\n` +
      `- \`material-estudo.txt\`: Texto oficial indexado pelo Tutor IA (RAG)\n`;
    fs.writeFileSync(path.join(fullDirPath, 'README.md'), readmeContent, 'utf8');
  });

  console.log(`🎉 Materiais didáticos de Informática (${INFORMATICA_DISCIPLINES.length} componentes) gerados com sucesso!`);
}

if (process.argv[1] && process.argv[1].includes('seed-informatica-materials')) {
  seedAllInformaticaMaterials();
}
