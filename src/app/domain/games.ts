import { Game } from './game';

/** Every game the teams compete in, in the order of the bar at the top of the page. */
export const GAMES: readonly Game[] = [
  {
    slug: 'league-of-legends',
    title: 'League of Legends',
    icon: { image: 'lol', color: '#5cb1b4' },
    background: 'back-lol',
    character: { image: 'char-lol', width: 400, flipped: true },
    intro:
      'O que é <b>League of Legends</b>? League of Legends é um jogo de estratégia em que duas equipes de cinco poderosos Campeões se enfrentam para destruir a base uma da outra. Escolha entre mais de <b>140 Campeões</b> para realizar jogadas épicas, assegurar abates e destruir torres conforme você luta até a vitória.',
    summary:
      'Duas equipes de cinco jogadores competem para destruir o <b>"Nexus"</b> do time adversário — uma grande estrutura que é protegida pelos campeões oponentes e por fortificações conhecidas como <b>"torres"</b>. O Nexus de cada equipe está localizado em sua base — local onde os jogadores começam uma partida ou reaparecem após a morte.',
    teamTitle: 'Time principal',
    players: [
      { name: 'riifth', icon: 'tank-lol' },
      { name: 'rafafami', icon: 'fighter-lol' },
      { name: 'guifami', icon: 'mage-lol' },
      { name: 'indie', icon: 'marksman-lol' },
      { name: 'positions', icon: 'support-lol' },
    ],
  },
  {
    slug: 'teamfight-tactics',
    title: 'Teamfight Tactics',
    icon: { image: 'tft', color: '#59b7c5' },
    background: 'back-tft',
    character: { image: 'char-tft', width: 400, flipped: true },
    intro:
      'Faça jogadas incríveis conforme compra, posiciona e luta pela vitória em uma batalha estilo "todos contra todos" de oito pessoas. Com centenas de composições possíveis e um meta que não para de evoluir, qualquer estratégia é válida — mas apenas uma sairá vitoriosa.',
    summary:
      'Cada jogador começa com <b>100 pontos de vida</b>, devendo escolher um Campeão na loja. O recrutamento é feito com ouro, recebido com o passar de cada uma das rodadas. Caso seja derrotado, você perderá uma pequena porção de vida, até que ela chegue a zero.',
    teamTitle: 'Principais Jogadores',
    players: [
      { name: 'riifth', icon: 'tft' },
      { name: 'rafafami', icon: 'tft2' },
      { name: 'guifami', icon: 'tft3' },
      { name: 'indie', icon: 'tft4' },
      { name: 'positions', icon: 'tft5' },
    ],
  },
  {
    slug: 'clash-royale',
    title: 'Clash Royale',
    icon: { image: 'clash', color: '#4489ff' },
    background: 'back-clash',
    character: { image: 'char-cr', width: 300, flipped: true },
    intro:
      '<b>Clash Royale</b> consiste em um jogo de estratégia no qual se lutará contra um adversário aleatório. O <b>objetivo</b> é destruir as torres inimigas usando cartas que poderão ser desbloqueadas ao longo do tempo. Algumas delas são trazidas de outro jogo da Supercell: Clash of Clans.',
    summary:
      'Uma partida de Clash Royale dura <b>3 minutos.</b> No minuto final, a produção de elixir é mais rápida e dobra em relação aos minutos iniciais. Em caso de empate, há um tempo extra de <b>morte súbita</b>. No modo regular do jogo, esse tempo extra é de um minuto, mas ele pode ser de três minutos em outros modos de jogo.',
    teamTitle: 'Principais Jogadores',
    players: [
      { name: 'riifth', icon: 'cr' },
      { name: 'rafafami', icon: 'cr1' },
      { name: 'guifami', icon: 'cr2' },
      { name: 'indie', icon: 'cr3' },
      { name: 'positions', icon: 'cr4' },
    ],
  },
  {
    slug: 'rocket-league',
    title: 'Rocket League',
    icon: { image: 'rocket-league', color: '#004ca3' },
    background: 'back-rocket-league',
    character: { image: 'char-rl', width: 500, flipped: false },
    intro:
      'Descrito como "<b>futebol</b>, mas com carros movidos a foguete", Rocket League tem de um a quatro jogadores designados para cada uma das duas equipes, usando veículos movidos a foguete para acertar o gol do adversário e marcar pontos ao longo de uma partida.',
    summary:
      'O <b>Rocket League</b> foi criado para ser jogado com amigos! Você pode jogar online em todas as plataformas. As partidas podem ter até 8 jogadores, e até 4 jogadores podem jogar em uma tela dividida. Todas as plataformas exigem uma conexão de internet para o jogo online.',
    teamTitle: 'Time principal',
    players: [
      { name: 'riifth', icon: 'rl' },
      { name: 'rafafami', icon: 'rl2' },
      { name: 'guifami', icon: 'rl3' },
      { name: 'indie', icon: 'rl4' },
      { name: 'positions', icon: 'rl5' },
    ],
  },
  {
    slug: 'overwatch',
    title: 'Overwatch',
    icon: { image: 'overwatch', color: '#585858' },
    background: 'back-overwatch',
    character: { image: 'char-over', width: 300, flipped: true },
    intro:
      '<b>Overwatch</b> é o novo game de tiro em primeira pessoa e multiplayer online da <b>Blizzard</b>, a mesma produtora de títulos como Diablo, Warcraft e Starcraft. O jogo de PS4, Xbox One e PC reúne jogadores em equipes, que devem competir por <b>objetivos</b> no mapa e, ao mesmo tempo, eliminar os adversários para somar pontos.',
    summary:
      'Qual é o objetivo do Overwatch? A partida começa com o objetivo de <b>capturar</b> ou <b>defender</b> um ponto que, ao ser pego com sucesso, libera uma carga que precisa ser escoltada. Controle: as duas equipes vão lutar por um objetivo. Para capturar um <b>ponto</b>, você tem de escorraçar a equipe oponente durante um certo tempo até atingir os <b>100%</b>.',
    teamTitle: 'Time principal',
    players: [
      { name: 'riifth', icon: 'over-sup' },
      { name: 'rafafami', icon: 'over-damage' },
      { name: 'guifami', icon: 'over-tank' },
      { name: 'indie', icon: 'over-damage' },
      { name: 'positions', icon: 'over-sup' },
    ],
  },
  {
    slug: 'rainbow-six',
    title: 'Rainbow Six',
    icon: { image: 'r6', color: '#191919' },
    background: 'back-r6',
    character: { image: 'char-r6', width: 430, flipped: false },
    intro:
      "<b>Tom Clancy's Rainbow Six Siege</b> é um jogo de tiro na primeira pessoa táctico, em que os jogadores assumem o papel de um dos membros da equipe <b>Rainbow</b>, uma unidade <b>contra-terrorista</b>. Os membros têm diferentes nacionalidades, habilidades e equipamentos.",
    summary:
      'Jogador contra jogador tem como base o jogo tático em equipe de <b>5 contra 5</b> e é distribuído por vários cenários onde as equipes Vermelha e Azul enfrentam-se para desarmar bombas, resgatar <b>reféns</b> ou <b>proteger</b> locais importantes.',
    teamTitle: 'Time principal',
    players: [
      { name: 'riifth', icon: 'r6' },
      { name: 'rafafami', icon: 'r62' },
      { name: 'guifami', icon: 'r63' },
      { name: 'indie', icon: 'r64' },
      { name: 'positions', icon: 'r65' },
    ],
  },
  {
    slug: 'valorant',
    title: 'Valorant',
    icon: { image: 'valorant', color: '#111823' },
    background: 'back-valorant',
    character: { image: 'char-val', width: 250, flipped: false },
    intro:
      '<b>Valorant</b> é um jogo eletrônico multijogador gratuito para jogar de tiro em primeira pessoa desenvolvido e publicado pela <b>Riot Games</b>.',
    summary:
      '<b>Valorant</b> é um FPS tático 5x5 que tem como objetivo plantar ou desarmar a <b>Spike</b>. Os jogadores têm apenas uma vida por rodada e a partida é vencida pela equipe que ganhar <b>13 rodadas</b> (de 25) primeiro.',
    teamTitle: 'Time principal',
    players: [
      { name: 'riifth', icon: 'val' },
      { name: 'rafafami', icon: 'val2' },
      { name: 'guifami', icon: 'val3' },
      { name: 'indie', icon: 'val4' },
      { name: 'positions', icon: 'val5' },
    ],
  },
  {
    slug: 'counter-strike',
    title: 'Counter Strike',
    icon: { image: 'cs', color: '#e78328' },
    background: 'back-counter-strike',
    character: { image: 'char-cs', width: 300, flipped: false },
    intro:
      'O <b>Counter-Strike: Global Offensive (CS:GO)</b> é a continuação do jogo de equipas cheio de ação que foi pioneiro quando foi lançado há 12 anos atrás. O CS: GO apresenta-se com novos <b>mapas</b>, personagens, armas e ainda oferece versões atualizadas de conteúdo do CS clássico (de_dust, etc.).',
    summary:
      'O modo <b>competitivo</b> do CS:GO é dividido em 30 rounds, de dois minutos de duração cada um, em que a primeira equipe a vencer <b>16 rounds</b> ganha a partida. Caso haja um empate, por 15 a 15, será necessária a disputa de uma prorrogação, que possui 6 rounds. Caso ocorra mais um empate, outra prorrogação, e assim por diante, até se ter um <b>vencedor</b>.',
    teamTitle: 'Time principal',
    players: [
      { name: 'riifth', icon: 'csgo' },
      { name: 'rafafami', icon: 'csgo2' },
      { name: 'guifami', icon: 'csgo3' },
      { name: 'indie', icon: 'csgo4' },
      { name: 'positions', icon: 'csgo5' },
    ],
  },
  {
    slug: 'eracing',
    title: 'ERacing',
    icon: { image: 'eracing', color: '#f9bc02' },
    background: 'back-eracing',
    character: { image: 'char-erac', width: 300, flipped: false },
    intro:
      'O <b>Eracing</b> é o melhor jogo de corrida para celular que você está procurando. Você dirige seu carro na visão do cockpit através do tráfego interminável e do <b>ambiente realista</b>. Incline seu dispositivo para arrastar seu carro para onde quiser, ultrapasse o trânsito, ganhe moedas e compre <b>carros</b> novos.',
    summary:
      'É um jogo de <b>corrida</b> em estilo arcade, da Playground Games e publicado pela Xbox Game Studios. Ambientado no México, o jogador poderá escolher em qual ordem participar das corridas e explorar um vasto mapa, cheio de <b>atividades</b>, como: desafios de perícia, descobrir carros escondidos e etc.',
    teamTitle: 'Principais Jogadores',
    players: [
      { name: 'riifth', icon: 'er' },
      { name: 'rafafami', icon: 'er2' },
      { name: 'guifami', icon: 'er3' },
      { name: 'indie', icon: 'er4' },
      { name: 'positions', icon: 'er5' },
    ],
  },
  {
    slug: 'fifa',
    title: 'Fifa 22',
    icon: { image: 'fifa', color: '#e6fb56' },
    background: 'back-fifa',
    character: { image: 'char-fifa', width: 300, flipped: false },
    intro:
      'A lendária série <b>FIFA</b> é produzida há mais de 20 anos pela <b>EA SPORTS</b> e agora é a maior franquia de videogames do planeta. FIFA dá vida ao maior jogo do mundo, para que você possa jogar com os maiores jogadores, clubes e ligas do futebol mundial, tudo com realismo e <b>detalhes incríveis</b>.',
    summary:
      'Monte o seu time dos sonhos no <b>FIFA Ultimate Team</b>, lidere o seu clube favorito para a vitória no Modo Carreira, leve o esporte de volta para as ruas com o <b>EA SPORTS VOLTA FOOTBALL</b> para se vangloriar no modo Jogo Rápido, a série FIFA possibilita disputar o maior jogo do mundo do seu jeito.',
    teamTitle: 'Principais Jogadores',
    players: [
      { name: 'riifth', icon: 'fifa-bola' },
      { name: 'rafafami', icon: 'fifa-bola2' },
      { name: 'guifami', icon: 'fifa-bola3' },
      { name: 'indie', icon: 'fifa-bola4' },
      { name: 'positions', icon: 'fifa-bola5' },
    ],
  },
];
