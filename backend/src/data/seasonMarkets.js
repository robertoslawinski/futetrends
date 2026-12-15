const deadlineBeforeKickoff = (iso) => new Date(Date.parse(iso) - 60 * 60 * 1000).toISOString();

// Agenda conferida em 15/12/2026: prévia/tabela FIFA e programação oficial do PSG.
// https://www.fifa.com/pt/tournaments/mens/intercontinentalcup/2026/articles/tabela-jogos-copa-intercontinental-fifa-catar-2026
// https://www.psg.fr/en/content/pr-first-team-media-schedule-from-december-14th-to-december-20th-2026
// PSG x Mamelodi Sundowns confirmado após a eliminação do Palmeiras na Copa Challenger.
// Janela: 15 a 21/12. Horários de Brasília (UTC-3).
const intercontinentalSource = "FIFA — https://www.fifa.com/pt/tournaments/mens/intercontinentalcup/2026/articles/psg-mamelodi-sundowns-final-previa";
const kickoff = "2026-12-16T13:00:00-03:00";
const reschedulingCriteria = "Em caso de adiamento, aguardar a partida. Cancelamento definitivo sem resultado oficial resolve NÃO.";
const regulationTimeCriteria = "Considerar somente os 90 minutos e acréscimos, conforme o resultado oficial da FIFA. Excluir eventual prorrogação e desempate por pênaltis.";
const description = "PSG x Mamelodi Sundowns, em 16/12 às 13h de Brasília, no Ahmad Bin Ali, em Al Rayyan, pela final da Copa Intercontinental.";

export const seasonMarkets = [
  {
    title: "O PSG conquista o Intercontinental em 16/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se a FIFA declarar o PSG campeão da Copa Intercontinental 2026 na final contra o Mamelodi Sundowns, incluindo eventual prorrogação e desempate por pênaltis. Título do Mamelodi Sundowns resolve NÃO. ${reschedulingCriteria}`,
    pointsValue: 150
  },
  {
    title: "O PSG vence o Mamelodi Sundowns nos 90 minutos em 16/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se o PSG vencer o Mamelodi Sundowns no tempo normal. Empate ou derrota resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "PSG e Mamelodi Sundowns empatam nos 90 minutos em 16/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se PSG e Mamelodi Sundowns terminarem o tempo normal com o mesmo número de gols. Vitória de qualquer equipe resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "PSG e Mamelodi Sundowns terão gols dos dois times em 16/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se cada equipe tiver pelo menos um gol no placar ao fim do tempo normal. Se qualquer equipe terminar sem gols, resolver NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 130
  },
  {
    title: "PSG x Mamelodi Sundowns terá ao menos 3 gols em 16/12?",
    description,
    category: "Copa Intercontinental 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: intercontinentalSource,
    resolutionCriteria: `Resolver SIM se a soma dos gols das duas equipes for igual ou superior a três ao fim do tempo normal. Total de zero, um ou dois gols resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 130
  }
];
