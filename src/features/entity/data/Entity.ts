import { EntityType } from "../types";


export const ENTITY_COLORS = ["#56DB41", "#1BAD04", "#81CDFF", "#B3B3B3", "#B51EFF", "#FFD21D", "#FF931E", "#ED4544", "#595959", "#97A100", "#7A3D0E", "#177BC9", "#0E487A", "#F371D1", "#E5761C", "#1E97FF"]

export const DEFAULT_ENTITIES: EntityType[] = [
    {
        id: '1',
        name: 'North Field',
        type: 'field',
        color: '#4CAF50',
        createdAt: new Date('2024-01-01').toISOString(),
        coordinates: [
            [68.789539, 38.570076],  // NW point
            [68.779539, 38.570076],  // NE point
            [68.779539, 38.560076],  // SE point
            [68.789539, 38.560076],  // SW point
        ],
        area: 2500,
        perimeter: 200,
        sensors: [
            {
                id: 's1',
                name: 'SeedOs-1',
                type: 'sensor',
                color: '#4CAF50',
                createdAt: new Date('2024-01-01').toISOString(),
                coordinates: [68.784539, 38.567076],  // Inside the field
                properties: { sensorType: 'Soil Sensor' },
            },
            {
                id: 's2',
                name: 'SeedOs-2',
                type: 'sensor',
                color: '#FFC107',
                createdAt: new Date('2024-01-01').toISOString(),
                coordinates: [68.782539, 38.563076],  // Inside the field
                properties: { sensorType: 'Climate Sensor' },
            },
        ],
        temperature: '22°C',
        culture: 'Wheat',
        variety: 'Winter Wheat',
    },
];