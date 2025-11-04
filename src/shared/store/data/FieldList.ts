import { FieldType } from "@shared/types/FieldTypes";
const fields: FieldType[] = [
    {
        id: 1,
        name: 'North Field',
        size: '5.2 hectares',
        crop: 'Wheat',
        coordinates: [55.684758, 37.738521],
        sensors: [
            { id: 1, name: 'SeedOs-1', type: 'Soil Sensor', coordinates: [55.685, 37.739] },
            { id: 2, name: 'SeedOs-2', type: 'Climate Sensor', coordinates: [55.683, 37.737] }
        ]
    },
    {
        id: 2,
        name: 'South Field',
        size: '3.8 hectares',
        crop: 'Corn',
        coordinates: [55.691234, 37.745678],
        sensors: [
            { id: 3, name: 'SeedOs-3', type: 'Irrigation Sensor', coordinates: [55.692, 37.746] }
        ]
    },
];


export { fields }