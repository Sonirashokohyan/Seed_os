export type MapType = 'roadmap' | 'satellite' | 'hybrid' | 'terrain';

export const MAP_TYPES = {
    roadmap: "Street Style",
    satellite: "Satellite View",
    hybrid: "Hybrid View",
    terrain: "Terrain View"
};
export type ToolMode = 'normal' | 'draw' | 'sensor';
export type Coordinate = { lat: number, lng: number };