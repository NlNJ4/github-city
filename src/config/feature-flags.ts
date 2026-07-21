export const featureFlags = {
  /** Use local fixture data instead of live GitHub API */
  useFixtures: true,
  /** Enable GitHub OAuth sign-in */
  enableAuthentication: false,
  /** Enable background synchronization */
  enableSync: false,
  /** Enable achievement system */
  enableAchievements: false,
  /** Enable real-time webhook updates */
  enableWebhooks: false,
} as const;
