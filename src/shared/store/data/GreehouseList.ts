import { GreenhouseType } from "@shared/types/GreenHouseTypes";
const greenhouses: GreenhouseType[] = [
    {
        id: 1,
        name: 'Greenhouse A',
        temperature: '25°C',
        crop: 'Tomatoes',
        coordinates: [55.701234, 37.755678],
        sensors: [
            { id: 4, name: 'SeedOs-4', type: 'Temperature Sensor', coordinates: [55.7015, 37.7559] },
            { id: 5, name: 'SeedOs-5', type: 'Humidity Sensor', coordinates: [55.7010, 37.7552] }
        ]
    },
    {
        id: 2,
        name: 'Greenhouse B',
        temperature: '22°C',
        crop: 'Lettuce',
        coordinates: [55.711111, 37.766666],
        sensors: [
            { id: 6, name: 'SeedOs-6', type: 'Light Sensor', coordinates: [55.7113, 37.7669] }
        ]
    },
];

const GreenHouseSensors = [
    {
        id: 1,
        placement: '№1 - 1 sector',
        plantingDate: '03.03.2025',
        culture: 'Cucumbers',
        variety: 'Nezhinsky',
        Area: '10 hectares. ',
        sensors: '10 pcs.'
    },
    {
        id: 2,
        placement: '№1 - 2 sector',
        plantingDate: '03.03.2025',
        culture: 'Cucumbers',
        variety: 'Nezhinsky',
        Area: '10 hectares. ',
        sensors: '10 pcs.'
    },
    {
        id: 3,
        placement: '№1 - 3 sector',
        plantingDate: '03.03.2025',
        culture: 'Cucumbers',
        variety: 'Nezhinsky',
        Area: '10 hectares. ',
        sensors: '10 pcs.'
    },
    {
        id: 4,
        placement: '№1 - 4 sector',
        plantingDate: '03.03.2025',
        culture: 'Cucumbers',
        variety: 'Nezhinsky',
        Area: '10 hectares. ',
        sensors: '10 pcs.'
    },
    {
        id: 5,
        placement: '№1 - 5 sector',
        plantingDate: '03.03.2025',
        culture: 'Cucumbers',
        variety: 'Nezhinsky',
        Area: '10 hectares. ',
        sensors: '10 pcs.'
    },
    {
        id: 6,
        placement: '№1 - 6 sector',
        plantingDate: '03.03.2025',
        culture: 'Cucumbers',
        variety: 'Nezhinsky',
        Area: '10 hectares. ',
        sensors: '10 pcs.'
    },
];
const GreenHouseSensors2 = [
    {
        id: 1,
        placement: '№1 - 1 sector',
        plantingDate: '03.03.2025',
        culture: 'Cucumbers',
        variety: 'Nezhinsky',
        Area: '10 hectares. ',
        sensors: '10 pcs.'
    },
    {
        id: 2,
        placement: '№1 - 2 sector',
        plantingDate: '03.03.2025',
        culture: 'Cucumbers',
        variety: 'Nezhinsky',
        Area: '10 hectares. ',
        sensors: '10 pcs.'
    }
];
const GreenHouseSensors3 = [
    {
        id: 1,
        placement: '№1 - 1 sector',
        plantingDate: '03.03.2025',
        culture: 'Cucumbers',
        variety: 'Nezhinsky',
        Area: '10 hectares. ',
        sensors: '10 pcs.'
    }
];
const GreenHouseSensors4 = [
    {
        id: 1,
        placement: '№1 - 1 sector',
        plantingDate: '03.03.2025',
        culture: 'Cucumbers',
        variety: 'Nezhinsky',
        Area: '10 hectares. ',
        sensors: '10 pcs.'
    },
    {
        id: 2,
        placement: '№1 - 1 sector',
        plantingDate: '03.03.2025',
        culture: 'Cucumbers',
        variety: 'Nezhinsky',
        Area: '10 hectares. ',
        sensors: '10 pcs.'
    },
    {
        id: 3,
        placement: '№1 - 1 sector',
        plantingDate: '03.03.2025',
        culture: 'Cucumbers',
        variety: 'Nezhinsky',
        Area: '10 hectares. ',
        sensors: '10 pcs.'
    },
];

export { greenhouses, GreenHouseSensors, GreenHouseSensors2, GreenHouseSensors3, GreenHouseSensors4 }