export const rendererConfig = {
  /** Base tile dimensions in pixels (isometric projection) */
  tileWidth: 64,
  tileHeight: 32,
  /** Internal logical grid size */
  gridSize: 100,
  /** Camera limits */
  camera: {
    minZoom: 0.25,
    maxZoom: 3,
    defaultZoom: 1,
    panSpeed: 1,
  },
  /** Performance targets */
  performance: {
    targetFps: 45,
    mobileTargetFps: 30,
    maxPixelRatio: 2,
  },
  /** Asset manifest (placeholder) */
  assets: {
    buildingArchetypes: 6,
    buildingLevels: 3,
    landmarkTypes: 3,
    roadVariants: 4,
  },
} as const;
