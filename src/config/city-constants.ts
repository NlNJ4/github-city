export const cityConstants = {
  /** Maximum number of individual districts before grouping */
  fullDistrictLimit: 12,
  /** Minimum footprint per district in tiles */
  minDistrictFootprint: 4,
  /** Range of additional footprint tiles based on score */
  districtFootprintRange: 12,
  /** Generator version — increment on breaking changes */
  generatorVersion: 1,
  /** City size tier thresholds */
  tiers: [
    { maxStructures: 0, label: "Camp" },
    { maxStructures: 3, label: "Hamlet" },
    { maxStructures: 8, label: "Village" },
    { maxStructures: 20, label: "Town" },
    { maxStructures: 50, label: "City" },
    { maxStructures: 120, label: "Metropolis" },
  ] as const,
  /** Building archetype definitions */
  buildingArchetypes: [
    "house",
    "workshop",
    "factory",
    "library",
    "collaboration_hall",
    "release_tower",
  ] as const,
  /** XP system constants */
  xp: {
    dailyCap: 100,
    baseRequirement: 100,
    levelExponent: 1.45,
  },
} as const;
