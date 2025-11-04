import type { LayerProps } from 'react-map-gl';


// Layer definitions for entities
const ENTITY_FILL: LayerProps = {
    id: 'entities-fill',
    type: 'fill',
    paint: {
        'fill-color': ['get', 'color'],
        'fill-opacity': 0.3
    }
};

const ENTITY_OUTLINE: LayerProps = {
    id: 'entities-outline',
    type: 'line',
    paint: {
        'line-color': ['get', 'color'],
        'line-width': 2
    }
};

// Draft layers
const DRAFT_FILL: LayerProps = {
    id: 'draft-fill',
    type: 'fill',
    paint: {
        'fill-color': ['get', 'color'],
        'fill-opacity': 0.2
    },
    filter: ['==', '$type', 'Polygon']
};

const DRAFT_POINT: LayerProps = {
    id: 'draft-points',
    type: 'circle',
    paint: {
        'circle-radius': 5,
        'circle-color': ['get', 'color']
    }
};

const DRAFT_LINE: LayerProps = {
    id: 'draft-line',
    type: 'line',
    paint: {
        'line-color': ['get', 'color'],
        'line-width': 2,
        'line-dasharray': [2, 2]
    }
};

const GUIDE_LINE: LayerProps = {
    id: 'draft-guide',
    type: 'line',
    paint: {
        'line-color': ['get', 'color'],
        'line-width': 1,
        'line-dasharray': [1, 2]
    }
};


const SENSOR_SVG = `<svg width="13" height="33" viewBox="0 0 79 167" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="79" height="14" rx="3" fill="#000000"/>
        <path d="M15 14H64V25C64 26.6569 62.6569 28 61 28H18C16.3431 28 15 26.6569 15 25V14Z" fill="#000000"/>
        <rect x="30" y="149" width="121" height="18" transform="rotate(-90 30 149)" fill="#D9D9D9"/>
        <path d="M48 149H30L39 167L48 149Z" fill="#A6A6A6"/>
    </svg>`;
const DEFAULT_SENSOR_COLOR = '#FFFF00';


export { ENTITY_FILL, DRAFT_FILL, DRAFT_LINE, DRAFT_POINT, GUIDE_LINE, ENTITY_OUTLINE, SENSOR_SVG, DEFAULT_SENSOR_COLOR }