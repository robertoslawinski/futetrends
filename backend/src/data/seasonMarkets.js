const deadlineBeforeKickoff = (iso) => new Date(Date.parse(iso) - 60 * 60 * 1000).toISOString();

// Agenda conferida em 09/12/2026: FIFA e calendário oficial do Palmeiras.
// https://www.palmeiras.com.br/noticias/palmeiras-x-toluca-mex-informacoes-estatisticas-e-curiosidades/
// A CBF confirma a participação do Palmeiras no Intercontinental após a Libertadores.
// Não antecipar adversário de 12/12: depende do resultado de Palmeiras x Toluca.
const intercontinentalSource = "FIFA — https://www.fifa.com/pt/articles/palmeiras-toluca-previa-informacoes-derbi-das-americas-2026";
const kickoff = "2026-12-09T14:00:00-03:00";
const reschedulingCriteria = "Em caso de adiamento, aguardar a partida. Cancelamento definitivo sem resultado oficial resolve NÃO.";
const regulationTimeCriteria = "Considerar somente os 90 minutos e acréscimos, conforme o resultado oficial da FIFA. Excluir eventual prorrogação e desempate por pênaltis.";
const description = "Palmeiras x Toluca, em 09/12 às 14h de Brasília, no Jassim Bin Hamad, em Doha, pelo Dérbi das Américas.";

export const seasonMarkets = [
  {
    title: "O Palmeiras avança contra o Toluca em 09/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se a FIFA confirmar o Palmeiras como vencedor do Dérbi das Américas contra o Toluca e classificado à Copa Challenger, incluindo eventual prorrogação e desempate por pênaltis. Classificação do Toluca resolve NÃO. ${reschedulingCriteria}`,
    pointsValue: 150
  },
  {
    title: "O Palmeiras vence o Toluca nos 90 minutos em 09/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se o Palmeiras vencer o Toluca no tempo normal. Empate ou derrota resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "Palmeiras e Toluca empatam nos 90 minutos em 09/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se Palmeiras e Toluca terminarem o tempo normal com o mesmo número de gols. Vitória de qualquer equipe resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "Palmeiras e Toluca terão gols dos dois times em 09/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se cada equipe tiver pelo menos um gol no placar ao fim do tempo normal. Se qualquer equipe terminar sem gols, resolver NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 130
  },
  {
    title: "Palmeiras x Toluca terá ao menos 3 gols em 09/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se a soma dos gols das duas equipes for igual ou superior a três ao fim do tempo normal. Total de zero, um ou dois gols resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 130
  }
];
