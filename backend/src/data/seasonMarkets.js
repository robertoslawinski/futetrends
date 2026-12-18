const deadlineBeforeKickoff = (iso) => new Date(Date.parse(iso) - 60 * 60 * 1000).toISOString();

// Agenda conferida em 18/12/2026: FPF e prévia oficial do Palmeiras.
// https://www.futebolpaulista.com.br/Noticias/Detalhe.aspx?Noticia=33712
// https://palmeiras.com.br/noticias/palmeiras-encara-ferroviaria-em-jogo-de-volta-da-final-do-paulistao-f/
// CBF, CONMEBOL e FIFA consultadas: competições principais já encerradas.
// Janela: 18 a 24/12. Horários de Brasília (UTC-3).
const paulistaSource = "FPF — https://www.futebolpaulista.com.br/Noticias/Detalhe.aspx?Noticia=33712";
const kickoff = "2026-12-20T15:30:00-03:00";
const reschedulingCriteria = "Em caso de adiamento, aguardar a partida. Cancelamento definitivo sem resultado oficial resolve NÃO.";
const regulationTimeCriteria = "Considerar somente os 90 minutos e acréscimos do jogo de volta, conforme o resultado oficial da FPF. Excluir desempate por pênaltis e gols do jogo de ida.";
const description = "Ferroviária x Palmeiras, em 20/12 às 15h30 de Brasília, na Fonte Luminosa, em Araraquara, pela volta da final do Paulista Feminino.";

export const seasonMarkets = [
  {
    title: "O Palmeiras conquista o Paulista Feminino em 20/12?",
    description,
    category: "Paulista Feminino 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: paulistaSource,
    resolutionCriteria: `Resolver SIM se a FPF declarar o Palmeiras campeão do Paulista Feminino 2026 após a final contra a Ferroviária, considerando o placar agregado dos dois jogos e eventual desempate por pênaltis. Título da Ferroviária resolve NÃO. ${reschedulingCriteria}`,
    pointsValue: 150
  },
  {
    title: "O Palmeiras vence a Ferroviária nos 90 minutos em 20/12?",
    description,
    category: "Paulista Feminino 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: paulistaSource,
    resolutionCriteria: `Resolver SIM se o Palmeiras vencer a Ferroviária no tempo normal. Empate ou derrota resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "Ferroviária e Palmeiras empatam nos 90 minutos em 20/12?",
    description,
    category: "Paulista Feminino 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: paulistaSource,
    resolutionCriteria: `Resolver SIM se Ferroviária e Palmeiras terminarem o tempo normal com o mesmo número de gols. Vitória de qualquer equipe resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "Ferroviária e Palmeiras terão gols dos dois times em 20/12?",
    description,
    category: "Paulista Feminino 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: paulistaSource,
    resolutionCriteria: `Resolver SIM se cada equipe tiver pelo menos um gol no placar ao fim do tempo normal. Se qualquer equipe terminar sem gols, resolver NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 130
  },
  {
    title: "Ferroviária x Palmeiras terá ao menos 3 gols em 20/12?",
    description,
    category: "Paulista Feminino 2026",
    deadline: deadlineBeforeKickoff(kickoff),
    resolutionSource: paulistaSource,
    resolutionCriteria: `Resolver SIM se a soma dos gols das duas equipes for igual ou superior a três ao fim do tempo normal. Total de zero, um ou dois gols resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 130
  }
];
