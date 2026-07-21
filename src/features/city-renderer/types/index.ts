export interface CameraState {
  x: number;
  y: number;
  zoom: number;
  target: { x: number; y: number } | null;
}

export interface ViewportBounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface AssetManifestEntry {
  levels: string[];
  footprint: { width: number; height: number };
  anchor: { x: number; y: number };
}

export interface AssetManifest {
  [archetype: string]: AssetManifestEntry;
}

export interface HitTestResult {
  objectId: string | null;
  position: { x: number; y: number };
}
