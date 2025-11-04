import { SensorType } from "@shared/types/SensorTypes";
export type FieldType = {
    id: number;
    name: string;
    size: string;
    crop: string;
    coordinates: [number, number];
    sensors: SensorType[];
};