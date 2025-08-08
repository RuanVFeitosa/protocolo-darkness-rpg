export const ARQUETIPOS = [
  {
    id: 1,
    nome: 'O SOBREVIVENTE',
    corTema: '#8B4513',
    imagemBg: 'https://i.pinimg.com/736x/47/f6/16/47f61630dc10a7e7d89cf6f7dbefe0f2.jpg',
    descricao: 'Você é um lobo que aprendeu a morder antes de latir. Não pede permissão, não espera compaixão. Cada cicatriz em sua pele é uma história que outros jamais entenderiam.',
    vantagens: [
      '+2 em testes de resistência física',
      'Pode improvisar armas com materiais simples'
    ],
    desvantagem: 'Dificuldade em confiar nos outros (-2 em testes sociais)',
    habilidade: 'Instinto Primário: Re-rola uma falha em esquiva ou resistência uma vez por sessão'
  },
  {
    id: 2,
    nome: 'O ESTRATEGISTA',
    corTema: '#4682B4',
    imagemBg: 'https://i.pinimg.com/736x/67/c4/50/67c450b403c2323b1bd8cbab4330ae04.jpg',
    descricao: 'Para você, a vitória é apenas uma equação a ser resolvida. Cada movimento é calculado, cada escolha pesa no tabuleiro invisível que só você parece enxergar.',
    vantagens: [
      '+2 em testes de planejamento',
      'Pode identificar a fraqueza de inimigos com um teste de percepção'
    ],
    desvantagem: 'Lento para agir em situações improvisadas (-1 em reações rápidas)',
    habilidade: 'Plano Mestre: Uma vez por sessão, antecipa o próximo movimento inimigo'
  },
  {
    id: 3,
    nome: 'O MERCENÁRIO',
    corTema: '#B8860B',
    imagemBg: 'https://img.cocdn.co/_image/optimize/https://cdn.crushon.ai/images/2af8554b-54e8-4304-a3ad-2acb2e2c18ad/ce8d3b48-fe84-4a04-8cd8-be7f5e744f80?q=75&w=640',
    descricao: 'Dinheiro é seu Deus. Contratos, seu Evangelho. Você não jura lealdade a reis, causas ou bandeiras — apenas ao peso de uma moeda em sua mão.',
    vantagens: [
      '+2 em testes de armas de fogo',
      'Pode usar qualquer arma básica sem penalidade'
    ],
    desvantagem: 'Rápido demais para abandonar aliados em desvantagem',
    habilidade: 'Contrato de Sangue: Uma vez por sessão, recebe +2 em dano contra um alvo escolhido'
  },
  {
    id: 4,
    nome: 'O HACKER',
    corTema: '#32CD32',
    imagemBg: 'url(https://example.com/hacker-bg.jpg)',
    descricao: 'Se existe um sistema, existe uma falha. E você é a falha. Você é o fantasma nos cabos, o sussurro nas linhas de código, o erro que ninguém previu.',
    vantagens: [
      '+2 em testes de tecnologia',
      'Pode invadir sistemas básicos sem testes demorados'
    ],
    desvantagem: 'Vulnerável em combate físico (-2 em resistência)',
    habilidade: 'Mestre da Invasão: Uma vez por missão, invade qualquer sistema fechado sem teste'
  },
  {
    id: 5,
    nome: 'O FANTASMA',
    corTema: '#778899',
    imagemBg: 'url(https://example.com/fantasma-bg.jpg)',
    descricao: 'Você é a brisa que apaga a vela, o ranger suave que ninguém nota até ser tarde demais. Move-se como uma sombra, respira como o silêncio, age como o medo encarnado.',
    vantagens: [
      '+2 em furtividade',
      'Movimenta-se sem penalidade em ambientes fechados'
    ],
    desvantagem: 'Dificuldade de se comunicar com grupos (-1 em coordenação)',
    habilidade: 'Sombra Viva: Uma vez por combate, torna-se impossível de detectar por dois turnos'
  },
  {
    id: 6,
    nome: 'O JORNALISTA',
    corTema: '#8B0000',
    imagemBg: 'url(https://example.com/jornalista-bg.jpg)',
    descricao: 'A verdade pode ser feia, mas é a sua arma mais letal. Onde outros veem boatos, você enxerga padrões; onde escondem mentiras, você cava até sangrar os fatos.',
    vantagens: [
      '+2 em coleta de informações',
      'Pode fazer perguntas sem levantar suspeitas'
    ],
    desvantagem: 'Obstinado: sofre penalidade em resistir a impulsos de investigar riscos',
    habilidade: 'Furo Exclusivo: Uma vez por sessão, descobre um segredo vital automaticamente'
  },
  {
    id: 7,
    nome: 'O INVESTIGADOR',
    corTema: '#483D8B',
    imagemBg: 'url(https://example.com/investigador-bg.jpg)',
    descricao: 'Detalhes não mentem. Pessoas, sim. Enquanto palavras se enredam em disfarces e desculpas, seus olhos buscam o que é esquecido, o que é deixado para trás.',
    vantagens: [
      '+2 em testes de dedução',
      '+2 ao procurar pistas físicas'
    ],
    desvantagem: 'A mente cansada: sofre penalidade em testes físicos após longas investigações',
    habilidade: 'Olhar Clínico: Uma vez por cena, pode revelar uma pista escondida sem teste'
  },
  {
    id: 8,
    nome: 'O MÉDICO',
    corTema: '#FF0000',
    imagemBg: 'url(https://example.com/medico-bg.jpg)',
    descricao: 'Salvar vidas. Esse é o verdadeiro poder. Enquanto outros buscam glória, riqueza ou controle, você luta contra a morte a cada segundo.',
    vantagens: [
      '+2 em primeiros socorros',
      'Cura ferimentos leves sem materiais'
    ],
    desvantagem: 'Prioriza a vida alheia, mesmo em risco próprio',
    habilidade: 'Toque Vital: Uma vez por combate, pode estabilizar instantaneamente um aliado caído'
  },
  {
    id: 9,
    nome: 'O LUTADOR',
    corTema: '#D2691E',
    imagemBg: 'url(https://example.com/lutador-bg.jpg)',
    descricao: 'Falar é prata. Derrubar é ouro. Enquanto outros se perdem em discursos, você responde com os punhos. Cada golpe seu carrega a fúria de quem aprendeu que, no fim, é a força que decide quem fica de pé.',
    vantagens: [
      '+2 em combate corpo a corpo',
      'Pode desarmar inimigos com facilidade'
    ],
    desvantagem: 'Pouca paciência para discussões e negociações',
    habilidade: 'Fúria Interior: Uma vez por combate, dobra o dano do próximo golpe corpo a corpo'
  },
  {
    id: 10,
    nome: 'O VISIONÁRIO',
    corTema: '#9370DB',
    imagemBg: 'url(https://example.com/visionario-bg.jpg)',
    descricao: 'Onde outros veem limites, você vê possibilidades. Sua mente está sempre um passo à frente, imaginando soluções que outros considerariam impossíveis.',
    vantagens: [
      '+2 em testes de criatividade ou invenção',
      'Pode improvisar soluções inusitadas rapidamente'
    ],
    desvantagem: 'Idealista demais — sofre -2 em resistir a mentiras convincentes',
    habilidade: 'Ideia Brilhante: Uma vez por missão, cria uma solução que ignora limitações normais da cena'
  },
  // Adicione os demais arquétipos seguindo o mesmo padrão
  {
    id: 11,
    nome: 'O MANIPULADOR',
    corTema: '#9932CC',
    imagemBg: 'url(https://example.com/manipulador-bg.jpg)',
    descricao: 'Se você controla o medo, controla tudo. Suas palavras são armas afiadas, suas promessas são armadilhas douradas.',
    vantagens: [
      '+2 em testes de manipulação',
      'Pode implantar dúvidas em um inimigo'
    ],
    desvantagem: 'Tende a subestimar rivais (-1 contra inimigos resilientes)',
    habilidade: 'Mente Envenenada: Uma vez por missão, faz um inimigo hesitar ou trair um aliado'
  },
  {
    id: 12,
    nome: 'O CIENTISTA',
    corTema: '#008B8B',
    imagemBg: 'url(https://example.com/cientista-bg.jpg)',
    descricao: 'Cada descoberta é mais uma vela acesa contra a escuridão. Você busca respostas onde outros nem pensam em perguntar.',
    vantagens: [
      '+2 em testes de análise química, biológica ou física',
      'Cria equipamentos improvisados com materiais laboratoriais'
    ],
    desvantagem: 'Lento para reagir sob pressão (-1 em iniciativa)',
    habilidade: 'Eureka!: Uma vez por missão, descobre a fraqueza de qualquer fenômeno ou inimigo'
  },
  {
    id: 13,
    nome: 'O MOTORISTA',
    corTema: '#1E90FF',
    imagemBg: 'url(https://example.com/motorista-bg.jpg)',
    descricao: 'Velocidade é liberdade. E você nasceu para correr. O asfalto é sua segunda pele, o motor seu coração batendo.',
    vantagens: [
      '+2 em pilotagem de veículos leves',
      'Fugir de perseguições é mais fácil para você'
    ],
    desvantagem: 'Impulsivo — tende a entrar em brigas sem pensar',
    habilidade: 'Fuga Audaciosa: Uma vez por sessão, pode escapar de qualquer perseguição sem teste'
  },
  {
    id: 14,
    nome: 'O VIGARISTA',
    corTema: '#FF8C00',
    imagemBg: 'url(https://example.com/vigarista-bg.jpg)',
    descricao: 'O mundo é um tabuleiro. Você é quem move as peças sem ninguém perceber. Sua melhor arma é fazer os outros acreditarem no que você quer.',
    vantagens: [
      '+2 em enganação',
      'Pode criar disfarces simples com facilidade'
    ],
    desvantagem: 'História manchada: antigos contatos podem gerar problemas',
    habilidade: 'Identidade Flexível: Uma vez por sessão, assume uma nova identidade para enganar qualquer grupo'
  },
  {
    id: 15,
    nome: 'O EMPRESÁRIO',
    corTema: '#4169E1',
    imagemBg: 'url(https://example.com/empresario-bg.jpg)',
    descricao: 'O mundo é feito de transações. E você sempre negocia com vantagem. Cada interação é uma oportunidade, cada pessoa um potencial ativo.',
    vantagens: [
      '+2 em negociação e barganha',
      'Recruta aliados temporários com mais facilidade'
    ],
    desvantagem: 'Materialista — difícil para você agir sem ganhos pessoais',
    habilidade: 'Aquisição Imediata: Uma vez por missão, obtém qualquer recurso não-combatente de forma rápida'
  },
  {
    id: 16,
    nome: 'O SOLDADO',
    corTema: '#556B2F',
    imagemBg: 'url(https://example.com/soldado-bg.jpg)',
    descricao: 'Disciplina. Foco. Missão cumprida. Você é a máquina bem lubrificada que não para até o objetivo ser alcançado.',
    vantagens: [
      '+2 em táticas militares e armamento pesado',
      'Resistência aumentada sob fogo, +2 em resistência balística'
    ],
    desvantagem: 'Hierárquico — sofre penalidades sem liderança clara',
    habilidade: 'Formação de Ferro: Uma vez por combate, reduz pela metade o dano recebido por dois turnos'
  },
  {
    id: 17,
    nome: 'O PADRE CAÍDO',
    corTema: '#8FBC8F',
    imagemBg: 'url(https://example.com/padre-caido-bg.jpg)',
    descricao: 'Uma vez servo da luz. Hoje, servo da própria consciência. Sua fé agora é em algo mais profundo que dogmas.',
    vantagens: [
      '+2 em testes de empatia',
      'Pode acalmar multidões'
    ],
    desvantagem: 'Carrega culpa insuportável — -2 em testes contra manipulação emocional',
    habilidade: 'Redenção Ardente: Uma vez por combate, concede bônus moral a todos os aliados próximos'
  },
  {
    id: 18,
    nome: 'O CAÇADOR URBANO',
    corTema: '#2F4F4F',
    imagemBg: 'url(https://example.com/cacador-urbano-bg.jpg)',
    descricao: 'Concreto, aço e fumaça. Seu território. Você conhece cada beco, cada rota de fuga, cada sombra útil.',
    vantagens: [
      '+2 em rastreamento em cidades',
      'Sempre encontra rotas alternativas'
    ],
    desvantagem: 'Dificuldade em ambientes naturais (-2 em floresta, mato, etc)',
    habilidade: 'Instinto de Predador: Uma vez por missão, embosca um inimigo, atacando antes dele perceber'
  },
  {
    id: 19,
    nome: 'O DETETIVE CAÍDO',
    corTema: '#696969',
    imagemBg: 'url(https://example.com/detetive-caido-bg.jpg)',
    descricao: 'A verdade te corroeu por dentro... mas ainda te move. Você viu demais, sabe demais, e isso custou caro.',
    vantagens: [
      '+2 em testes de interrogatório',
      'Sabe onde procurar provas ocultas'
    ],
    desvantagem: 'Alcoolismo ou vício latente — testes de força de vontade são mais difíceis',
    habilidade: 'Instinto de Justiça: Uma vez por missão, encontra a ligação entre pistas aparentemente desconexas'
  },
  {
    id: 20,
    nome: 'O ARTISTA',
    corTema: '#CD5C5C',
    imagemBg: 'url(https://example.com/artista-bg.jpg)',
    descricao: 'Arte não salva o mundo. Mas pode salvá-lo de si mesmo. Sua expressão é sua arma, sua cura e sua prisão.',
    vantagens: [
      '+2 em expressão artística (pintura, música, teatro, etc.)',
      'Cria distrações emocionais profundas'
    ],
    desvantagem: 'Sensível a críticas ou traumas emocionais',
    habilidade: 'Catarse: Uma vez por missão, pode inspirar aliados ou desmoralizar inimigos através da arte'
  },
  {
    id: 21,
    nome: 'O MERCADOR DE ARMAS',
    corTema: '#B22222',
    imagemBg: 'url(https://example.com/mercador-armas-bg.jpg)',
    descricao: 'Em guerra ou paz, sempre haverá quem compre o que você vende. Você conhece o valor da violência e como monetizá-la.',
    vantagens: [
      '+2 em conhecimento de armas e munições',
      'Acesso facilitado a armamentos ilegais'
    ],
    desvantagem: 'Alvo de grupos que querem eliminar fornecedores',
    habilidade: 'Arsenal Sob Medida: Uma vez por missão, equipa a equipe com uma arma extra de alto impacto'
  },
  {
    id: 22,
    nome: 'O ORADOR',
    corTema: '#DA70D6',
    imagemBg: 'url(https://example.com/orador-bg.jpg)',
    descricao: 'Palavras são suas armas, discursos seus campos de batalha. Você convence, inspira ou destrói com meras palavras.',
    vantagens: [
      '+2 em testes de persuasão e discurso público',
      'Intuição social: detecta emoções ocultas em uma pessoa uma vez por cena'
    ],
    desvantagem: 'Fala compulsiva — sofre -2 em testes que exigem silêncio ou discrição',
    habilidade: 'Palavra Final: Uma vez por missão, convence uma pessoa hesitante a ajudá-lo, mesmo contra a lógica'
  },
  {
    id: 23,
    nome: 'O CHARLATÃO',
    corTema: '#FFD700',
    imagemBg: 'url(https://example.com/charlatao-bg.jpg)',
    descricao: 'A verdade é flexível, os fatos são maleáveis. Você faz as pessoas acreditarem no que você quer que elas acreditem.',
    vantagens: [
      '+2 em testes de enganação',
      'Criatividade sob pressão: pode improvisar desculpas críveis rapidamente'
    ],
    desvantagem: 'Mentiras frágeis — -2 em testes prolongados de manutenção de falsidades',
    habilidade: 'Realidade Distorcida: Uma vez por sessão, faz um pequeno grupo acreditar em uma mentira absurda por alguns minutos'
  },
  {
    id: 24,
    nome: 'A FÊNIX',
    corTema: '#FF4500',
    imagemBg: 'url(https://example.com/fenix-bg.jpg)',
    descricao: 'Das cinzas, você sempre renasce. Cada queda é uma lição, cada derrota um degrau para a próxima vitória.',
    vantagens: [
      '+2 em testes de resistência física',
      'Recuperação acelerada: regenera ferimentos leves entre cenas'
    ],
    desvantagem: 'Ilusão de invencibilidade — -2 em testes de prudência',
    habilidade: 'Renascimento: Uma vez por missão, recupera metade da vida ou energia antes de ser derrubado'
  },
  {
    id: 25,
    nome: 'O CONFESSOR',
    corTema: '#9370DB',
    imagemBg: 'url(https://example.com/confessor-bg.jpg)',
    descricao: 'Você extrai verdades como um dentista extrai dentes. Nenhum segredo está seguro quando você decide revelá-lo.',
    vantagens: [
      '+2 em testes de empatia',
      'Detecta mentiras automaticamente em uma pergunta por cena'
    ],
    desvantagem: 'Peso da culpa — sofre -2 em testes de resistência emocional',
    habilidade: 'Espelho da Alma: Uma vez por missão, força um personagem a revelar algo que tentava esconder'
  },
  {
    id: 26,
    nome: 'O ARQUITETO',
    corTema: '#4682B4',
    imagemBg: 'url(https://example.com/arquiteto-bg.jpg)',
    descricao: 'Você não constrói edifícios, constrói realidades. Seus planos são meticulosos, suas armadilhas perfeitas.',
    vantagens: [
      '+2 em planejamento e criação de armadilhas',
      'Pode improvisar dispositivos simples com ferramentas mínimas'
    ],
    desvantagem: 'Rigidez mental — -2 em improvisações fora do planejado',
    habilidade: 'Projeto Perfeito: Uma vez por missão, cria uma solução improvisada que supera qualquer expectativa'
  },
  {
    id: 27,
    nome: 'O PÁRIA',
    corTema: '#808080',
    imagemBg: 'url(https://example.com/paria-bg.jpg)',
    descricao: 'Você vive nas margens porque o centro nunca te aceitou. Mas nas margens, você encontrou liberdade e poder.',
    vantagens: [
      '+2 em testes de sobrevivência urbana',
      'Conhecimento do submundo: encontra aliados ou recursos obscuros facilmente'
    ],
    desvantagem: 'Desconfiança crônica — -2 em formação de alianças rápidas',
    habilidade: 'Caminho das Sombras: Uma vez por sessão, move-se totalmente despercebido em locais caóticos'
  },
  {
    id: 28,
    nome: 'A MÁQUINA',
    corTema: '#A9A9A9',
    imagemBg: 'url(https://example.com/maquina-bg.jpg)',
    descricao: 'Eficiência acima de tudo. Você é a lógica personificada, a razão em um mundo de caos emocional.',
    vantagens: [
      '+2 em testes de força física',
      'Resiste a efeitos emocionais automaticamente uma vez por combate'
    ],
    desvantagem: 'Frieza emocional — sofre -2 em empatia e diplomacia',
    habilidade: 'Resistência Implacável: Uma vez por combate, ignora todos os efeitos negativos por dois turnos'
  },
  {
    id: 29,
    nome: 'O HEREGE',
    corTema: '#8B008B',
    imagemBg: 'url(https://example.com/herege-bg.jpg)',
    descricao: 'Você questiona o que outros aceitam como verdade. Sua mente é sua própria autoridade, não importa o custo.',
    vantagens: [
      '+2 em testes de resistência mental contra manipulação',
      'Pensamento crítico: interpreta armadilhas ideológicas rapidamente'
    ],
    desvantagem: 'Provocador nato — -2 em interações com grupos religiosos/tradicionais',
    habilidade: 'Negação do Inevitável: Uma vez por missão, anula um controle mental ou imposição espiritual'
  },
  {
    id: 30,
    nome: 'O CÚMPLICE',
    corTema: '#6B8E23',
    imagemBg: 'url(https://example.com/cumplice-bg.jpg)',
    descricao: 'Você não precisa ser o herói. Ser a pessoa certa nos bastidores é mais eficiente e menos arriscado.',
    vantagens: [
      '+2 ao auxiliar aliados diretamente',
      'Antecipação: pode prever a próxima ação de um aliado e agir junto'
    ],
    desvantagem: 'Sombra dos outros — sofre -2 quando atua sozinho',
    habilidade: 'Força Invisível: Uma vez por combate, concede um bônus massivo a outro personagem (+4 no teste de ação conjunta)'
  },
  {
    id: 31,
    nome: 'O FLAGELADO',
    corTema: '#800000',
    imagemBg: 'url(https://example.com/flagelado-bg.jpg)',
    descricao: 'A dor não é seu inimigo, é seu combustível. Você aprendeu a transformar sofrimento em força.',
    vantagens: [
      '+2 em testes de resistência à dor',
      'Inspirar aliados: quem o vê resistir ganha +1 em sua próxima ação'
    ],
    desvantagem: 'Busca inconsciente por sofrimento — maior propensão a situações perigosas',
    habilidade: 'Sacrifício Sangrento: Uma vez por combate, ferindo-se intencionalmente, ganha +4 em sua próxima ação'
  },
  {
    id: 32,
    nome: 'O ASSASSINO',
    corTema: '#000000',
    imagemBg: 'url(https://example.com/assassino-bg.jpg)',
    descricao: 'Você não é um matador comum. Você é a última coisa que seu alvo nunca vê. Silêncio é sua religião, precisão seu ritual.',
    vantagens: [
      '+2 em ataques furtivos',
      'Reflexos rápidos: age primeiro em combates pequenos'
    ],
    desvantagem: 'Perfeccionismo fatal — sofre -2 quando falha em uma ação importante',
    habilidade: 'Golpe Perfeito: Uma vez por combate, realiza um ataque inevitável (não pode ser evitado)'
  },
  {
    id: 33,
    nome: 'O MÁRTIR',
    corTema: '#DC143C',
    imagemBg: 'url(https://example.com/martir-bg.jpg)',
    descricao: 'Algumas causas valem mais que uma vida. Se a sua for o preço a pagar, você pagará sem hesitar.',
    vantagens: [
      '+2 em testes de moral ou resistência a desespero',
      'Inspira aliados próximos em crises (bônus +1)'
    ],
    desvantagem: 'Autossacrifício crônico — sofre -2 ao tentar priorizar a si mesmo',
    habilidade: 'Último Suspiro: Uma vez por missão, realiza uma ação heroica impossível antes de ser derrubado'
  },
  {
    id: 34,
    nome: 'A TEMPESTADE',
    corTema: '#1E90FF',
    imagemBg: 'url(https://example.com/tempestade-bg.jpg)',
    descricao: 'Força bruta? Não. Você é força pura, incontrolável, imparável. Quando você age, o mundo treme.',
    vantagens: [
      '+2 em ataques de força bruta',
      'Energia incansável: ignora penalidades por fadiga uma vez por combate'
    ],
    desvantagem: 'Pouca finesse — sofre -2 em tarefas que exigem precisão',
    habilidade: 'Impacto Devastador: Uma vez por combate, derruba múltiplos inimigos ou destrói um obstáculo grande em um ataque'
  },
  {
    id: 35,
    nome: 'O OBSERVADOR',
    corTema: '#20B2AA',
    imagemBg: 'url(https://example.com/observador-bg.jpg)',
    descricao: 'Você vê o que outros não veem. Os detalhes que escapam, os padrões ocultos, as verdades não ditas.',
    vantagens: [
      '+2 em percepção e busca por detalhes ocultos',
      'Identifica padrões rapidamente'
    ],
    desvantagem: 'Obcecado por detalhes — -2 em testes de ação rápida',
    habilidade: 'Visão de Águia: Uma vez por missão, revela todos os segredos de uma cena'
  },
  {
    id: 36,
    nome: 'O PEREGRINO',
    corTema: '#DAA520',
    imagemBg: 'url(https://example.com/peregrino-bg.jpg)',
    descricao: 'Nenhum lugar é seu lar, mas todos os lugares podem ser. Você é cidadão do mundo, em constante movimento.',
    vantagens: [
      '+2 em testes de navegação e sobrevivência em terrenos variados',
      'Sem sempre encontra caminhos alternativos'
    ],
    desvantagem: 'Sem raízes — -2 em interações que exigem lealdade',
    habilidade: 'Trilha Secreta: Uma vez por missão, descobre uma rota segura ou escondida que outros ignorariam'
  },
  {
    id: 37,
    nome: 'O TÁTICO',
    corTema: '#708090',
    imagemBg: 'url(https://example.com/tatico-bg.jpg)',
    descricao: 'Para você, o combate é um jogo de xadrez tridimensional. Você está sempre três movimentos à frente.',
    vantagens: [
      '+2 em estratégia e previsão de eventos',
      'Antecipação: reduz a eficácia de armadilhas uma vez por missão'
    ],
    desvantagem: 'Dificuldade com improviso — -2 em ações espontâneas',
    habilidade: 'Xeque-Mate: Uma vez por missão, prevê e neutraliza a grande jogada do inimigo'
  },
  {
    id: 38,
    nome: 'O FILÓSOFO',
    corTema: '#BC8F8F',
    imagemBg: 'url(https://example.com/filosofo-bg.jpg)',
    descricao: 'Você não busca respostas fáceis. Você questiona as perguntas. Sua mente é um labirinto de possibilidades.',
    vantagens: [
      '+2 em raciocínio lógico e filosófico',
      'Torna decisões em grupo mais ponderadas'
    ],
    desvantagem: 'Hesitação — -2 em ações de impulso',
    habilidade: 'Reflexão Causal: Uma vez por missão, prevê consequências futuras de uma escolha feita agora'
  },
  {
    id: 39,
    nome: 'O DUELISTA',
    corTema: '#C0C0C0',
    imagemBg: 'url(https://example.com/duelista-bg.jpg)',
    descricao: 'Honra não está em vencer, mas em como se vence. Seu código é tão afiado quanto sua lâmina.',
    vantagens: [
      '+2 em combate um-contra-um',
      'Leitura corporal: antecipa ataques de um único inimigo'
    ],
    desvantagem: 'Orgulho ferido — -2 em se retirar de um combate',
    habilidade: 'Desafio Mortal: Uma vez por combate, foca em um oponente e aumenta drasticamente suas chances (+4) contra ele'
  }
];
