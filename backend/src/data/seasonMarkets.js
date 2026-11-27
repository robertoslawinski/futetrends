const deadlineBeforeKickoff = (iso) => new Date(Date.parse(iso) - 60 * 60 * 1000).toISOString();

// Agenda conferida em fontes oficiais da CBF e da CONMEBOL em 27/11/2026.
// Janela: 27/11 a 03/12. Horários de início em Brasília (UTC-3).
// Final da Libertadores: data/local na CONMEBOL, confronto na CBF e horário no Palmeiras.
const brasileiraoSource = "CBF — https://www.cbf.com.br/futebol-brasileiro/noticias/campeonato-brasileiro-serie-a/a/cbf-publica-tabela-detalhada-das-duas-rodadas-finais-do-brasileirao ; https://stcbfsiteprdimgbrs.blob.core.windows.net/img-site/cdn/Tabela_Detalhada_Brasileiro_Serie_A_2026_37_e_38_rodada_ca107fa561.pdf";
const libertadoresSource = "CONMEBOL — https://gol.conmebol.com/libertadores/es/ticketing/montevideo2026 ; CBF — https://www.cbf.com.br/futebol-brasileiro/jogos/conmebol-libertadores/profissional/2026/palmeiras-x-estudiantes-de-lp/835464 ; Palmeiras (horário) — https://www.palmeiras.com.br/campeonato/copa-libertadores-da-america-2026/";
const reschedulingCriteria = "Em caso de adiamento, aguardar a partida. Cancelamento definitivo sem resultado oficial resolve NÃO.";

export const seasonMarkets = [
  {
    title: "O Fluminense vence o Cruzeiro em 27/11?",
    description: "Fluminense x Cruzeiro, em 27/11 às 20h00 de Brasília, no estádio Maracanã, pela 37ª rodada do Brasileirão.",
    category: "Brasileirão 2026",
    deadline: deadlineBeforeKickoff("2026-11-27T20:00:00-03:00"),
    resolutionSource: brasileiraoSource,
    resolutionCriteria: `Resolver SIM se o Fluminense vencer o Cruzeiro nos 90 minutos e acréscimos, conforme o resultado oficial da CBF. Empate ou derrota resolve NÃO. Excluir eventual prorrogação e desempate por pênaltis. ${reschedulingCriteria}`,
    pointsValue: 130
  },
  {
    title: "O Palmeiras conquista a Libertadores em 28/11?",
    description: "Palmeiras x Estudiantes, em 28/11 às 17h00 de Brasília, no estádio Centenário, em Montevidéu, pela final da Libertadores.",
    category: "Libertadores 2026",
    deadline: deadlineBeforeKickoff("2026-11-28T17:00:00-03:00"),
    resolutionSource: libertadoresSource,
    resolutionCriteria: `Resolver SIM se o Palmeiras for declarado campeão da Libertadores 2026 pela CONMEBOL na final contra o Estudiantes, incluindo eventual prorrogação e desempate por pênaltis. Se o Estudiantes for campeão, resolver NÃO. ${reschedulingCriteria}`,
    pointsValue: 150
  },
  {
    title: "O Botafogo vence o Bahia em 28/11?",
    description: "Botafogo x Bahia, em 28/11 às 21h00 de Brasília, no estádio Nilton Santos, pela 37ª rodada do Brasileirão.",
    category: "Brasileirão 2026",
    deadline: deadlineBeforeKickoff("2026-11-28T21:00:00-03:00"),
    resolutionSource: brasileiraoSource,
    resolutionCriteria: `Resolver SIM se o Botafogo vencer o Bahia nos 90 minutos e acréscimos, conforme o resultado oficial da CBF. Empate ou derrota resolve NÃO. Excluir eventual prorrogação e desempate por pênaltis. ${reschedulingCriteria}`,
    pointsValue: 130
  },
  {
    title: "O Flamengo vence o Coritiba em 29/11?",
    description: "Coritiba x Flamengo, em 29/11 às 16h00 de Brasília, no estádio Couto Pereira, pela 37ª rodada do Brasileirão.",
    category: "Brasileirão 2026",
    deadline: deadlineBeforeKickoff("2026-11-29T16:00:00-03:00"),
    resolutionSource: brasileiraoSource,
    resolutionCriteria: `Resolver SIM se o Flamengo vencer o Coritiba nos 90 minutos e acréscimos, conforme o resultado oficial da CBF. Empate ou derrota resolve NÃO. Excluir eventual prorrogação e desempate por pênaltis. ${reschedulingCriteria}`,
    pointsValue: 120
  },
  {
    title: "O Santos vence o Vitória em 29/11?",
    description: "Vitória x Santos, em 29/11 às 16h00 de Brasília, no estádio Barradão, pela 37ª rodada do Brasileirão.",
    category: "Brasileirão 2026",
    deadline: deadlineBeforeKickoff("2026-11-29T16:00:00-03:00"),
    resolutionSource: brasileiraoSource,
    resolutionCriteria: `Resolver SIM se o Santos vencer o Vitória nos 90 minutos e acréscimos, conforme o resultado oficial da CBF. Empate ou derrota resolve NÃO. Excluir eventual prorrogação e desempate por pênaltis. ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "O Corinthians vence o Grêmio em 29/11?",
    description: "Corinthians x Grêmio, em 29/11 às 18h30 de Brasília, no estádio Neo Química Arena, pela 37ª rodada do Brasileirão.",
    category: "Brasileirão 2026",
    deadline: deadlineBeforeKickoff("2026-11-29T18:30:00-03:00"),
    resolutionSource: brasileiraoSource,
    resolutionCriteria: `Resolver SIM se o Corinthians vencer o Grêmio nos 90 minutos e acréscimos, conforme o resultado oficial da CBF. Empate ou derrota resolve NÃO. Excluir eventual prorrogação e desempate por pênaltis. ${reschedulingCriteria}`,
    pointsValue: 130
  },
  {
    title: "O Vasco vence o Atlético-MG em 29/11?",
    description: "Atlético-MG x Vasco, em 29/11 às 19h30 de Brasília, no estádio Arena MRV, pela 37ª rodada do Brasileirão.",
    category: "Brasileirão 2026",
    deadline: deadlineBeforeKickoff("2026-11-29T19:30:00-03:00"),
    resolutionSource: brasileiraoSource,
    resolutionCriteria: `Resolver SIM se o Vasco vencer o Atlético-MG nos 90 minutos e acréscimos, conforme o resultado oficial da CBF. Empate ou derrota resolve NÃO. Excluir eventual prorrogação e desempate por pênaltis. ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "O São Paulo vence o Athletico-PR em 02/12?",
    description: "Athletico-PR x São Paulo, em 02/12 às 21h30 de Brasília, no estádio Arena da Baixada, pela 38ª rodada do Brasileirão.",
    category: "Brasileirão 2026",
    deadline: deadlineBeforeKickoff("2026-12-02T21:30:00-03:00"),
    resolutionSource: brasileiraoSource,
    resolutionCriteria: `Resolver SIM se o São Paulo vencer o Athletico-PR nos 90 minutos e acréscimos, conforme o resultado oficial da CBF. Empate ou derrota resolve NÃO. Excluir eventual prorrogação e desempate por pênaltis. ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "O Palmeiras vence o Coritiba em 02/12?",
    description: "Palmeiras x Coritiba, em 02/12 às 21h30 de Brasília, no estádio Nubank Parque, pela 38ª rodada do Brasileirão.",
    category: "Brasileirão 2026",
    deadline: deadlineBeforeKickoff("2026-12-02T21:30:00-03:00"),
    resolutionSource: brasileiraoSource,
    resolutionCriteria: `Resolver SIM se o Palmeiras vencer o Coritiba nos 90 minutos e acréscimos, conforme o resultado oficial da CBF. Empate ou derrota resolve NÃO. Excluir eventual prorrogação e desempate por pênaltis. ${reschedulingCriteria}`,
    pointsValue: 120
  },
  {
    title: "O Botafogo vence o Santos em 02/12?",
    description: "Santos x Botafogo, em 02/12 às 21h30 de Brasília, no estádio Vila Belmiro, pela 38ª rodada do Brasileirão.",
    category: "Brasileirão 2026",
    deadline: deadlineBeforeKickoff("2026-12-02T21:30:00-03:00"),
    resolutionSource: brasileiraoSource,
    resolutionCriteria: `Resolver SIM se o Botafogo vencer o Santos nos 90 minutos e acréscimos, conforme o resultado oficial da CBF. Empate ou derrota resolve NÃO. Excluir eventual prorrogação e desempate por pênaltis. ${reschedulingCriteria}`,
    pointsValue: 140
  }
];
