# Feature: City Renderer

Responsible for rendering the city snapshot as an interactive isometric WebGL scene.

## Boundaries

- PixiJS application lifecycle
- Isometric coordinate projection
- Camera system (pan, zoom, focus, animate)
- Layer-based rendering (terrain → water → roads → buildings → labels)
- Depth sorting
- Texture atlas and asset manifest loading
- Hit testing and object selection
- Hover tooltips and selection overlays
- Off-screen culling and LOD
- Debug overlay
- Image export / screenshot capture

## Dependencies

- `@/types` for `CitySnapshot`, `CityObject`, `CityDistrict`
- `@/config` for renderer constants
- PixiJS for WebGL rendering
- Zustand for camera and selection state

## Not Here

- City generation (belongs in city-engine)
- GitHub API (belongs in github)
- React component panels (belongs in app/components)
