// Define the coordinate point type
export interface Point {
    lat: number;
    lng: number;
}

// Define the sensor type
export interface Sensor {
    id: number;
    name: string;
    type: string; // e.g., 'Soil Sensor', 'Climate Sensor', etc.
    coordinates: [number, number]; // Tuple for lat/lng
}

// Base entity interface with common properties
export interface BaseEntity {
    id: number;
    name: string;
    type: 'field' | 'greenhouse';
    color: string; // Hex color code, e.g., "#4CAF50"
    points: Point[]; // Array of coordinates forming the rectangle
    area: number; // In square meters
    perimeter: number; // In meters
    sensors?: Sensor[]; // Optional, as not all entities may have sensors
    createdAt: string;
}

// Field-specific properties
export interface FieldEntity extends BaseEntity {
    type: 'field';
    culture?: string; // e.g., "Wheat", "Corn"
    variety?: string; // e.g., "Winter Wheat", "Yellow Corn"
    temperature?: string; // Optional, present in your original North Field
}

// Greenhouse-specific properties
export interface GreenhouseEntity extends BaseEntity {
    type: 'greenhouse';
    temperature?: string; // e.g., "22°C"
    culture?: string; // Explicitly exclude field-specific properties
    variety?: string;
}

// Union type for entities
export type EntityType = FieldEntity | GreenhouseEntity;

export type EntityCategory = 'field' | 'greenhouse';