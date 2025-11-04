import GreenhousePic from "@shared/Images/Number-Greenhouses.png"
import SectorsPic from "@shared/Images/Sectors-Greenhouses.png"
import SensorsPic from "@shared/Images/Sensors-Greenhouses.png"
import AreaPic from "@shared/Images/Area-Greenhouses.png"
import FieldPic from "@shared/Images/field1.png"
import FieldSensorPic from "@shared/Images/field3.png"



export const cardConfig = {
    greenhouses: {
        cards: [
            { title: 'Number of greenhouses', value: 2, image: GreenhousePic },
            { title: 'Number of sectors', value: 8, image: SectorsPic, bgColor: 'var(--color-orange)' },
            { title: 'Number of sensors', value: 70, image: SensorsPic, bgColor: 'var(--color-light-blue)' },
            { title: 'Total area', value: 200, unit: 'Hectares', image: AreaPic, bgColor: 'var(--color-light-gray)' }
        ],
        analysisName: 'GreenHouse'
    },
    fields: {
        cards: [
            { title: 'Number of fields', value: 5, image: FieldPic },
            { title: 'Number of sectors', value: 15, image: SectorsPic, bgColor: 'var(--color-orange)' },
            { title: 'Number of sensors', value: 120, image: FieldSensorPic, bgColor: 'var(--color-light-blue)' },
            { title: 'Total area', value: 500, unit: 'Hectares', image: AreaPic, bgColor: 'var(--color-light-gray)' }
        ],
        analysisName: 'Field'
    }
};