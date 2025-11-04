// @features/analysis/types.ts
export type EntityType = 'fields' | 'greenhouses';

export interface TableDataType2 {
    id: number;
    Location: string;
    Type: string;
    Crop: string;
    Update: string;
    BatteryLevel: string;
    SensorStatus: string;
    // Add any other properties you need
}