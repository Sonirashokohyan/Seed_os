import { SensorType } from "@shared/types/SensorTypes";

export type GreenhouseType = {
    id: number;
    name: string;
    temperature: string;
    crop: string;
    coordinates: [number, number];
    sensors: SensorType[];
};

export interface TableDataType {
    id: number;
    placement: string;
    plantingDate: string;
    culture: string;
    variety: string;
    Area: string;
    sensors: string;
}

// @shared/types/AnalysisTypes.ts
export type ViewType = 'greenhouse' | 'charts' | 'devices' | 'tables';