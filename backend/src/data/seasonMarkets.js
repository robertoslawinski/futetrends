const deadlineBeforeKickoff = (iso) => new Date(Date.parse(iso) - 60 * 60 * 1000).toISOString();

// Agenda conferida em fontes oficiais da CBF e da CONMEBOL em 04/12/2026.
// Janela: 04/12 a 10/12. Horários de início em Brasília (UTC-3).
// Brasileirão encerrado em 02/12; finais Libertadores/Sul-Americana em 28/11 e 21/11.
// Cinco perguntas sobre a final confirmada da Copa do Brasil, sem presumir outros jogos.
// Tabela: https://stcbfsiteprdimgbrs.blob.core.windows.net/img-site/cdn/Tabela_Detalhada_9_Fase_Copa_Betano_do_Brasil_2026_d4e3d895b0.pdf
const copaDoBrasilSource = "CBF — https://www.cbf.com.br/futebol-brasileiro/noticias/copa-brasil/copa-brasil-masculino/gremio-e-palmeiras-decidem-copa-do-brasil-2026-no-dia-6-de-dezembro-as-16-h";
const reschedulingCriteria = "Em caso de adiamento, aguardar a partida. Cancelamento definitivo sem resultado oficial resolve NÃO.";
const regulationTimeCriteria = "Considerar somente os 90 minutos e acréscimos, conforme o resultado oficial da CBF. Excluir eventual prorrogação e desempate por pênaltis.";

export const seasonMarkets = [
  {
    title: "O Palmeiras conquista a Copa do Brasil em 06/12?",
    description: "Grêmio x Palmeiras, em 06/12 às 16h de Brasília, no Mané Garrincha, pela final única da Copa do Brasil.",
    category: "Copa do Brasil 2026",
    deadline: deadlineBeforeKickoff("2026-12-06T16:00:00-03:00"),
    resolutionSource: copaDoBrasilSource,
    resolutionCriteria: `Resolver SIM se o Palmeiras for declarado campeão da Copa do Brasil 2026 pela CBF na final contra o Grêmio, incluindo eventual prorrogação e desempate por pênaltis. Se o Grêmio for campeão, resolver NÃO. ${reschedulingCriteria}`,
    pointsValue: 150
  },
  {
    title: "O Palmeiras vence o Grêmio nos 90 minutos em 06/12?",
    description: "Final da Copa do Brasil: Grêmio x Palmeiras, em 06/12 às 16h de Brasília, no Mané Garrincha. Vale o tempo normal.",
    category: "Copa do Brasil 2026",
    deadline: deadlineBeforeKickoff("2026-12-06T16:00:00-03:00"),
    resolutionSource: copaDoBrasilSource,
    resolutionCriteria: `Resolver SIM se o Palmeiras vencer o Grêmio no tempo normal. Empate ou derrota resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "Grêmio e Palmeiras empatam nos 90 minutos em 06/12?",
    description: "Grêmio x Palmeiras, em 06/12 às 16h de Brasília, no Mané Garrincha. Empate no tempo normal da final da Copa do Brasil.",
    category: "Copa do Brasil 2026",
    deadline: deadlineBeforeKickoff("2026-12-06T16:00:00-03:00"),
    resolutionSource: copaDoBrasilSource,
    resolutionCriteria: `Resolver SIM se Grêmio e Palmeiras terminarem o tempo normal com o mesmo número de gols. Vitória de qualquer equipe resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 140
  },
  {
    title: "Grêmio e Palmeiras terão gols dos dois times em 06/12?",
    description: "Final da Copa do Brasil: Grêmio x Palmeiras, em 06/12 às 16h de Brasília, no Mané Garrincha. Gols no tempo normal.",
    category: "Copa do Brasil 2026",
    deadline: deadlineBeforeKickoff("2026-12-06T16:00:00-03:00"),
    resolutionSource: copaDoBrasilSource,
    resolutionCriteria: `Resolver SIM se cada equipe tiver pelo menos um gol no placar ao fim do tempo normal. Se qualquer equipe terminar sem gols, resolver NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 130
  },
  {
    title: "Grêmio x Palmeiras terá ao menos 3 gols em 06/12?",
    description: "Grêmio x Palmeiras, em 06/12 às 16h de Brasília, no Mané Garrincha. Total de gols no tempo normal da final da Copa do Brasil.",
    category: "Copa do Brasil 2026",
    deadline: deadlineBeforeKickoff("2026-12-06T16:00:00-03:00"),
    resolutionSource: copaDoBrasilSource,
    resolutionCriteria: `Resolver SIM se a soma dos gols das duas equipes for igual ou superior a três ao fim do tempo normal. Total de zero, um ou dois gols resolve NÃO. ${regulationTimeCriteria} ${reschedulingCriteria}`,
    pointsValue: 130
  }
];
