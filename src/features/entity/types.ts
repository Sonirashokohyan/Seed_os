import { Position } from 'geojson'; // Assuming GeoJSON types are used

// Point type (unchanged)
export interface Point {
    lat: number;
    lng: number;
}

// Core properties common to all entities
export interface BaseEntity {
    id: string;
    type: 'field' | 'greenhouse' | 'sensor';
    name: string;
    color: string;
    createdAt: string;
    properties?: {
        [key: string]: any;
    };
}

// Entity with polygonal coordinates
export interface PolygonalEntity extends BaseEntity {
    coordinates: Position[];
    area?: number;
    perimeter?: number;
    sensors?: SensorEntity[]; // Reference to SensorEntity
}

// Field entity
export interface FieldEntity extends PolygonalEntity {
    type: 'field';
    culture?: string;
    variety?: string;
    temperature?: string;
}

// Greenhouse entity
export interface GreenhouseEntity extends PolygonalEntity {
    type: 'greenhouse';
    temperature?: string;
    culture?: string;
    variety?: string;
}

// Sensor entity
export interface SensorEntity extends BaseEntity {
    type: 'sensor';
    coordinates: Position;
    properties?: {
        sensorType: string;
        [key: string]: any; // Allow additional properties
    };
}

// Union type for all entities
export type EntityType = FieldEntity | GreenhouseEntity;

// Table row (unchanged for now)
export interface TableDataType {
    id: number;
    placement: string;
    plantingDate: string;
    culture: string;
    variety: string;
    Area: string;
    sensors: string;
}

// View modes and categories (unchanged)
export type ViewType = 'greenhouse' | 'charts' | 'devices' | 'tables';
export type EntityCategory = 'field' | 'greenhouse';