import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '13.3.2:0',
  releaseNotes: {
    en_US:
      'Initial release of UPS Watch: history charts in Grafana and StartOS notifications for the UPS your server monitors, with optional ntfy or webhook delivery.',
    es_ES:
      'Primera versión de UPS Watch: gráficos del historial en Grafana y notificaciones de StartOS para el SAI que supervisa tu servidor, con envío opcional a ntfy o a un webhook.',
    de_DE:
      'Erste Version von UPS Watch: Verlaufsdiagramme in Grafana und StartOS-Benachrichtigungen für die USV, die Ihr Server überwacht, optional auch per ntfy oder Webhook.',
    pl_PL:
      'Pierwsze wydanie UPS Watch: wykresy historii w Grafanie i powiadomienia StartOS dla UPS-a monitorowanego przez serwer, z opcjonalnym wysyłaniem do ntfy lub na webhook.',
    fr_FR:
      "Première version d'UPS Watch : graphiques d'historique dans Grafana et notifications StartOS pour l'onduleur surveillé par votre serveur, avec envoi facultatif vers ntfy ou un webhook.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
