export interface SeededRandom {
  next(): number;
  nextInt(min: number, max: number): number;
  nextFloat(min: number, max: number): number;
  pick<T>(array: readonly T[]): T;
}

export interface GroupingStrategy {
  fullDistrictLimit: number;
  groupForks: boolean;
  groupArchived: boolean;
}

export interface PlacementConfig {
  centralPadding: number;
  districtSpacing: number;
  expansionRingSize: number;
}

export interface ValidationResult {
  valid: boolean;
  collisions: Array<{
    objectA: string;
    objectB: string;
    position: { x: number; y: number };
  }>;
}
