const deadlineBeforeKickoff = (iso) => new Date(Date.parse(iso) - 60 * 60 * 1000).toISOString();

// Agenda conferida em 11/12/2026: FIFA, CBF e calendário oficial do Palmeiras.
// https://www.cbf.com.br/futebol-brasileiro/noticias/noticias/a/palmeiras-bate-toluca-e-avanca-na-copa-internacional-da-fifa
// https://www.palmeiras.com.br/calendario/
// Final de 16/12 não incluída: a classificação do Palmeiras ainda depende deste jogo.
const intercontinentalSource = "FIFA — https://www.fifa.com/pt/tournaments/mens/intercontinentalcup/2026/articles/palmeiras-mamelodi-sundowns-copa-intercontinental-previa";
const kickoff = "2026-12-12T14:00:00-03:00";
const reschedulingCriteria = "Em caso de adiamento, aguardar a partida. Cancelamento definitivo sem resultado oficial resolve NÃO.";
const regulationTimeCriteria = "Considerar somente os 90 minutos e acréscimos, conforme o resultado oficial da FIFA. Excluir eventual prorrogação e desempate por pênaltis.";
const description = "Palmeiras x Mamelodi Sundowns, em 12/12 às 14h de Brasília, no Jassim Bin Hamad, em Doha, pela Copa Challenger.";

export const seasonMarkets = [
  {
    title: "O Palmeiras avança contra o Mamelodi Sundowns em 12/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se a FIFA confirmar o Palmeiras como vencedor da Copa Challenger contra o Mamelodi Sundowns e classificado à final da Copa Intercontinental, incluindo eventual prorrogação e desempate por pênaltis. Classificação do Mamelodi Sundowns resolve NÃO. ${reschedulingCriteria}`,
    pointsValue: 150
  },
  {
    title: "O Palmeiras vence o Mamelodi Sundowns nos 90 minutos em 12/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se o Palmeiras vencer o Mamelodi Sundowns no tempo normal. Empate ou derrota resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "Palmeiras e Mamelodi Sundowns empatam nos 90 minutos em 12/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se Palmeiras e Mamelodi Sundowns terminarem o tempo normal com o mesmo número de gols. Vitória de qualquer equipe resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "Palmeiras e Mamelodi Sundowns terão gols dos dois times em 12/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se cada equipe tiver pelo menos um gol no placar ao fim do tempo normal. Se qualquer equipe terminar sem gols, resolver NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 130
  },
  {
    title: "Palmeiras x Mamelodi Sundowns terá ao menos 3 gols em 12/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se a soma dos gols das duas equipes for igual ou superior a três ao fim do tempo normal. Total de zero, um ou dois gols resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 130
  }
];
